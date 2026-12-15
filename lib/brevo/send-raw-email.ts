import { getRequiredEnv } from '@/lib/brevo/env'

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email'

export type SendEmailResult =
  | { ok: true; messageId?: string }
  | { ok: false; error: string }

export async function sendBrevoRawEmail(input: {
  to: { email: string; name?: string }
  subject: string
  htmlContent: string
  textContent: string
  replyTo?: { email: string; name?: string }
}): Promise<SendEmailResult> {
  const apiKey = getRequiredEnv('BREVO_API_KEY')
  const senderEmail = getRequiredEnv('BREVO_SENDER_EMAIL')
  const senderName = getRequiredEnv('BREVO_SENDER_NAME') ?? 'WOW Superagency'

  if (!apiKey) return { ok: false, error: 'BREVO_API_KEY is not configured.' }
  if (!senderEmail) return { ok: false, error: 'BREVO_SENDER_EMAIL is not configured.' }

  const response = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { email: senderEmail, name: senderName },
      to: [{ email: input.to.email, name: input.to.name || input.to.email }],
      replyTo: input.replyTo,
      subject: input.subject,
      htmlContent: input.htmlContent,
      textContent: input.textContent,
    }),
  })

  const data = (await response.json().catch(() => null)) as
    | { messageId?: string; message?: string }
    | null

  if (!response.ok) {
    return {
      ok: false,
      error: data?.message ?? `Brevo API request failed with status ${response.status}.`,
    }
  }

  return { ok: true, messageId: data?.messageId }
}
