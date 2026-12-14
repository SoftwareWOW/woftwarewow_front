import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import {
  buildHelpdesk,
  migrate,
  postgresAdapter,
  sqliteAdapter,
  type SqliteDatabaseInput,
} from 'better-helpdesk'
import pg from 'pg'

import { identify } from '@/lib/helpdesk-identify'

type HelpdeskDbAdapter = ReturnType<typeof postgresAdapter> | ReturnType<typeof sqliteAdapter>
type HelpdeskInstance = ReturnType<typeof buildHelpdesk>

type SqliteModule = {
  DatabaseSync: new (path: string) => SqliteDatabaseInput
}

const cache = globalThis as typeof globalThis & {
  helpdeskPool?: pg.Pool
  helpdeskSqlite?: SqliteDatabaseInput
  __helpdeskReady?: Promise<HelpdeskInstance>
}

function databaseUrl(): string {
  return (
    process.env.HELPDESK_DATABASE_URL?.trim() ||
    process.env.APP_DATABASE_URL?.trim() ||
    `file:${join(process.cwd(), 'data', 'helpdesk.db')}`
  )
}

function isPostgresUrl(url: string): boolean {
  return /^postgres(ql)?:\/\//i.test(url)
}

function openSqlite(absolutePath: string): SqliteDatabaseInput {
  // Avoid static/dynamic import of `node:sqlite` — Turbopack cannot externalize it.
  // Node 22.19+ exposes builtins through process.getBuiltinModule.
  const getBuiltin = (process as NodeJS.Process & {
    getBuiltinModule?: (id: string) => unknown
  }).getBuiltinModule

  if (typeof getBuiltin !== 'function') {
    throw new Error(
      'SQLite helpdesk needs Node.js 22.19+ (process.getBuiltinModule). Set HELPDESK_DATABASE_URL to a postgres:// URL instead.',
    )
  }

  const sqlite = (getBuiltin('node:sqlite') ?? getBuiltin('sqlite')) as SqliteModule | undefined
  if (!sqlite?.DatabaseSync) {
    throw new Error(
      'Node built-in sqlite is unavailable. Set HELPDESK_DATABASE_URL to a postgres:// URL for Better Helpdesk.',
    )
  }

  return new sqlite.DatabaseSync(absolutePath)
}

function createDbAdapter(): HelpdeskDbAdapter {
  const url = databaseUrl()

  if (isPostgresUrl(url)) {
    if (!cache.helpdeskPool) {
      cache.helpdeskPool = new pg.Pool({ connectionString: url })
      cache.helpdeskPool.on('connect', (client) =>
        client.on('error', (error) => console.error('[helpdesk] database connection lost', error)),
      )
      cache.helpdeskPool.on('error', () => {})
    }
    return postgresAdapter({ pool: cache.helpdeskPool })
  }

  // Local / default: SQLite file (isolated from Strapi; no Docker required).
  const filePath = url.startsWith('file:') ? url.slice('file:'.length) : url
  const absolute =
    filePath.startsWith('/') || /^[A-Za-z]:[\\/]/.test(filePath)
      ? filePath
      : // Keep tracing scoped to ./data (Turbopack otherwise includes the whole project).
        join(/* turbopackIgnore: true */ process.cwd(), 'data', filePath.replace(/^data[\\/]/, ''))

  mkdirSync(dirname(absolute), { recursive: true })

  if (!cache.helpdeskSqlite) {
    cache.helpdeskSqlite = openSqlite(absolute)
  }

  return sqliteAdapter({ database: cache.helpdeskSqlite })
}

function allowedOrigins(): string[] {
  const configured = process.env.HELPDESK_ALLOWED_ORIGINS?.split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  if (configured?.length) return configured

  const origins = new Set<string>(['http://localhost:3000', 'https://wow.onl', 'https://www.wow.onl'])
  for (const value of [process.env.SUPPORT_PUBLIC_URL, process.env.NEXT_PUBLIC_SITE_URL]) {
    const trimmed = value?.trim()
    if (!trimmed) continue
    try {
      origins.add(new URL(trimmed).origin)
    } catch {
      // ignore invalid URL
    }
  }
  return [...origins]
}

async function start(): Promise<HelpdeskInstance> {
  const db = createDbAdapter()
  await migrate(db)

  return buildHelpdesk({
    db,
    referencePrefix: process.env.HELPDESK_REFERENCE_PREFIX?.trim() || 'WOW',
    adminUrl: process.env.HELPDESK_ADMIN_URL?.trim() || 'http://localhost:3000/helpdesk/',
    basePath: '/api/helpdesk',
    inboxes: {
      support: {
        public: true,
        allowedOrigins: allowedOrigins(),
      },
    },
    identify,
  })
}

/** Better Helpdesk, migrated on first use so `next build` needs no database. */
export function getHelpdesk(): Promise<HelpdeskInstance> {
  cache.__helpdeskReady ??= start().catch((error: unknown) => {
    cache.__helpdeskReady = undefined
    throw error
  })
  return cache.__helpdeskReady
}
