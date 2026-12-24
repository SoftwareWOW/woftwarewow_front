/**
 * Support notification checks and Brevo delivery test.
 * Loads .env.local without printing secrets.
 *
 *   npx --yes tsx --tsconfig tsconfig.json scripts/test-support-email-notifications.ts
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { sendBrevoRawEmail } from '../lib/brevo/send-raw-email'
import { sendHelpdeskBrevoEmail } from '../lib/brevo/send-support-email'
import {
  adminTicketUrl,
  notifySupportTicketEvent,
  parseDivisionFromMessage,
  renderAdminCustomerReplyEmail,
  renderAdminNewTicketEmail,
  renderCustomerAdminReplyEmail,
  renderCustomerClosedEmail,
  renderCustomerConfirmationEmail,
  supportAdminEmails,
  type SupportNotifyHelpdesk,
} from '../lib/support-ticket-notifications'

function loadEnvFile(filePath: string) {
  let text = ''
  try {
    text = readFileSync(filePath, 'utf8')
  } catch {
    return
  }
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq <= 0) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!(key in process.env)) process.env[key] = value
  }
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function present(name: string): boolean {
  return Boolean(process.env[name]?.trim())
}

async function main() {
  loadEnvFile(resolve(process.cwd(), '.env.local'))

  if (!process.env.SUPPORT_ADMIN_EMAIL?.trim()) {
    process.env.SUPPORT_ADMIN_EMAIL =
      process.env.BREVO_CONTACT_RECIPIENT_EMAIL?.trim() ||
      process.env.HELPDESK_AGENT_EMAIL?.trim() ||
      ''
  }

  const previousAdmin = process.env.SUPPORT_ADMIN_EMAIL
  process.env.SUPPORT_ADMIN_EMAIL = 'one@example.com, two@example.com; one@example.com'
  const parsedRecipients = supportAdminEmails()
  process.env.SUPPORT_ADMIN_EMAIL = previousAdmin
  assert(
    parsedRecipients.join(',') === 'one@example.com,two@example.com',
    'SUPPORT_ADMIN_EMAIL should accept multiple unique addresses',
  )

  const divided = parseDivisionFromMessage('Division: Business Growth\n\nNeed help with billing.')
  assert(divided.division === 'Business Growth', 'Division prefix should be parsed')
  assert(divided.message === 'Need help with billing.', 'Ticket message should exclude the division prefix')

  const ticketUrl = adminTicketUrl('ticket-123')
  assert(ticketUrl.includes('/helpdesk/conversations/ticket-123/'), 'Admin link should open the authenticated ticket')
  assert(!ticketUrl.includes('undefined'), 'Admin link should be absolute')

  const adminNew = renderAdminNewTicketEmail({
    reference: 'WOW-1001',
    customerName: 'Ada Lovelace',
    customerEmail: 'ada@example.com',
    division: 'Business Growth',
    subject: 'Billing question',
    message: 'Need help with billing.',
    attachmentNames: ['invoice.pdf'],
    ticketUrl,
  })
  for (const needle of [
    'WOW-1001',
    'Ada Lovelace',
    'ada@example.com',
    'Business Growth',
    'Billing question',
    'Need help with billing.',
    'invoice.pdf',
    'View Ticket',
    ticketUrl,
  ]) {
    assert(adminNew.html.includes(needle) || adminNew.text.includes(needle), `Admin email missing ${needle}`)
  }
  assert(!adminNew.html.includes('application/pdf'), 'Admin email must not embed file bytes')

  const confirmation = renderCustomerConfirmationEmail({
    reference: 'WOW-1001',
    subject: 'Billing question',
    ticketUrl: 'https://support.wow.onl',
  })
  assert(confirmation.html.includes('WOW-1001'), 'Customer confirmation must include the ticket reference')

  const customerReply = renderAdminCustomerReplyEmail({
    reference: 'WOW-1001',
    customerName: 'Ada Lovelace',
    customerEmail: 'ada@example.com',
    division: 'Business Growth',
    subject: 'Billing question',
    message: 'Any update?',
    attachmentNames: [],
    ticketUrl,
  })
  assert(customerReply.html.includes('Any update?'), 'Admin reply notice must include the customer reply')

  const agentReply = renderCustomerAdminReplyEmail({
    reference: 'WOW-1001',
    subject: 'Billing question',
    agentName: 'WOW Superagency Support',
    message: 'We are looking into this.',
    ticketUrl: 'https://support.wow.onl',
  })
  assert(agentReply.html.includes('We are looking into this.'), 'Customer notice must include the admin reply')

  const closed = renderCustomerClosedEmail({
    reference: 'WOW-1001',
    subject: 'Billing question',
    ticketUrl: 'https://support.wow.onl',
  })
  assert(closed.subject.includes('closed'), 'Close notice must tell the customer the ticket is closed')

  console.log('Template and configuration checks passed.')

  const settings = new Map<string, unknown>()
  const fakeHelpdesk: SupportNotifyHelpdesk = {
    reference: (conversation) => `WOW-${conversation.number}`,
    store: {
      async getSetting<T>(key: string) {
        return (settings.get(key) as T | undefined) ?? null
      },
      async addSetting(key: string, value: unknown) {
        if (!settings.has(key)) settings.set(key, value)
      },
      async getContact() {
        return { name: 'Ada Lovelace', email: 'ada@example.com' }
      },
      async getAgent() {
        return { name: 'WOW Superagency Support', email: 'support@wow.onl' }
      },
      async getConversation() {
        return null
      },
      async listAttachments() {
        return [{ filename: 'invoice.pdf', uploaded: true, messageId: 'msg-1' }]
      },
      async listMessages() {
        return [
          {
            message: {
              id: 'msg-1',
              authorType: 'contact',
              body: 'Division: Business Growth\n\nNeed help with billing.',
            },
          },
        ]
      },
    },
  }

  const originalFetch = globalThis.fetch
  let mockedSends = 0
  globalThis.fetch = (async () => {
    mockedSends += 1
    return new Response(JSON.stringify({ messageId: 'test-message' }), {
      status: 201,
      headers: { 'content-type': 'application/json' },
    })
  }) as typeof fetch

  try {
    const created = {
      kind: 'conversation.created' as const,
      conversation: {
        id: 'conv-1',
        number: 1001,
        inbox: 'support',
        status: 'open',
        subject: 'Billing question',
        title: null,
        contactId: 'contact-1',
      },
      message: {
        id: 'msg-1',
        authorType: 'contact' as const,
        body: 'Division: Business Growth\n\nNeed help with billing.',
        internal: false,
      },
    }
    await notifySupportTicketEvent(fakeHelpdesk, created as never)
    const afterCreate = mockedSends
    assert(afterCreate >= 2, `New ticket should send admin and customer emails, got ${afterCreate}`)
    await notifySupportTicketEvent(fakeHelpdesk, created as never)
    assert(mockedSends === afterCreate, 'Duplicate new-ticket events must not send again')

    await sendHelpdeskBrevoEmail({
      kind: 'customer-receipt',
      to: 'ada@example.com',
      locale: 'en',
      reference: 'WOW-1001',
    })
    assert(mockedSends === afterCreate, 'Built-in receipt mail must stay skipped')
  } finally {
    globalThis.fetch = originalFetch
  }

  console.log('Duplicate-prevention checks passed.')

  const required = ['BREVO_API_KEY', 'BREVO_SENDER_EMAIL', 'BREVO_SENDER_NAME']
  const missing = required.filter((name) => !present(name))
  if (missing.length > 0) {
    throw new Error(`Missing Brevo configuration: ${missing.join(', ')}`)
  }

  const recipients = supportAdminEmails()
  assert(recipients.length > 0, 'No delivery recipient is configured')
  const to = recipients[0]
  const deliveries = [
    { kind: 'admin-new-ticket', content: adminNew },
    { kind: 'customer-confirmation', content: confirmation },
    { kind: 'admin-customer-reply', content: customerReply },
    { kind: 'customer-admin-reply', content: agentReply },
    { kind: 'customer-closed', content: closed },
  ]

  let failed = 0
  for (const item of deliveries) {
    const result = await sendBrevoRawEmail({
      to: { email: to },
      subject: `[delivery-test] ${item.content.subject}`,
      htmlContent: item.content.html,
      textContent: item.content.text,
    })
    if (result.ok) {
      console.log(`Delivery ${item.kind}: ok${result.messageId ? ` id=${result.messageId}` : ''}`)
    } else {
      failed += 1
      console.error(`Delivery ${item.kind}: failed (${result.error})`)
    }
  }

  if (failed > 0) {
    throw new Error(`${failed} email delivery test(s) failed`)
  }
  console.log(`Email delivery tests passed for ${deliveries.length} messages.`)
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Unknown test error'
  console.error(message.replace(/xkeysib-[A-Za-z0-9_-]+/g, '[redacted]'))
  process.exit(1)
})
