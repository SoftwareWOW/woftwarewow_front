import { NextResponse } from 'next/server'

import { isValidEmail, normalizeEmail } from '@/lib/support-auth/config'
import { supportSessionCookieHeader } from '@/lib/support-auth/cookies'
import { verifySupportOtp } from '@/lib/support-auth/otp'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let body: { email?: string; code?: string }
  try {
    body = (await request.json()) as { email?: string; code?: string }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const email = normalizeEmail(body.email ?? '')
  const code = body.code?.trim() ?? ''
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 })
  }

  try {
    const result = await verifySupportOtp({ email, code })
    if (!result.ok) {
      return NextResponse.json(result, { status: 400 })
    }

    const response = NextResponse.json({
      ok: true,
      customer: { id: result.customerId, email: result.email, name: result.name },
    })
    response.headers.append('Set-Cookie', supportSessionCookieHeader(result.sessionToken))
    return response
  } catch (error) {
    console.error('[support-auth] verify failed', error)
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : 'Verification is temporarily unavailable.',
      },
      { status: 503 },
    )
  }
}
