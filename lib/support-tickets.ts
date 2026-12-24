import { getHelpdesk } from '@/lib/helpdesk'
import { withoutAgentCookie } from '@/lib/helpdesk-identify'
import {
  MESSAGE_MAX,
  NAME_MAX,
  SUBJECT_MAX,
  normalizeEmail,
} from '@/lib/support-auth/config'
import { readSupportSessionToken } from '@/lib/support-auth/cookies'
import { findCustomerBySessionToken, type SupportCustomer } from '@/lib/support-auth/session'
import { groupAttachmentsByMessage } from '@/lib/helpdesk-attachment-limits'
import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'

export type TicketSummary = {
  id: string
  reference: string
  subject: string
  status: string
  statusLabel: string
  createdAt: string
  updatedAt: string
  unread: boolean
}

export type TicketAttachment = {
  id: string
  messageId: string | null
  filename: string
  contentType: string
  size: number
}

export type TicketMessage = {
  id: string
  body: string
  createdAt: string
  from: 'customer' | 'agent'
  authorName: string | null
  attachments: TicketAttachment[]
}

export type TicketDetail = TicketSummary & {
  messages: TicketMessage[]
  attachmentsEnabled: boolean
}

function statusLabel(status: string): string {
  switch (status) {
    case 'open':
      return 'Open'
    case 'pending':
      return 'Pending'
    case 'resolved':
      return 'Resolved'
    default:
      return status
  }
}

export async function requireSupportCustomer(request: Request): Promise<SupportCustomer> {
  const token = readSupportSessionToken(request)
  const customer = await findCustomerBySessionToken(token)
  if (!customer) {
    throw Object.assign(new Error('Sign in required.'), { status: 401 })
  }
  return customer
}

/** Forward the browser session cookie so Helpdesk `identify()` sees the customer. */
function forwardCustomerRequest(request: Request, path: string, init?: RequestInit): Request {
  const url = new URL(path, 'http://helpdesk.local')
  const headers = new Headers(init?.headers)
  const cookie = withoutAgentCookie(request.headers.get('cookie'))
  if (cookie) headers.set('cookie', cookie)
  if (!headers.has('content-type') && init?.body) {
    headers.set('content-type', 'application/json')
  }
  return new Request(url, { ...init, headers })
}

function sanitizePlainText(value: string, max: number): string {
  return value.replace(/\0/g, '').trim().slice(0, max)
}

export async function listCustomerTickets(request: Request): Promise<TicketSummary[]> {
  await requireSupportCustomer(request)
  const helpdesk = await getHelpdesk()
  const response = await helpdesk.handler(
    forwardCustomerRequest(request, '/api/helpdesk/widget/session?inbox=support'),
  )
  if (!response.ok) {
    throw Object.assign(new Error('Could not load tickets.'), { status: response.status })
  }

  const data = (await response.json()) as {
    conversations?: Array<{
      id: string
      reference?: string
      subject?: string | null
      status: string
      inbox?: string
      createdAt?: string
      lastMessageAt?: string | null
      unread?: boolean
    }>
  }

  const conversations = (data.conversations ?? []).filter(
    (c) => !c.inbox || c.inbox === 'support',
  )
  return conversations.map((c) => {
    const updatedAt = c.lastMessageAt || c.createdAt || new Date().toISOString()
    return {
      id: c.id,
      reference: c.reference || c.id.slice(0, 8),
      subject: (c.subject || 'Support request').trim() || 'Support request',
      status: c.status,
      statusLabel: statusLabel(c.status),
      createdAt: c.createdAt || updatedAt,
      updatedAt,
      unread: Boolean(c.unread),
    }
  })
}

export async function createCustomerTicket(
  request: Request,
  input: { name?: string; subject: string; message: string },
): Promise<{ id: string; reference: string }> {
  const customer = await requireSupportCustomer(request)
  const subject = sanitizePlainText(input.subject, SUBJECT_MAX)
  const message = sanitizePlainText(input.message, MESSAGE_MAX)
  const name = sanitizePlainText(input.name || customer.name || '', NAME_MAX) || undefined

  if (subject.length < 3) {
    throw Object.assign(new Error('Enter a subject (at least 3 characters).'), { status: 400 })
  }
  if (message.length < 5) {
    throw Object.assign(new Error('Enter a message describing how we can help.'), { status: 400 })
  }

  const helpdesk = await getHelpdesk()
  const { conversation } = await helpdesk.createConversation(
    forwardCustomerRequest(request, '/api/helpdesk/widget/conversations/'),
    {
      inbox: 'support',
      type: 'question',
      kind: 'ticket',
      subject,
      body: message,
      name,
      email: normalizeEmail(customer.email),
    },
  )

  if (!conversation) {
    throw Object.assign(new Error('Could not create ticket.'), { status: 500 })
  }

  return {
    id: conversation.id,
    reference: helpdesk.reference(conversation),
  }
}

export async function getCustomerTicket(
  request: Request,
  id: string,
): Promise<TicketDetail> {
  await requireSupportCustomer(request)
  const helpdesk = await getHelpdesk()
  const response = await helpdesk.handler(
    forwardCustomerRequest(request, `/api/helpdesk/widget/conversations/${encodeURIComponent(id)}/`),
  )

  if (response.status === 404) {
    throw Object.assign(new Error('Ticket not found.'), { status: 404 })
  }
  if (!response.ok) {
    throw Object.assign(new Error('Could not load ticket.'), { status: response.status })
  }

  const data = (await response.json()) as {
    conversation?: {
      id: string
      reference?: string
      subject?: string | null
      status: string
      createdAt?: string
      lastMessageAt?: string | null
      unread?: boolean
    }
    messages?: Array<{
      id: string
      body: string
      createdAt: string
      author?: string
      name?: string | null
      own?: boolean
    }>
    attachments?: Array<{
      id: string
      messageId: string | null
      filename: string
      contentType: string
      size: number
    }>
  }

  const c = data.conversation
  if (!c) {
    throw Object.assign(new Error('Ticket not found.'), { status: 404 })
  }

  const rawMessages = data.messages ?? []
  const visibleIds = new Set(rawMessages.map((message) => message.id))
  const attachments = (await helpdesk.store.listAttachments(c.id))
    .filter((file) => file.uploaded && (!file.messageId || visibleIds.has(file.messageId)))
    .map((file) => ({
      id: file.id,
      messageId: file.messageId,
      filename: file.filename,
      contentType: file.contentType,
      size: file.size,
    }))
  const grouped = groupAttachmentsByMessage(rawMessages, attachments)
  const messages: TicketMessage[] = rawMessages.map((m) => ({
    id: m.id,
    body: m.body,
    createdAt: m.createdAt,
    from: m.author === 'agent' ? 'agent' : 'customer',
    authorName: m.name ?? null,
    attachments: grouped.get(m.id) ?? [],
  }))

  const updatedAt = c.lastMessageAt || c.createdAt || new Date().toISOString()

  // Clear unread for the customer when they open the thread.
  void helpdesk.handler(
    forwardCustomerRequest(
      request,
      `/api/helpdesk/widget/conversations/${encodeURIComponent(id)}/seen`,
      { method: 'POST', body: '{}' },
    ),
  )

  return {
    id: c.id,
    reference: c.reference || c.id.slice(0, 8),
    subject: (c.subject || 'Support request').trim() || 'Support request',
    status: c.status,
    statusLabel: statusLabel(c.status),
    createdAt: c.createdAt || updatedAt,
    updatedAt,
    unread: false,
    messages,
    attachmentsEnabled: helpdeskAttachmentsEnabled(),
  }
}

export async function replyToCustomerTicket(
  request: Request,
  id: string,
  body: string,
): Promise<TicketMessage> {
  await requireSupportCustomer(request)
  const message = sanitizePlainText(body, MESSAGE_MAX)
  if (message.length < 1) {
    throw Object.assign(new Error('Enter a reply message.'), { status: 400 })
  }

  const helpdesk = await getHelpdesk()
  const response = await helpdesk.handler(
    forwardCustomerRequest(
      request,
      `/api/helpdesk/widget/conversations/${encodeURIComponent(id)}/messages/`,
      {
        method: 'POST',
        body: JSON.stringify({ body: message }),
      },
    ),
  )

  if (response.status === 404) {
    throw Object.assign(new Error('Ticket not found.'), { status: 404 })
  }
  if (!response.ok) {
    const err = (await response.json().catch(() => null)) as { error?: string } | null
    throw Object.assign(new Error(err?.error || 'Could not send reply.'), {
      status: response.status,
    })
  }

  const data = (await response.json()) as { id?: string }

  return {
    id: data.id || crypto.randomUUID(),
    body: message,
    createdAt: new Date().toISOString(),
    from: 'customer',
    authorName: null,
    attachments: [],
  }
}

export function httpError(error: unknown): { status: number; message: string } {
  if (error && typeof error === 'object' && 'status' in error && 'message' in error) {
    const status = Number((error as { status: number }).status) || 500
    const message = String((error as { message: string }).message)
    return { status, message }
  }
  if (error instanceof Error) return { status: 500, message: error.message }
  return { status: 500, message: 'Unexpected error.' }
}
