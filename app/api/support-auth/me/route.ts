import { signIdentityToken } from 'better-helpdesk'
import { NextResponse } from 'next/server'

import { identityTokenSecret } from '@/lib/support-auth/config'
import { readSupportSessionToken } from '@/lib/support-auth/cookies'
import { findCustomerBySessionToken } from '@/lib/support-auth/session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const token = readSupportSessionToken(request)
    const customer = await findCustomerBySessionToken(token)
    if (!customer) {
      return NextResponse.json({ ok: true, customer: null })
    }

    let identityToken: string | undefined
    const secret = identityTokenSecret()
    if (secret) {
      identityToken = signIdentityToken(
        {
          sub: customer.id,
          email: customer.email,
          email_verified: true,
          name: customer.name ?? undefined,
        },
        secret,
        { expiresInSeconds: 60 * 60 },
      )
    }

    return NextResponse.json({
      ok: true,
      customer: { id: customer.id, email: customer.email, name: customer.name },
      identityToken,
    })
  } catch (error) {
    console.error('[support-auth] me failed', error)
    return NextResponse.json({ ok: true, customer: null })
  }
}
