import { randomBytes } from 'node:crypto'

import type { HelpdeskEvent } from 'better-helpdesk'

import { sendBrevoRawEmail } from '@/lib/brevo/send-raw-email'
import { helpdeskAdminUrl } from '@/lib/helpdesk'
import { supportPublicUrl } from '@/lib/support-auth/config'

const ACCENT = '#615CCE'
const INK = '#171717'
const MUTED = '#666666'
const GROUND = '#EDEDED'
const MESSAGE_LIMIT = 6000

type NotifyStore = {
  getSetting<T>(key: string): Promise<T | null>
  addSetting(key: string, value: unknown): Promise<void>
  getContact(id: string): Promise<{ name: string | null; email: string | null } | null>
  getAgent(id: string): Promise<{ name: string | null; email: string | null } | null>
  getConversation(id: string): Promise<ConversationLike | null>
  listAttachments(conversationId: string): Promise<
    Array<{ filename: string; uploaded: boolean; messageId: string | null }>
  >
  listMessages(
    conversationId: string,
    options: { includeInternal: boolean },
  ): Promise<Array<{ message: { id: string; authorType: string; body: string } }>>
}

export type SupportNotifyHelpdesk = {
  reference: (conversation: { number: number }) => string
  store: NotifyStore
}

type ConversationLike = {
  id: string
  number: number
  inbox: string
  status: string
  subject: string | null
  title: string | null
  contactId: string
  resolvedAt?: Date | string | null
}

type MessageLike = {
  id: string
  authorType: string
  agentId?: string | null
  body: string
  internal?: boolean
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function layout(title: string, bodyHtml: string, bodyText: string) {
  const html = `<!DOCTYPE html><html><body style="margin:0;background:${GROUND};font-family:Segoe UI,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${GROUND};padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:560px;background:#fff;border-radius:10px;padding:28px 24px;">
        <tr><td style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${MUTED};font-weight:300;">WOW Superagency Support</td></tr>
        <tr><td style="padding-top:12px;font-size:22px;line-height:1.3;color:${INK};font-weight:300;">${title}</td></tr>
        <tr><td style="padding-top:16px;font-size:15px;line-height:1.55;color:${INK};font-weight:300;">${bodyHtml}</td></tr>
        <tr><td style="padding-top:24px;font-size:12px;color:${MUTED};font-weight:300;">© WOW Superagency · wow.onl</td></tr>
      </table>
    </td></tr>
  </table></body></html>`

  const text = `WOW Superagency Support\n\n${title}\n\n${bodyText}\n\n© WOW Superagency · wow.onl`
  return { html, text }
}

function button(href: string, label: string): string {
  return `<p style="margin:22px 0 0;"><a href="${escapeHtml(href)}" style="display:inline-block;background:${ACCENT};color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:300;">${escapeHtml(label)}</a></p>`
}

function clip(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length <= MESSAGE_LIMIT) return trimmed
  return `${trimmed.slice(0, MESSAGE_LIMIT)}\n\n[Message truncated. Open the ticket to read the rest.]`
}

function safeError(error: unknown): string {
  if (error instanceof Error) return error.message.replace(/xkeysib-[A-Za-z0-9_-]+/g, '[redacted]').slice(0, 240)
  return 'Unknown error'
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254
}

/** Server-only admin recipients. Comma or semicolon separated. */
export function supportAdminEmails(): string[] {
  const raw =
    process.env.SUPPORT_ADMIN_EMAIL?.trim() || process.env.HELPDESK_AGENT_EMAIL?.trim() || ''
  const seen = new Set<string>()
  const emails: string[] = []
  for (const part of raw.split(/[,;]/)) {
    const email = part.trim().toLowerCase()
    if (!email || !isEmail(email) || seen.has(email)) continue
    seen.add(email)
    emails.push(email)
  }
  return emails
}

export function parseDivisionFromMessage(body: string): { division: string; message: string } {
  const match = /^Division:\s*(.+?)\s*(?:\r?\n){2}([\s\S]*)$/.exec(body.trim())
  if (!match) return { division: 'Not specified', message: body.trim() }
  return {
    division: match[1].trim() || 'Not specified',
    message: match[2].trim() || body.trim(),
  }
}

export function adminTicketUrl(conversationId: string): string {
  const base = helpdeskAdminUrl().replace(/\/?$/, '/')
  return `${base}conversations/${encodeURIComponent(conversationId)}/`
}

/** The support portal opens this conversation after sign-in; ownership is checked by the ticket API. */
export function customerTicketUrl(conversationId: string): string {
  const url = new URL(supportPublicUrl())
  url.searchParams.set('ticket', conversationId)
  return url.toString()
}

function row(label: string, value: string): string {
  return `<p style="margin:0 0 8px;"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`
}

function attachmentBlock(names: string[]): { html: string; text: string } {
  if (names.length === 0) {
    return {
      html: `<p style="margin:12px 0 0;color:${MUTED};font-size:13px;">Attachments, if any, are available on the authenticated ticket. Files are not sent by email.</p>`,
      text: 'Attachments, if any, are available on the authenticated ticket. Files are not sent by email.',
    }
  }
  const list = names.map((name) => `<li>${escapeHtml(name)}</li>`).join('')
  return {
    html: `<p style="margin:12px 0 6px;"><strong>Attachments:</strong></p><ul style="margin:0;padding-left:18px;">${list}</ul><p style="margin:8px 0 0;color:${MUTED};font-size:13px;">Open the ticket to download private files.</p>`,
    text: `Attachments:\n${names.map((name) => `- ${name}`).join('\n')}\nOpen the ticket to download private files.`,
  }
}

export function renderAdminNewTicketEmail(input: {
  reference: string
  customerName: string
  customerEmail: string
  division: string
  subject: string
  message: string
  attachmentNames: string[]
  ticketUrl: string
}) {
  const files = attachmentBlock(input.attachmentNames)
  const title = 'New support ticket'
  const { html, text } = layout(
    title,
    `${row('Ticket reference', input.reference)}
     ${row('Customer name', input.customerName)}
     ${row('Customer email', input.customerEmail)}
     ${row('Division', input.division)}
     ${row('Subject', input.subject)}
     <p style="margin:12px 0 6px;"><strong>Message:</strong></p>
     <p style="margin:0;white-space:pre-wrap;">${escapeHtml(clip(input.message))}</p>
     ${files.html}
     ${button(input.ticketUrl, 'View Ticket')}`,
    `Ticket reference: ${input.reference}
Customer name: ${input.customerName}
Customer email: ${input.customerEmail}
Division: ${input.division}
Subject: ${input.subject}

${clip(input.message)}

${files.text}

View Ticket: ${input.ticketUrl}`,
  )
  return {
    subject: `[${input.reference}] New support ticket: ${input.subject}`,
    html,
    text,
  }
}

export function renderCustomerConfirmationEmail(input: {
  reference: string
  subject: string
  ticketUrl: string
}) {
  const { html, text } = layout(
    'We received your support ticket',
    `<p style="margin:0 0 12px;">Thanks for contacting WOW Superagency Support.</p>
     ${row('Ticket reference', input.reference)}
     ${row('Subject', input.subject)}
     <p style="margin:0 0 8px;">Our team will follow up as soon as possible. Keep this reference for your records.</p>
     ${button(input.ticketUrl, 'View your tickets')}`,
    `Thanks for contacting WOW Superagency Support.\n\nTicket reference: ${input.reference}\nSubject: ${input.subject}\n\nView your tickets: ${input.ticketUrl}`,
  )
  return {
    subject: `Support ticket ${input.reference} received`,
    html,
    text,
  }
}

export function renderAdminCustomerReplyEmail(input: {
  reference: string
  customerName: string
  customerEmail: string
  division: string
  subject: string
  message: string
  attachmentNames: string[]
  ticketUrl: string
}) {
  const files = attachmentBlock(input.attachmentNames)
  const { html, text } = layout(
    'Customer reply on a support ticket',
    `${row('Ticket reference', input.reference)}
     ${row('Customer name', input.customerName)}
     ${row('Customer email', input.customerEmail)}
     ${row('Division', input.division)}
     ${row('Subject', input.subject)}
     <p style="margin:12px 0 6px;"><strong>Reply:</strong></p>
     <p style="margin:0;white-space:pre-wrap;">${escapeHtml(clip(input.message))}</p>
     ${files.html}
     ${button(input.ticketUrl, 'View Ticket')}`,
    `Ticket reference: ${input.reference}
Customer name: ${input.customerName}
Customer email: ${input.customerEmail}
Division: ${input.division}
Subject: ${input.subject}

${clip(input.message)}

${files.text}

View Ticket: ${input.ticketUrl}`,
  )
  return {
    subject: `[${input.reference}] Customer reply: ${input.subject}`,
    html,
    text,
  }
}

export function renderCustomerAdminReplyEmail(input: {
  reference: string
  subject: string
  agentName: string
  message: string
  ticketUrl: string
}) {
  const { html, text } = layout(
    'New reply from Support',
    `${row('Ticket reference', input.reference)}
     ${row('Subject', input.subject)}
     ${row('From', input.agentName)}
     <p style="margin:12px 0;white-space:pre-wrap;">${escapeHtml(clip(input.message))}</p>
     <p style="margin:0;">Sign in to Support to continue the conversation. Private attachments stay on the ticket.</p>
     ${button(input.ticketUrl, 'Open conversation')}`,
    `Ticket reference: ${input.reference}\nSubject: ${input.subject}\nFrom: ${input.agentName}\n\n${clip(input.message)}\n\nOpen conversation: ${input.ticketUrl}`,
  )
  return {
    subject: `Re: ${input.subject} (${input.reference})`,
    html,
    text,
  }
}

export function renderCustomerClosedEmail(input: {
  reference: string
  subject: string
  ticketUrl: string
}) {
  const { html, text } = layout(
    'Your support ticket is closed',
    `${row('Ticket reference', input.reference)}
     ${row('Subject', input.subject)}
     <p style="margin:0 0 8px;">This ticket has been closed. You can still review the conversation on the Support page. Reply there if you need more help.</p>
     ${button(input.ticketUrl, 'View your tickets')}`,
    `Ticket reference: ${input.reference}\nSubject: ${input.subject}\n\nThis ticket has been closed. View your tickets: ${input.ticketUrl}`,
  )
  return {
    subject: `Support ticket ${input.reference} closed`,
    html,
    text,
  }
}

async function claimNotification(store: NotifyStore, key: string): Promise<boolean> {
  const existing = await store.getSetting<string>(key)
  if (existing) return false
  const token = randomBytes(16).toString('hex')
  await store.addSetting(key, token)
  const stored = await store.getSetting<string>(key)
  return stored === token
}

async function sendTo(
  recipients: Array<{ email: string; name?: string }>,
  content: { subject: string; html: string; text: string },
  kind: string,
): Promise<void> {
  for (const recipient of recipients) {
    try {
      const result = await sendBrevoRawEmail({
        to: { email: recipient.email, name: recipient.name },
        subject: content.subject,
        htmlContent: content.html,
        textContent: content.text,
      })
      if (!result.ok) {
        console.error('[support-email] delivery failed', { kind, error: result.error })
      }
    } catch (error) {
      console.error('[support-email] delivery failed', { kind, error: safeError(error) })
    }
  }
}

async function uploadedNames(
  store: NotifyStore,
  conversationId: string,
  messageId?: string,
): Promise<string[]> {
  const files = await store.listAttachments(conversationId)
  return files
    .filter((file) => file.uploaded && (!messageId || file.messageId === messageId))
    .map((file) => file.filename)
    .filter(Boolean)
}

async function contactDetails(
  store: NotifyStore,
  conversation: ConversationLike,
): Promise<{ name: string; email: string | null }> {
  const contact = await store.getContact(conversation.contactId)
  return {
    name: contact?.name?.trim() || 'Customer',
    email: contact?.email?.trim() || null,
  }
}

async function openingMessageBody(store: NotifyStore, conversationId: string, fallback: string) {
  const messages = await store.listMessages(conversationId, { includeInternal: false })
  return messages[0]?.message.body || fallback
}

function ticketSubject(conversation: ConversationLike): string {
  return (conversation.subject || conversation.title || 'Support request').trim() || 'Support request'
}

async function notifyAdminNewTicket(
  helpdesk: SupportNotifyHelpdesk,
  conversation: ConversationLike,
  message: MessageLike,
): Promise<void> {
  const recipients = supportAdminEmails()
  if (recipients.length === 0) {
    console.error('[support-email] SUPPORT_ADMIN_EMAIL is not configured')
    return
  }
  const claimed = await claimNotification(
    helpdesk.store,
    `support-mail:new-admin:${conversation.id}`,
  )
  if (!claimed) return

  const contact = await contactDetails(helpdesk.store, conversation)
  const parsed = parseDivisionFromMessage(message.body)
  const content = renderAdminNewTicketEmail({
    reference: helpdesk.reference(conversation),
    customerName: contact.name,
    customerEmail: contact.email || 'Not provided',
    division: parsed.division,
    subject: ticketSubject(conversation),
    message: parsed.message,
    attachmentNames: await uploadedNames(helpdesk.store, conversation.id),
    ticketUrl: adminTicketUrl(conversation.id),
  })
  await sendTo(
    recipients.map((email) => ({ email })),
    content,
    'new-admin',
  )
}

async function notifyCustomerConfirmation(
  helpdesk: SupportNotifyHelpdesk,
  conversation: ConversationLike,
): Promise<void> {
  const contact = await contactDetails(helpdesk.store, conversation)
  if (!contact.email) {
    console.error('[support-email] customer confirmation skipped: no email', {
      conversationId: conversation.id,
    })
    return
  }
  const claimed = await claimNotification(
    helpdesk.store,
    `support-mail:new-customer:${conversation.id}`,
  )
  if (!claimed) return

  const content = renderCustomerConfirmationEmail({
    reference: helpdesk.reference(conversation),
    subject: ticketSubject(conversation),
    ticketUrl: customerTicketUrl(conversation.id),
  })
  await sendTo([{ email: contact.email, name: contact.name }], content, 'new-customer')
}

async function notifyAdminCustomerReply(
  helpdesk: SupportNotifyHelpdesk,
  conversation: ConversationLike,
  message: MessageLike,
): Promise<void> {
  const recipients = supportAdminEmails()
  if (recipients.length === 0) {
    console.error('[support-email] SUPPORT_ADMIN_EMAIL is not configured')
    return
  }
  const claimed = await claimNotification(
    helpdesk.store,
    `support-mail:customer-reply:${message.id}`,
  )
  if (!claimed) return

  const contact = await contactDetails(helpdesk.store, conversation)
  const opening = await openingMessageBody(helpdesk.store, conversation.id, message.body)
  const parsed = parseDivisionFromMessage(opening)
  const content = renderAdminCustomerReplyEmail({
    reference: helpdesk.reference(conversation),
    customerName: contact.name,
    customerEmail: contact.email || 'Not provided',
    division: parsed.division,
    subject: ticketSubject(conversation),
    message: message.body,
    attachmentNames: await uploadedNames(helpdesk.store, conversation.id, message.id),
    ticketUrl: adminTicketUrl(conversation.id),
  })
  await sendTo(
    recipients.map((email) => ({ email })),
    content,
    'customer-reply',
  )
}

async function notifyCustomerAdminReply(
  helpdesk: SupportNotifyHelpdesk,
  conversation: ConversationLike,
  message: MessageLike,
): Promise<void> {
  const contact = await contactDetails(helpdesk.store, conversation)
  if (!contact.email) {
    console.error('[support-email] customer reply skipped: no email', {
      conversationId: conversation.id,
    })
    return
  }
  const claimed = await claimNotification(helpdesk.store, `support-mail:agent-reply:${message.id}`)
  if (!claimed) return

  const agent = message.agentId ? await helpdesk.store.getAgent(message.agentId) : null
  const content = renderCustomerAdminReplyEmail({
    reference: helpdesk.reference(conversation),
    subject: ticketSubject(conversation),
    agentName: agent?.name?.trim() || 'WOW Superagency Support',
    message: message.body,
    ticketUrl: customerTicketUrl(conversation.id),
  })
  await sendTo([{ email: contact.email, name: contact.name }], content, 'agent-reply')
}

async function notifyCustomerClosed(
  helpdesk: SupportNotifyHelpdesk,
  conversation: ConversationLike,
): Promise<void> {
  const contact = await contactDetails(helpdesk.store, conversation)
  if (!contact.email) {
    console.error('[support-email] close notice skipped: no email', {
      conversationId: conversation.id,
    })
    return
  }
  const closedAt =
    conversation.resolvedAt instanceof Date
      ? conversation.resolvedAt.toISOString()
      : conversation.resolvedAt || 'resolved'
  const claimed = await claimNotification(
    helpdesk.store,
    `support-mail:closed:${conversation.id}:${closedAt}`,
  )
  if (!claimed) return

  const content = renderCustomerClosedEmail({
    reference: helpdesk.reference(conversation),
    subject: ticketSubject(conversation),
    ticketUrl: customerTicketUrl(conversation.id),
  })
  await sendTo([{ email: contact.email, name: contact.name }], content, 'closed')
}

function isSupportInbox(inbox: string | undefined): boolean {
  return !inbox || inbox === 'support'
}

/** Runs after Better Helpdesk has stored the change. Failures never undo the ticket. */
export async function notifySupportTicketEvent(
  helpdesk: SupportNotifyHelpdesk,
  event: HelpdeskEvent,
): Promise<void> {
  try {
    if (!isSupportInbox(event.conversation.inbox)) return

    if (event.kind === 'conversation.created') {
      if (event.message.authorType === 'contact') {
        await notifyAdminNewTicket(helpdesk, event.conversation, event.message)
        await notifyCustomerConfirmation(helpdesk, event.conversation)
        return
      }
      if (event.message.authorType === 'agent' && !event.message.internal) {
        await notifyCustomerAdminReply(helpdesk, event.conversation, event.message)
      }
      return
    }

    if (event.kind === 'message.created') {
      if (event.internal || event.message.internal) return
      if (event.message.authorType === 'contact') {
        await notifyAdminCustomerReply(helpdesk, event.conversation, event.message)
        return
      }
      if (event.message.authorType === 'agent') {
        await notifyCustomerAdminReply(helpdesk, event.conversation, event.message)
      }
      return
    }

    if (event.kind === 'conversation.updated') {
      if (event.before.status && event.before.status !== 'resolved' && event.conversation.status === 'resolved') {
        await notifyCustomerClosed(helpdesk, event.conversation)
      }
    }
  } catch (error) {
    console.error('[support-email] notification failed', {
      kind: event.kind,
      conversationId: event.conversation.id,
      error: safeError(error),
    })
  }
}

/**
 * After a customer file lands, send the admin notice if the create/reply event
 * did not already claim it. Already-sent notices stay single.
 */
export async function notifySupportAttachmentUploaded(
  helpdesk: SupportNotifyHelpdesk,
  conversationId: string,
  messageId: string,
): Promise<void> {
  try {
    const conversation = await helpdesk.store.getConversation(conversationId)
    if (!conversation || !isSupportInbox(conversation.inbox)) return
    const messages = await helpdesk.store.listMessages(conversationId, { includeInternal: false })
    const target = messages.find((item) => item.message.id === messageId)?.message
    if (!target || target.authorType !== 'contact') return

    if (messages[0]?.message.id === messageId) {
      await notifyAdminNewTicket(helpdesk, conversation, {
        id: target.id,
        authorType: target.authorType,
        body: target.body,
      })
      return
    }

    await notifyAdminCustomerReply(helpdesk, conversation, {
      id: target.id,
      authorType: target.authorType,
      body: target.body,
    })
  } catch (error) {
    console.error('[support-email] attachment notice failed', {
      conversationId,
      error: safeError(error),
    })
  }
}
