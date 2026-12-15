import type { HelpdeskEmail } from 'better-helpdesk'

import { sendBrevoRawEmail, type SendEmailResult } from '@/lib/brevo/send-raw-email'
import { supportPublicUrl } from '@/lib/support-auth/config'

const ACCENT = '#615CCE'
const INK = '#171717'
const MUTED = '#666666'
const GROUND = '#EDEDED'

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

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export async function sendSupportOtpEmail(input: {
  email: string
  code: string
  name?: string | null
}): Promise<SendEmailResult> {
  const supportUrl = supportPublicUrl()
  const greeting = input.name ? `Hi ${escapeHtml(input.name)},` : 'Hi,'
  const { html, text } = layout(
    'Your verification code',
    `<p style="margin:0 0 12px;">${greeting}</p>
     <p style="margin:0 0 12px;">Use this code to access WOW Superagency Support. It expires in 5 minutes.</p>
     <p style="margin:16px 0;font-size:28px;letter-spacing:0.35em;color:${ACCENT};font-weight:300;">${escapeHtml(input.code)}</p>
     <p style="margin:0;color:${MUTED};font-size:13px;">If you did not request this, you can ignore this email.</p>
     <p style="margin:16px 0 0;"><a href="${escapeHtml(supportUrl)}" style="color:${ACCENT};">Open Support</a></p>`,
    `${input.name ? `Hi ${input.name},` : 'Hi,'}\n\nYour verification code is ${input.code}. It expires in 5 minutes.\n\nOpen Support: ${supportUrl}\n\nIf you did not request this, ignore this email.`,
  )

  return sendBrevoRawEmail({
    to: { email: input.email, name: input.name || undefined },
    subject: 'Your WOW Superagency Support verification code',
    htmlContent: html,
    textContent: text,
  })
}

/** Better Helpdesk outbound email adapter → Brevo. Throws only on hard config errors; logs delivery failures. */
export async function sendHelpdeskBrevoEmail(message: HelpdeskEmail): Promise<void> {
  const supportUrl = supportPublicUrl()

  if (message.kind === 'customer-receipt') {
    const { html, text } = layout(
      'We received your request',
      `<p style="margin:0 0 12px;">Thanks for contacting WOW Superagency Support.</p>
       <p style="margin:0 0 8px;"><strong>Reference:</strong> ${escapeHtml(message.reference)}</p>
       <p style="margin:0 0 16px;">Our team will follow up as soon as possible. You can review this ticket anytime on the Support page.</p>
       <p style="margin:0;"><a href="${escapeHtml(supportUrl)}" style="color:${ACCENT};">View your tickets</a></p>`,
      `Thanks for contacting WOW Superagency Support.\n\nReference: ${message.reference}\n\nView your tickets: ${supportUrl}`,
    )
    const result = await sendBrevoRawEmail({
      to: { email: message.to },
      subject: `Support request ${message.reference}`,
      htmlContent: html,
      textContent: text,
      replyTo: message.replyTo ? { email: message.replyTo } : undefined,
    })
    if (!result.ok) console.error('[support-email] receipt failed:', result.error)
    return
  }

  if (message.kind === 'customer-reply') {
    const subjectLine = message.subject?.trim() || message.reference
    const { html, text } = layout(
      'New reply from Support',
      `<p style="margin:0 0 8px;"><strong>Reference:</strong> ${escapeHtml(message.reference)}</p>
       ${message.subject ? `<p style="margin:0 0 8px;"><strong>Subject:</strong> ${escapeHtml(message.subject)}</p>` : ''}
       <p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(message.agentName)}</p>
       <p style="margin:16px 0;white-space:pre-wrap;">${escapeHtml(message.body)}</p>
       <p style="margin:0;"><a href="${escapeHtml(supportUrl)}" style="color:${ACCENT};">Open conversation</a></p>`,
      `New reply on ${message.reference}${message.subject ? ` — ${message.subject}` : ''}\nFrom: ${message.agentName}\n\n${message.body}\n\nOpen conversation: ${supportUrl}`,
    )
    const result = await sendBrevoRawEmail({
      to: { email: message.to },
      subject: `Re: ${subjectLine}`,
      htmlContent: html,
      textContent: text,
      replyTo: message.replyTo ? { email: message.replyTo } : undefined,
    })
    if (!result.ok) console.error('[support-email] reply notify failed:', result.error)
    return
  }

  // Agent-facing emails (new/reminder/mention/sla) — best-effort via Brevo.
  if (
    message.kind === 'agent-new' ||
    message.kind === 'agent-reminder' ||
    message.kind === 'agent-mention' ||
    message.kind === 'agent-sla'
  ) {
    const { html, text } = layout(
      message.kind === 'agent-new' ? 'New support ticket' : 'Support update',
      `<p style="margin:0 0 8px;"><strong>Reference:</strong> ${escapeHtml(message.reference)}</p>
       <p style="margin:0 0 8px;"><strong>Subject:</strong> ${escapeHtml(message.subject)}</p>
       <p style="margin:16px 0;white-space:pre-wrap;">${escapeHtml(message.body)}</p>
       <p style="margin:0;"><a href="${escapeHtml(message.url)}" style="color:${ACCENT};">Open in Helpdesk</a></p>`,
      `${message.reference} — ${message.subject}\n\n${message.body}\n\n${message.url}`,
    )
    const result = await sendBrevoRawEmail({
      to: { email: message.to },
      subject: `[${message.reference}] ${message.subject}`,
      htmlContent: html,
      textContent: text,
    })
    if (!result.ok) console.error('[support-email] agent notify failed:', result.error)
  }
}
