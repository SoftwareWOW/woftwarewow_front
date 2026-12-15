import { NextResponse } from 'next/server'

import { clearSupportSessionCookieHeader, readSupportSessionToken } from '@/lib/support-auth/cookies'
import { revokeSessionToken } from '@/lib/support-auth/session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const token = readSupportSessionToken(request)
  try {
    await revokeSessionToken(token)
  } catch (error) {
    console.error('[support-auth] logout revoke failed', error)
  }

  const response = NextResponse.json({ ok: true })
  response.headers.append('Set-Cookie', clearSupportSessionCookieHeader())
  return response
}
