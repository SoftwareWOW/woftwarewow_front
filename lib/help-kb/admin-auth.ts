import { createHash, timingSafeEqual } from 'node:crypto'
import { ADMIN_COOKIE, readCookie } from '@helpwell/core/api'

function adminToken(): string | undefined {
  const token = process.env.HELPWELL_ADMIN_TOKEN ?? ''
  return token.length >= 32 ? token : undefined
}

function knowledgeToken(): string | undefined {
  const token = process.env.HELPWELL_KNOWLEDGE_TOKEN?.trim() || process.env.HELPWELL_ADMIN_TOKEN || ''
  return token.length >= 32 ? token : undefined
}

const digest = (value: string) => createHash('sha256').update(value).digest()

function matches(presented: string | undefined, expected: string | undefined): boolean {
  return !!presented && !!expected && timingSafeEqual(digest(presented), digest(expected))
}

function bearer(request: Request): string | undefined {
  return /^Bearer\s+(\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
}

/** Same fail-closed admin check used by the HelpWell dashboard. */
export function isHelpKbAdmin(request: Request): boolean {
  const token = adminToken()
  return [bearer(request), readCookie(request, ADMIN_COOKIE) ?? undefined].some((presented) =>
    matches(presented, token),
  )
}

/** Authorized AI / integration access. Never grants article writes. */
export function isHelpKbKnowledgeAuthorized(request: Request): boolean {
  const token = knowledgeToken()
  return matches(bearer(request), token) || isHelpKbAdmin(request)
}

export function helpKbRequestFromHeaders(headerList: Headers, url = 'http://localhost/admin'): Request {
  return new Request(url, { headers: headerList })
}
