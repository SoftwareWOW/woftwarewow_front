import { NextResponse } from 'next/server'

import { isValidEmail, normalizeEmail, NAME_MAX } from '@/lib/support-auth/config'
import { requestSupportOtp } from '@/lib/support-auth/otp'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let body: { email?: string; name?: string }
  try {
    body = (await request.json()) as { email?: string; name?: string }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const email = normalizeEmail(body.email ?? '')
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 })
  }

  const name = body.name?.trim().slice(0, NAME_MAX) || undefined
  const forwarded = request.headers.get('x-forwarded-for')
  const clientIp = forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip')

  try {
    const result = await requestSupportOtp({ email, name, clientIp })
    if (!result.ok) {
      return NextResponse.json(result, { status: result.retryAfterSeconds ? 429 : 400 })
    }
    // Always same success shape (anti-enumeration).
    return NextResponse.json({
      ok: true,
      message: 'If that email can receive mail, a verification code is on its way.',
    })
  } catch (error) {
    console.error('[support-auth] request-code failed', error)
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : 'Verification is temporarily unavailable. Check HELPDESK_DATABASE_URL and Brevo configuration.',
      },
      { status: 503 },
    )
  }
}
