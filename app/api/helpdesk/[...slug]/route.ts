import { getHelpdesk, helpdeskAdminUrl } from '@/lib/helpdesk'
import { requestWithoutAgentCookie } from '@/lib/helpdesk-identify'
import {
  attachmentFileResponse,
  downloadAgentAttachment,
  downloadCustomerAttachment,
} from '@/lib/helpdesk-attachments'
import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function rejectsCustomerAttachments(request: Request, slug: string[]): Response | null {
  const path = slug.join('/')
  const method = request.method.toUpperCase()
  const contentType = request.headers.get('content-type')?.toLowerCase() ?? ''
  const attachmentsOn = helpdeskAttachmentsEnabled()

  // File bytes never go through the Helpdesk JSON handler.
  if (contentType.includes('multipart/form-data')) {
    return Response.json(
      { error: 'Attachments are disabled. Please send a text-only message.' },
      { status: 415 },
    )
  }

  if (
    !attachmentsOn &&
    method !== 'GET' &&
    method !== 'HEAD' &&
    method !== 'OPTIONS' &&
    (path.includes('attachment') || path.includes('upload') || path.includes('presign'))
  ) {
    return Response.json(
      { error: 'Attachments are disabled. Please send a text-only message.' },
      { status: 403 },
    )
  }

  return null
}

function trustedBrowserOrigins(): Set<string> {
  const origins = new Set<string>([
    'http://localhost:3000',
    'https://wow.onl',
    'https://www.wow.onl',
    'https://support.wow.onl',
  ])
  for (const value of [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.SUPPORT_PUBLIC_URL,
    process.env.NEXT_PUBLIC_SUPPORT_PUBLIC_URL,
    process.env.HELPWELL_APP_ORIGIN,
    helpdeskAdminUrl(),
  ]) {
    const trimmed = value?.trim()
    if (!trimmed) continue
    try {
      origins.add(new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`).origin)
    } catch {
      // Ignore invalid host config.
    }
  }
  return origins
}

/** Better Helpdesk rejects POSTs whose Origin is not adminUrl. Keep trusted app hosts working. */
function withTrustedHelpdeskOrigin(request: Request): Request {
  const origin = request.headers.get('origin')
  if (!origin) return request

  let adminOrigin = ''
  try {
    adminOrigin = new URL(helpdeskAdminUrl()).origin
  } catch {
    return request
  }
  if (origin === adminOrigin) return request
  if (!trustedBrowserOrigins().has(origin)) return request

  const headers = new Headers(request.headers)
  headers.set('origin', adminOrigin)
  return new Request(request, { headers })
}

function attachmentDownloadTarget(slug: string[]): { conversationId: string; attachmentId: string; agent: boolean } | null {
  const path = slug.join('/')
  const agent = /^agent\/conversations\/([^/]+)\/attachments\/([^/]+)$/.exec(path)
  if (agent) return { conversationId: agent[1], attachmentId: agent[2], agent: true }
  const widget = /^widget\/conversations\/([^/]+)\/attachments\/([^/]+)$/.exec(path)
  if (widget) return { conversationId: widget[1], attachmentId: widget[2], agent: false }
  return null
}

const handle = async (
  request: Request,
  context: { params: Promise<{ slug?: string[] }> },
) => {
  const { slug = [] } = await context.params
  const blocked = rejectsCustomerAttachments(request, slug)
  if (blocked) return blocked

  if (request.method === 'GET' || request.method === 'HEAD') {
    const target = attachmentDownloadTarget(slug)
    if (target) {
      try {
        const downloaded = target.agent
          ? await downloadAgentAttachment(request, target.conversationId, target.attachmentId)
          : await downloadCustomerAttachment(request, target.conversationId, target.attachmentId)
        if (request.method === 'HEAD') {
          return new Response(null, {
            status: 200,
            headers: {
              'content-type': downloaded.stored.contentType,
              'content-length': String(downloaded.stored.bytes.byteLength),
              'cache-control': 'private, no-store',
            },
          })
        }
        return attachmentFileResponse(downloaded.attachment, downloaded.stored)
      } catch (error) {
        const { status, message } = httpError(error)
        return Response.json({ ok: false, error: message }, { status })
      }
    }
  }

  const helpdesk = await getHelpdesk()
  const inbound = slug[0] === 'widget' ? requestWithoutAgentCookie(request) : request
  const response = await helpdesk.handler(withTrustedHelpdeskOrigin(inbound))

  if (request.method === 'GET' && slug[0] === 'agent' && slug[1] === 'conversations' && !slug[2]) {
    const data = (await response.json().catch(() => null)) as {
      conversations?: Array<{ lastMessageAt?: string | null }>
    } | null
    const sort = new URL(request.url).searchParams.get('sort')
    if (response.ok && data?.conversations && !sort) {
      data.conversations.sort((left, right) => {
        const rightAt = Date.parse(right.lastMessageAt || '') || 0
        const leftAt = Date.parse(left.lastMessageAt || '') || 0
        return rightAt - leftAt
      })
      return Response.json(data, { status: response.status })
    }
    return Response.json(data ?? { error: 'Could not load conversations.' }, { status: response.status })
  }

  return response
}

export {
  handle as GET,
  handle as POST,
  handle as PATCH,
  handle as PUT,
  handle as DELETE,
  handle as OPTIONS,
}
