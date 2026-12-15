import { SUPPORT_SESSION_COOKIE, sessionTtlMs } from '@/lib/support-auth/config'
import { isProductionRuntime } from '@/lib/is-production'

export function readSupportSessionToken(request: Request): string | undefined {
  const raw = request.headers.get('cookie')
  if (!raw) return undefined
  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === SUPPORT_SESSION_COOKIE) {
      try {
        return decodeURIComponent(rest.join('='))
      } catch {
        return rest.join('=')
      }
    }
  }
  return undefined
}

export function supportSessionCookieHeader(token: string): string {
  const maxAge = Math.floor(sessionTtlMs() / 1000)
  const parts = [
    `${SUPPORT_SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ]
  if (isProductionRuntime()) parts.push('Secure')
  return parts.join('; ')
}

export function clearSupportSessionCookieHeader(): string {
  const parts = [
    `${SUPPORT_SESSION_COOKIE}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ]
  if (isProductionRuntime()) parts.push('Secure')
  return parts.join('; ')
}
