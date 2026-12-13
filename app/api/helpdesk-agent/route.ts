import { createHash, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

import { AGENT_COOKIE } from '@/lib/helpdesk-identify'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function digest(value: string) {
  return createHash('sha256').update(value).digest()
}

function agentToken(): string | undefined {
  const token = process.env.HELPDESK_AGENT_TOKEN ?? ''
  return token.length >= 32 ? token : undefined
}

/**
 * Sets/clears the agent cookie used by `identify` until real session auth exists.
 * Only accepts the configured HELPDESK_AGENT_TOKEN (never invents access).
 */
export async function POST(request: Request) {
  const expected = agentToken()
  if (!expected) {
    return NextResponse.json(
      { error: 'HELPDESK_AGENT_TOKEN is not configured (must be at least 32 characters).' },
      { status: 503 },
    )
  }

  let body: { token?: string; action?: string }
  try {
    body = (await request.json()) as { token?: string; action?: string }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  if (body.action === 'signout') {
    const response = NextResponse.json({ ok: true })
    response.cookies.set(AGENT_COOKIE, '', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
      secure: process.env.NODE_ENV === 'production',
    })
    return response
  }

  const presented = body.token?.trim() ?? ''
  const a = digest(presented)
  const b = digest(expected)
  if (!presented || a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid agent token.' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set(AGENT_COOKIE, presented, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
    secure: process.env.NODE_ENV === 'production',
  })
  return response
}
