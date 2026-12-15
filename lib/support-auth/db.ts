import type pg from 'pg'

import { getHelpdeskPool } from '@/lib/helpdesk-pool'

const SCHEMA = 'wow_support_auth'

let migrated = false

export async function withSupportAuthDb<T>(fn: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const pool = getHelpdeskPool()
  const client = await pool.connect()
  try {
    await ensureSchema(client)
    return await fn(client)
  } finally {
    client.release()
  }
}

async function ensureSchema(client: pg.PoolClient): Promise<void> {
  if (migrated) return

  await client.query(`CREATE SCHEMA IF NOT EXISTS ${SCHEMA}`)

  await client.query(`
    CREATE TABLE IF NOT EXISTS ${SCHEMA}.customers (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)

  await client.query(`
    CREATE TABLE IF NOT EXISTS ${SCHEMA}.otp_challenges (
      id BIGSERIAL PRIMARY KEY,
      email TEXT NOT NULL,
      code_hash TEXT NOT NULL,
      name TEXT,
      attempts INT NOT NULL DEFAULT 0,
      expires_at TIMESTAMPTZ NOT NULL,
      consumed_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await client.query(
    `CREATE INDEX IF NOT EXISTS otp_challenges_email_idx ON ${SCHEMA}.otp_challenges (email, created_at DESC)`,
  )

  await client.query(`
    CREATE TABLE IF NOT EXISTS ${SCHEMA}.sessions (
      id TEXT PRIMARY KEY,
      customer_id TEXT NOT NULL REFERENCES ${SCHEMA}.customers(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await client.query(
    `CREATE INDEX IF NOT EXISTS sessions_customer_idx ON ${SCHEMA}.sessions (customer_id)`,
  )
  await client.query(
    `CREATE INDEX IF NOT EXISTS sessions_expires_idx ON ${SCHEMA}.sessions (expires_at)`,
  )

  await client.query(`
    CREATE TABLE IF NOT EXISTS ${SCHEMA}.otp_rate_limits (
      key TEXT PRIMARY KEY,
      count INT NOT NULL DEFAULT 0,
      window_starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)

  migrated = true
}

export async function cleanupExpiredAuthRows(client: pg.PoolClient): Promise<void> {
  await client.query(`DELETE FROM ${SCHEMA}.otp_challenges WHERE expires_at < NOW() - INTERVAL '1 day'`)
  await client.query(`DELETE FROM ${SCHEMA}.sessions WHERE expires_at < NOW()`)
}

export { SCHEMA }
