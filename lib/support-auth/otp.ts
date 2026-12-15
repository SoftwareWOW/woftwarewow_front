import type pg from 'pg'

import {
  generateOtpCode,
  hashWithPepper,
  normalizeEmail,
  otpMaxAttempts,
  otpMaxRequestsPerHour,
  otpResendCooldownMs,
  otpTtlMs,
  stableCustomerId,
} from '@/lib/support-auth/config'
import { SCHEMA, cleanupExpiredAuthRows, withSupportAuthDb } from '@/lib/support-auth/db'
import { createSession } from '@/lib/support-auth/session'
import { sendSupportOtpEmail } from '@/lib/brevo/send-support-email'

export type RequestOtpResult =
  | { ok: true }
  | { ok: false; error: string; retryAfterSeconds?: number }

export type VerifyOtpResult =
  | { ok: true; customerId: string; email: string; name: string | null; sessionToken: string }
  | { ok: false; error: string }

function rateKey(kind: string, value: string) {
  return `${kind}:${value}`
}

async function checkAndBumpRate(
  client: pg.PoolClient,
  key: string,
  max: number,
): Promise<{ allowed: boolean; retryAfterSeconds?: number }> {
  const windowMs = 60 * 60 * 1000
  const existing = await client.query<{ count: number; window_starts_at: Date }>(
    `SELECT count, window_starts_at FROM ${SCHEMA}.otp_rate_limits WHERE key = $1`,
    [key],
  )

  const now = Date.now()
  if (existing.rowCount && existing.rows[0]) {
    const row = existing.rows[0]
    const started = new Date(row.window_starts_at).getTime()
    if (now - started < windowMs) {
      if (row.count >= max) {
        return {
          allowed: false,
          retryAfterSeconds: Math.ceil((windowMs - (now - started)) / 1000),
        }
      }
      await client.query(`UPDATE ${SCHEMA}.otp_rate_limits SET count = count + 1 WHERE key = $1`, [
        key,
      ])
      return { allowed: true }
    }
  }

  await client.query(
    `INSERT INTO ${SCHEMA}.otp_rate_limits (key, count, window_starts_at)
     VALUES ($1, 1, NOW())
     ON CONFLICT (key) DO UPDATE SET count = 1, window_starts_at = NOW()`,
    [key],
  )
  return { allowed: true }
}

export async function requestSupportOtp(input: {
  email: string
  name?: string
  clientIp?: string | null
}): Promise<RequestOtpResult> {
  const email = normalizeEmail(input.email)
  const name = input.name?.trim().slice(0, 120) || null

  return withSupportAuthDb(async (client) => {
    await cleanupExpiredAuthRows(client)

    const emailRate = await checkAndBumpRate(
      client,
      rateKey('email', email),
      otpMaxRequestsPerHour(),
    )
    if (!emailRate.allowed) {
      // Anti-enumeration: same generic success shape after cooldown message
      return {
        ok: false,
        error: 'Too many verification requests. Please try again later.',
        retryAfterSeconds: emailRate.retryAfterSeconds,
      }
    }

    if (input.clientIp) {
      const ipRate = await checkAndBumpRate(
        client,
        rateKey('ip', input.clientIp),
        otpMaxRequestsPerHour() * 3,
      )
      if (!ipRate.allowed) {
        return {
          ok: false,
          error: 'Too many verification requests. Please try again later.',
          retryAfterSeconds: ipRate.retryAfterSeconds,
        }
      }
    }

    const latest = await client.query<{ created_at: Date }>(
      `SELECT created_at FROM ${SCHEMA}.otp_challenges
       WHERE email = $1 AND consumed_at IS NULL
       ORDER BY created_at DESC LIMIT 1`,
      [email],
    )
    if (latest.rowCount && latest.rows[0]) {
      const age = Date.now() - new Date(latest.rows[0].created_at).getTime()
      if (age < otpResendCooldownMs()) {
        return {
          ok: false,
          error: 'Please wait before requesting another code.',
          retryAfterSeconds: Math.ceil((otpResendCooldownMs() - age) / 1000),
        }
      }
    }

    const code = generateOtpCode()
    const codeHash = hashWithPepper(code)
    const expiresAt = new Date(Date.now() + otpTtlMs())

    await client.query(
      `INSERT INTO ${SCHEMA}.otp_challenges (email, code_hash, name, expires_at)
       VALUES ($1, $2, $3, $4)`,
      [email, codeHash, name, expiresAt.toISOString()],
    )

    const sent = await sendSupportOtpEmail({ email, code, name })
    if (!sent.ok) {
      return { ok: false, error: sent.error }
    }

    return { ok: true }
  })
}

export async function verifySupportOtp(input: {
  email: string
  code: string
}): Promise<VerifyOtpResult> {
  const email = normalizeEmail(input.email)
  const code = input.code.trim()

  if (!/^\d{6}$/.test(code)) {
    return { ok: false, error: 'Enter the 6-digit verification code.' }
  }

  return withSupportAuthDb(async (client) => {
    await cleanupExpiredAuthRows(client)

    const challenge = await client.query<{
      id: string
      code_hash: string
      name: string | null
      attempts: number
      expires_at: Date
    }>(
      `SELECT id, code_hash, name, attempts, expires_at FROM ${SCHEMA}.otp_challenges
       WHERE email = $1 AND consumed_at IS NULL
       ORDER BY created_at DESC LIMIT 1 FOR UPDATE`,
      [email],
    )

    if (!challenge.rowCount || !challenge.rows[0]) {
      return { ok: false, error: 'Invalid or expired verification code.' }
    }

    const row = challenge.rows[0]
    if (new Date(row.expires_at).getTime() < Date.now()) {
      return { ok: false, error: 'Invalid or expired verification code.' }
    }

    if (row.attempts >= otpMaxAttempts()) {
      return { ok: false, error: 'Too many attempts. Request a new code.' }
    }

    const expected = hashWithPepper(code)
    if (expected !== row.code_hash) {
      await client.query(`UPDATE ${SCHEMA}.otp_challenges SET attempts = attempts + 1 WHERE id = $1`, [
        row.id,
      ])
      return { ok: false, error: 'Invalid or expired verification code.' }
    }

    await client.query(
      `UPDATE ${SCHEMA}.otp_challenges SET consumed_at = NOW(), attempts = attempts + 1 WHERE id = $1`,
      [row.id],
    )

    const customerId = stableCustomerId(email)
    await client.query(
      `INSERT INTO ${SCHEMA}.customers (id, email, name, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (email) DO UPDATE SET
         name = COALESCE(EXCLUDED.name, ${SCHEMA}.customers.name),
         updated_at = NOW()`,
      [customerId, email, row.name],
    )

    const session = await createSession(client, { customerId, email, name: row.name })

    return {
      ok: true,
      customerId,
      email,
      name: row.name,
      sessionToken: session.token,
    }
  })
}
