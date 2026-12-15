import { createHash, randomBytes } from 'node:crypto'

export const SUPPORT_SESSION_COOKIE = 'wow_support_session'

/** HMAC key for hashing OTP codes and session tokens. */
export function authPepper(): string {
  const pepper =
    process.env.SUPPORT_AUTH_PEPPER?.trim() ||
    process.env.HELPDESK_IDENTITY_SECRET?.trim() ||
    ''
  if (pepper.length >= 32) return pepper
  // Dev-only fallback so local OTP works before secrets are set.
  if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
    return 'dev-only-support-auth-pepper-change-me!!'
  }
  throw new Error(
    'SUPPORT_AUTH_PEPPER or HELPDESK_IDENTITY_SECRET (≥32 chars) is required for support authentication.',
  )
}

export function identityTokenSecret(): string | undefined {
  const secret = process.env.HELPDESK_IDENTITY_SECRET?.trim()
  return secret && secret.length >= 32 ? secret : undefined
}

export function otpTtlMs(): number {
  const minutes = Number(process.env.SUPPORT_OTP_TTL_MINUTES ?? '5')
  return Math.max(1, Number.isFinite(minutes) ? minutes : 5) * 60_000
}

export function sessionTtlMs(): number {
  const days = Number(process.env.SUPPORT_SESSION_TTL_DAYS ?? '30')
  return Math.max(1, Number.isFinite(days) ? days : 30) * 24 * 60 * 60_000
}

export function otpResendCooldownMs(): number {
  const seconds = Number(process.env.SUPPORT_OTP_RESEND_SECONDS ?? '60')
  return Math.max(15, Number.isFinite(seconds) ? seconds : 60) * 1000
}

export function otpMaxAttempts(): number {
  const n = Number(process.env.SUPPORT_OTP_MAX_ATTEMPTS ?? '5')
  return Math.max(3, Number.isFinite(n) ? n : 5)
}

export function otpMaxRequestsPerHour(): number {
  const n = Number(process.env.SUPPORT_OTP_MAX_REQUESTS_PER_HOUR ?? '5')
  return Math.max(1, Number.isFinite(n) ? n : 5)
}

export function hashWithPepper(value: string, pepper = authPepper()): string {
  return createHash('sha256').update(`${pepper}:${value}`).digest('hex')
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

export function stableCustomerId(email: string): string {
  const digest = createHash('sha256').update(`wow-support:${normalizeEmail(email)}`).digest('hex')
  return `cust_${digest.slice(0, 32)}`
}

export function generateOtpCode(): string {
  // 000000–999999 uniform
  const n = randomBytes(4).readUInt32BE(0) % 1_000_000
  return String(n).padStart(6, '0')
}

export function generateSessionToken(): string {
  return randomBytes(32).toString('base64url')
}

export function supportPublicUrl(): string {
  const raw =
    process.env.SUPPORT_PUBLIC_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    'https://wow.onl/support'
  try {
    const url = new URL(raw)
    if (/localhost|127\.0\.0\.1/i.test(url.hostname) && process.env.VERCEL === '1') {
      return 'https://support.wow.onl'
    }
    if (url.pathname === '/' || !url.pathname) return `${url.origin}/support`
    return raw.replace(/\/$/, '')
  } catch {
    return 'https://support.wow.onl'
  }
}

export const SUBJECT_MAX = 200
export const MESSAGE_MAX = 8_000
export const NAME_MAX = 120
