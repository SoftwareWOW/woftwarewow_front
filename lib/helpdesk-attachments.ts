import { randomBytes } from 'node:crypto'

import { getHelpdesk } from '@/lib/helpdesk'
import { identify, withoutAgentCookie } from '@/lib/helpdesk-identify'
import {
  HELPDESK_ATTACHMENT_MAX_BYTES,
  HELPDESK_ATTACHMENT_MAX_FILES,
} from '@/lib/helpdesk-attachment-limits'
import {
  conversationIdFromStorageKey,
  getPrivateHelpdeskFile,
  helpdeskAttachmentsEnabled,
  putPrivateHelpdeskFile,
} from '@/lib/helpdesk-private-storage'
import { requireSupportCustomer } from '@/lib/support-tickets'
import { notifySupportAttachmentUploaded } from '@/lib/support-ticket-notifications'
import { sniffHelpUpload, sanitizeHelpUploadName } from '@/lib/strapi/upload-limits'

export type TicketAttachment = {
  id: string
  messageId: string | null
  filename: string
  contentType: string
  size: number
}

function httpError(message: string, status: number): never {
  throw Object.assign(new Error(message), { status })
}

export function assertAttachmentsEnabled(): void {
  if (!helpdeskAttachmentsEnabled()) {
    httpError('Attachments are disabled until private storage is available.', 403)
  }
}

export async function readValidatedUpload(file: File): Promise<{
  bytes: Uint8Array
  filename: string
  contentType: string
}> {
  if (file.size <= 0) httpError('Choose a file to upload.', 400)
  if (file.size > HELPDESK_ATTACHMENT_MAX_BYTES) {
    httpError('That file is over 4 MB. Use a smaller file.', 413)
  }
  const bytes = new Uint8Array(await file.arrayBuffer())
  const sniffed = sniffHelpUpload(bytes, file.name)
  if ('error' in sniffed) httpError(sniffed.error, 415)
  return {
    bytes,
    filename: sanitizeHelpUploadName(file.name, sniffed.mime),
    contentType: sniffed.mime,
  }
}

function attachmentKey(conversationId: string, filename: string): string {
  const clean = filename.replace(/[^a-zA-Z0-9.-]/g, '_').slice(-100)
  return `support/${conversationId}/${randomBytes(8).toString('hex')}-${clean}`
}

async function conversationForCustomer(request: Request, conversationId: string) {
  await requireSupportCustomer(request)
  const helpdesk = await getHelpdesk()
  const response = await helpdesk.handler(
    new Request(`http://helpdesk.local/api/helpdesk/widget/conversations/${conversationId}/`, {
      headers: { cookie: withoutAgentCookie(request.headers.get('cookie')) },
    }),
  )
  if (response.status === 404) httpError('Ticket not found.', 404)
  if (!response.ok) httpError('Could not open ticket.', response.status)
  return helpdesk
}

async function conversationForAgent(request: Request, conversationId: string) {
  const identity = await identify(request)
  if (!identity?.isAgent) httpError('Agent access required.', 401)
  const helpdesk = await getHelpdesk()
  const conversation = await helpdesk.store.getConversation(conversationId)
  if (!conversation) httpError('Ticket not found.', 404)
  return helpdesk
}

async function bindUploadedFile(input: {
  conversationId: string
  messageId: string
  file: File
}): Promise<TicketAttachment> {
  const helpdesk = await getHelpdesk()
  const existing = await helpdesk.store.listAttachments(input.conversationId)
  if (existing.filter((item) => item.uploaded).length >= 20) {
    httpError('This ticket already has too many attachments.', 429)
  }

  const messages = await helpdesk.store.listMessages(input.conversationId, { includeInternal: true })
  const message = messages.find((item) => item.message.id === input.messageId)?.message
  if (!message) httpError('Message not found.', 404)

  const validated = await readValidatedUpload(input.file)
  const key = attachmentKey(input.conversationId, validated.filename)
  const stored = await putPrivateHelpdeskFile({
    key,
    bytes: validated.bytes,
    filename: validated.filename,
    contentType: validated.contentType,
  })

  const record = await helpdesk.store.createAttachment({
    conversationId: input.conversationId,
    messageId: input.messageId,
    key: stored.key,
    filename: stored.filename,
    contentType: stored.contentType,
    size: stored.size,
    uploaded: true,
  })

  return {
    id: record.id,
    messageId: record.messageId,
    filename: record.filename,
    contentType: record.contentType,
    size: record.size,
  }
}

export async function uploadCustomerAttachment(
  request: Request,
  conversationId: string,
  messageId: string,
  file: File,
): Promise<TicketAttachment> {
  assertAttachmentsEnabled()
  const helpdesk = await conversationForCustomer(request, conversationId)
  const messages = await helpdesk.store.listMessages(conversationId, { includeInternal: false })
  const target = messages.find((item) => item.message.id === messageId)?.message
  if (!target || target.authorType !== 'contact') {
    httpError('You can only attach files to your own messages.', 403)
  }
  const attachment = await bindUploadedFile({ conversationId, messageId, file })
  await notifySupportAttachmentUploaded(helpdesk, conversationId, messageId)
  return attachment
}

export async function uploadAgentAttachment(
  request: Request,
  conversationId: string,
  messageId: string,
  file: File,
): Promise<TicketAttachment> {
  assertAttachmentsEnabled()
  await conversationForAgent(request, conversationId)
  return bindUploadedFile({ conversationId, messageId, file })
}

export async function listTicketAttachments(
  conversationId: string,
  options: { includeInternal: boolean },
): Promise<TicketAttachment[]> {
  const helpdesk = await getHelpdesk()
  const [files, messages] = await Promise.all([
    helpdesk.store.listAttachments(conversationId),
    helpdesk.store.listMessages(conversationId, { includeInternal: options.includeInternal }),
  ])
  const visible = new Set(messages.map((item) => item.message.id))
  return files
    .filter((file) => file.uploaded && (!file.messageId || visible.has(file.messageId)))
    .map((file) => ({
      id: file.id,
      messageId: file.messageId,
      filename: file.filename,
      contentType: file.contentType,
      size: file.size,
    }))
}

async function downloadAuthorized(
  request: Request,
  conversationId: string,
  attachmentId: string,
  options: { agent: boolean },
) {
  const helpdesk = options.agent
    ? await conversationForAgent(request, conversationId)
    : await conversationForCustomer(request, conversationId)

  const attachment = await helpdesk.store.getAttachment(attachmentId)
  if (!attachment?.uploaded || attachment.conversationId !== conversationId) {
    httpError('Attachment not found.', 404)
  }
  if (!options.agent && attachment.messageId) {
    const message = await helpdesk.store.getMessage(attachment.messageId)
    if (message?.internal) httpError('Attachment not found.', 404)
  }

  const stored = await getPrivateHelpdeskFile(attachment.key)
  return { attachment, stored }
}

export async function downloadCustomerAttachment(
  request: Request,
  conversationId: string,
  attachmentId: string,
) {
  return downloadAuthorized(request, conversationId, attachmentId, { agent: false })
}

export async function downloadAgentAttachment(
  request: Request,
  conversationId: string,
  attachmentId: string,
) {
  return downloadAuthorized(request, conversationId, attachmentId, { agent: true })
}

export function attachmentFileResponse(
  attachment: { filename: string },
  stored: { bytes: Buffer; contentType: string },
): Response {
  const inline = stored.contentType.startsWith('image/')
  // Header values are Latin-1 only; the original name travels in filename*.
  const asciiName = attachment.filename.replace(/[^\x20-\x7e]|["\\]/g, '_')
  const encodedName = encodeURIComponent(attachment.filename.toWellFormed()).replace(
    /['()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  )
  return new Response(new Uint8Array(stored.bytes), {
    status: 200,
    headers: {
      'content-type': stored.contentType,
      'content-length': String(stored.bytes.byteLength),
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
      'content-disposition': `${inline ? 'inline' : 'attachment'}; filename="${asciiName}"; filename*=UTF-8''${encodedName}`,
    },
  })
}

export async function downloadByStorageKey(request: Request, key: string) {
  assertAttachmentsEnabled()
  const conversationId = conversationIdFromStorageKey(key)
  if (!conversationId) httpError('Attachment not found.', 404)

  const identity = await identify(request)
  if (!identity) httpError('Sign in required.', 401)

  const helpdesk = identity.isAgent
    ? await conversationForAgent(request, conversationId)
    : await conversationForCustomer(request, conversationId)

  const files = await helpdesk.store.listAttachments(conversationId)
  const attachment = files.find((file) => file.key === key && file.uploaded)
  if (!attachment) httpError('Attachment not found.', 404)
  if (!identity.isAgent && attachment.messageId) {
    const message = await helpdesk.store.getMessage(attachment.messageId)
    if (message?.internal) httpError('Attachment not found.', 404)
  }

  const stored = await getPrivateHelpdeskFile(attachment.key)
  return { attachment, stored }
}

export async function firstCustomerMessageId(
  request: Request,
  conversationId: string,
): Promise<string | null> {
  const helpdesk = await conversationForCustomer(request, conversationId)
  const messages = await helpdesk.store.listMessages(conversationId, { includeInternal: false })
  return messages.find((item) => item.message.authorType === 'contact')?.message.id ?? null
}

export { HELPDESK_ATTACHMENT_MAX_FILES }
