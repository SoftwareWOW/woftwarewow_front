import { getHelpdesk } from '@/lib/helpdesk'
import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'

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

const handle = async (
  request: Request,
  context: { params: Promise<{ slug?: string[] }> },
) => {
  const { slug = [] } = await context.params
  const blocked = rejectsCustomerAttachments(request, slug)
  if (blocked) return blocked

  const helpdesk = await getHelpdesk()
  return helpdesk.handler(request)
}

export {
  handle as GET,
  handle as POST,
  handle as PATCH,
  handle as PUT,
  handle as DELETE,
  handle as OPTIONS,
}
