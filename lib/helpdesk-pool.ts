import { Pool as NeonPool } from '@neondatabase/serverless'
import pg from 'pg'

import { isProductionRuntime } from '@/lib/is-production'

const cache = globalThis as typeof globalThis & {
  helpdeskPool?: pg.Pool
}

/**
 * A new connection to a distant database takes seconds, so a running server keeps them between clicks.
 * Under Neon's five minutes to sleep. Serverless instances let go sooner.
 */
const IDLE_TIMEOUT_MS = process.env.VERCEL === '1' ? 10_000 : 240_000

/** Local networks that block Neon TCP 5432 can still reach the same database over WebSockets. */
function useNeonServerless(url: string): boolean {
  if (!url.includes('neon.tech')) return false
  if (process.env.HELPDESK_NEON_SERVERLESS === '1') return true
  if (process.env.HELPDESK_NEON_SERVERLESS === '0') return false
  return !isProductionRuntime()
}

export function helpdeskDatabaseUrl(): string {
  return process.env.HELPDESK_DATABASE_URL?.trim() || process.env.APP_DATABASE_URL?.trim() || ''
}

export function isPostgresUrl(url: string): boolean {
  return /^postgres(ql)?:\/\//i.test(url)
}

/** Neon + node-pg: `channel_binding=require` often causes connection timeouts. */
export function normalizePostgresUrl(raw: string): string {
  try {
    const url = new URL(raw)
    url.searchParams.delete('channel_binding')
    if (!url.searchParams.has('sslmode') && (raw.includes('neon.tech') || raw.includes('sslmode'))) {
      url.searchParams.set('sslmode', 'require')
    }
    return url.toString()
  } catch {
    return raw.replace(/([?&])channel_binding=require&?/i, '$1').replace(/[?&]$/, '')
  }
}

/**
 * Neon pooler (PgBouncer) often resets during DDL / advisory locks used by migrations.
 * Prefer the direct compute host for migrate + long sessions.
 * `ep-xxx-pooler.region.aws.neon.tech` → `ep-xxx.region.aws.neon.tech`
 */
export function toNeonDirectUrl(raw: string): string {
  const normalized = normalizePostgresUrl(raw)
  try {
    const url = new URL(normalized)
    if (url.hostname.includes('-pooler.') && url.hostname.includes('neon.tech')) {
      url.hostname = url.hostname.replace('-pooler.', '.')
    }
    return url.toString()
  } catch {
    return normalized.replace(/-pooler\./i, '.')
  }
}

/** Shared pool for Better Helpdesk + support auth tables (wow_support_auth). */
export function getHelpdeskPool(): pg.Pool {
  const rawUrl = helpdeskDatabaseUrl()
  if (!isPostgresUrl(rawUrl)) {
    throw new Error(
      'Support authentication requires HELPDESK_DATABASE_URL to be a postgres:// connection string.',
    )
  }
  const url = normalizePostgresUrl(rawUrl)

  if (!cache.helpdeskPool) {
    cache.helpdeskPool = useNeonServerless(url)
      ? (new NeonPool({
          connectionString: url,
          max: 5,
          idleTimeoutMillis: IDLE_TIMEOUT_MS,
          connectionTimeoutMillis: 30_000,
        }) as unknown as pg.Pool)
      : new pg.Pool({
          connectionString: url,
          max: 5,
          idleTimeoutMillis: IDLE_TIMEOUT_MS,
          connectionTimeoutMillis: 30_000,
          ssl:
            url.includes('sslmode=require') || url.includes('neon.tech')
              ? { rejectUnauthorized: false }
              : undefined,
        })
    cache.helpdeskPool.on('connect', (client) =>
      client.on('error', (error) => console.error('[helpdesk] database connection lost', error)),
    )
    cache.helpdeskPool.on('error', () => {})
  }

  return cache.helpdeskPool
}

export function assertHelpdeskPostgresInProduction(): void {
  if (!isProductionRuntime()) return
  const url = helpdeskDatabaseUrl()
  if (!url || !isPostgresUrl(url)) {
    throw new Error(
      'HELPDESK_DATABASE_URL must be set to a Neon/Postgres URL in production. SQLite and temporary storage are not allowed.',
    )
  }
}
