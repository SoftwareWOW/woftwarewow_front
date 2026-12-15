import { randomBytes } from 'node:crypto'
import type pg from 'pg'

import {
  generateSessionToken,
  hashWithPepper,
  sessionTtlMs,
  stableCustomerId,
} from '@/lib/support-auth/config'
import { SCHEMA, withSupportAuthDb } from '@/lib/support-auth/db'

export type SupportCustomer = {
  id: string
  email: string
  name: string | null
}

export async function createSession(
  client: pg.PoolClient,
  input: { customerId: string; email: string; name: string | null },
): Promise<{ token: string; expiresAt: Date }> {
  const token = generateSessionToken()
  const tokenHash = hashWithPepper(token)
  const id = randomBytes(16).toString('hex')
  const expiresAt = new Date(Date.now() + sessionTtlMs())

  await client.query(
    `INSERT INTO ${SCHEMA}.sessions (id, customer_id, token_hash, expires_at)
     VALUES ($1, $2, $3, $4)`,
    [id, input.customerId, tokenHash, expiresAt.toISOString()],
  )

  return { token, expiresAt }
}

export async function findCustomerBySessionToken(
  token: string | undefined | null,
): Promise<SupportCustomer | null> {
  if (!token) return null
  const tokenHash = hashWithPepper(token)

  return withSupportAuthDb(async (client) => {
    const result = await client.query<{
      customer_id: string
      email: string
      name: string | null
      session_id: string
    }>(
      `SELECT s.id AS session_id, c.id AS customer_id, c.email, c.name
       FROM ${SCHEMA}.sessions s
       JOIN ${SCHEMA}.customers c ON c.id = s.customer_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
      [tokenHash],
    )

    if (!result.rowCount || !result.rows[0]) return null

    const row = result.rows[0]
    await client.query(`UPDATE ${SCHEMA}.sessions SET last_seen_at = NOW() WHERE id = $1`, [
      row.session_id,
    ])

    return {
      id: row.customer_id || stableCustomerId(row.email),
      email: row.email,
      name: row.name,
    }
  })
}

export async function revokeSessionToken(token: string | undefined | null): Promise<void> {
  if (!token) return
  const tokenHash = hashWithPepper(token)
  await withSupportAuthDb(async (client) => {
    await client.query(`DELETE FROM ${SCHEMA}.sessions WHERE token_hash = $1`, [tokenHash])
  })
}
