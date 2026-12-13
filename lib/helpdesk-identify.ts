import { createHash, timingSafeEqual } from 'node:crypto'
import type { Identity } from 'better-helpdesk'

const AGENT_COOKIE = 'hd_agent'

function digest(value: string) {
  return createHash('sha256').update(value).digest()
}

function readCookie(request: Request, name: string): string | undefined {
  const raw = request.headers.get('cookie')
  if (!raw) return undefined
  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return decodeURIComponent(rest.join('='))
  }
  return undefined
}

/** HELPDESK_AGENT_TOKEN when long enough to be a secret (≥ 32 chars). */
function agentToken(): string | undefined {
  const token = process.env.HELPDESK_AGENT_TOKEN ?? ''
  return token.length >= 32 ? token : undefined
}

function tokenMatches(presented: string | undefined, expected: string | undefined): boolean {
  if (!presented || !expected) return false
  const a = digest(presented)
  const b = digest(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

/**
 * Better Helpdesk identity.
 *
 * This app has no shared customer/session auth for support yet, so:
 * - Anonymous visitors → `null` (public inbox still accepts tickets)
 * - Agents → bearer `Authorization: Bearer <HELPDESK_AGENT_TOKEN>` or `hd_agent` cookie
 *
 * Replace with your real session check when customer/agent login is available.
 * Never grant `isAgent` from a cookie/header anyone can invent without a server secret.
 */
export async function identify(request: Request): Promise<Identity | null> {
  const expected = agentToken()
  const bearer = /^Bearer\s+(\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
  const cookie = readCookie(request, AGENT_COOKIE)

  if (tokenMatches(bearer, expected) || tokenMatches(cookie, expected)) {
    return {
      user: {
        id: 'agent-admin',
        email: process.env.HELPDESK_AGENT_EMAIL ?? 'support@wow.onl',
        emailVerified: true,
        name: process.env.HELPDESK_AGENT_NAME ?? 'Software WOW Support',
      },
      orgs: [{ id: 'software-wow', name: 'Software WOW' }],
      isAgent: true,
    }
  }

  // Optional signed-in customer identity via HELPDESK_IDENTITY_SECRET later.
  // Until then, anonymous visitors use the public inbox.
  return null
}

export { AGENT_COOKIE }
