import { createHash, timingSafeEqual } from 'node:crypto'
import type { Identity } from 'better-helpdesk'

import { readSupportSessionToken } from '@/lib/support-auth/cookies'
import { findCustomerBySessionToken } from '@/lib/support-auth/session'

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
 * Priority:
 * 1. Support agents via bearer / hd_agent cookie + HELPDESK_AGENT_TOKEN
 * 2. Verified customers via wow_support_session cookie (email OTP)
 * 3. Otherwise null → anonymous visitor (public inbox only; localStorage visitor token)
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
        name: process.env.HELPDESK_AGENT_NAME ?? 'WOW Superagency Support',
      },
      orgs: [{ id: 'wow-superagency', name: 'WOW Superagency' }],
      isAgent: true,
    }
  }

  try {
    const sessionToken = readSupportSessionToken(request)
    const customer = await findCustomerBySessionToken(sessionToken)
    if (customer) {
      return {
        user: {
          id: customer.id,
          email: customer.email,
          emailVerified: true,
          name: customer.name,
        },
        orgs: [],
        isAgent: false,
      }
    }
  } catch (error) {
    // Auth DB unavailable (e.g. local SQLite-only) — fall through to anonymous.
    console.error('[helpdesk-identify] customer session lookup failed', error)
  }

  return null
}

export { AGENT_COOKIE }
