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

function requestPath(request: Request): string {
  try {
    return new URL(request.url).pathname
  } catch {
    return ''
  }
}

/** Customer widget calls must ignore the agent cookie so tickets stay on the signed-in customer. */
export function withoutAgentCookie(cookieHeader: string | null): string {
  if (!cookieHeader) return ''
  return cookieHeader
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith(`${AGENT_COOKIE}=`))
    .join('; ')
}

export function requestWithoutAgentCookie(request: Request): Request {
  const headers = new Headers(request.headers)
  const cookie = withoutAgentCookie(request.headers.get('cookie'))
  if (cookie) headers.set('cookie', cookie)
  else headers.delete('cookie')

  const init: RequestInit & { duplex?: 'half' } = {
    method: request.method,
    headers,
  }
  if (request.method !== 'GET' && request.method !== 'HEAD' && request.body) {
    init.body = request.body
    init.duplex = 'half'
  }
  return new Request(request.url, init)
}

function agentIdentity(request: Request): Identity | null {
  const expected = agentToken()
  const bearer = /^Bearer\s+(\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
  const cookie = readCookie(request, AGENT_COOKIE)
  if (!tokenMatches(bearer, expected) && !tokenMatches(cookie, expected)) return null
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

async function customerIdentity(request: Request): Promise<Identity | null> {
  try {
    const sessionToken = readSupportSessionToken(request)
    const customer = await findCustomerBySessionToken(sessionToken)
    if (!customer) return null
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
  } catch (error) {
    // Auth DB unavailable (e.g. local SQLite-only) — fall through to anonymous.
    console.error('[helpdesk-identify] customer session lookup failed', error)
    return null
  }
}

/**
 * Better Helpdesk identity.
 *
 * Agent inbox routes prefer the agent cookie.
 * Customer widget routes prefer the support session, even if an agent cookie is also present.
 */
export async function identify(request: Request): Promise<Identity | null> {
  const widget = requestPath(request).includes('/widget/')
  if (widget) {
    return (await customerIdentity(request)) ?? agentIdentity(request)
  }
  return agentIdentity(request) ?? (await customerIdentity(request))
}

export { AGENT_COOKIE }
