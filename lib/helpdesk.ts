import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import {
  buildHelpdesk,
  migrate,
  postgresAdapter,
  sqliteAdapter,
  type SqliteDatabaseInput,
} from 'better-helpdesk'

import { sendHelpdeskBrevoEmail } from '@/lib/brevo/send-support-email'
import { identify } from '@/lib/helpdesk-identify'
import { isProductionRuntime } from '@/lib/is-production'
import {
  assertHelpdeskPostgresInProduction,
  getHelpdeskPool,
  helpdeskDatabaseUrl,
  isPostgresUrl,
} from '@/lib/helpdesk-pool'
import { identityTokenSecret } from '@/lib/support-auth/config'
import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'
import { createHelpdeskStorageAdapter } from '@/lib/helpdesk-storage-adapter'
import { HELPDESK_ATTACHMENT_MAX_BYTES } from '@/lib/helpdesk-attachment-limits'

type HelpdeskDbAdapter = ReturnType<typeof postgresAdapter> | ReturnType<typeof sqliteAdapter>
type HelpdeskInstance = ReturnType<typeof buildHelpdesk>

type SqliteModule = {
  DatabaseSync: new (path: string) => SqliteDatabaseInput
}

const cache = globalThis as typeof globalThis & {
  helpdeskSqlite?: SqliteDatabaseInput
  __helpdeskReady?: Promise<HelpdeskInstance>
}

function openSqlite(absolutePath: string): SqliteDatabaseInput {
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
  assertHelpdeskPostgresInProduction()
  const url = helpdeskDatabaseUrl()

  if (url && isPostgresUrl(url)) {
    return postgresAdapter({ pool: getHelpdeskPool() })
  }

  if (isProductionRuntime()) {
    throw new Error('HELPDESK_DATABASE_URL postgres:// URL is required in production.')
  }

  const fileUrl = url || `file:${join(process.cwd(), 'data', 'helpdesk.db')}`
  const filePath = fileUrl.startsWith('file:') ? fileUrl.slice('file:'.length) : fileUrl
  const absolute =
    filePath.startsWith('/') || /^[A-Za-z]:[\\/]/.test(filePath)
      ? filePath
      : join(/* turbopackIgnore: true */ process.cwd(), 'data', filePath.replace(/^data[\\/]/, ''))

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

  const origins = new Set<string>([
    'http://localhost:3000',
    'https://wow.onl',
    'https://www.wow.onl',
    'https://support.wow.onl',
  ])
  for (const value of [
    process.env.NEXT_PUBLIC_SUPPORT_PUBLIC_URL,
    process.env.SUPPORT_PUBLIC_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
  ]) {
    const trimmed = value?.trim()
    if (!trimmed) continue
    try {
      origins.add(new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`).origin)
    } catch {
      // ignore invalid URL
    }
  }
  return [...origins]
}

async function start(): Promise<HelpdeskInstance> {
  const db = createDbAdapter()
  await migrate(db)

  const tokenSecret = identityTokenSecret()
  const attachmentsOn = helpdeskAttachmentsEnabled()

  return buildHelpdesk({
    db,
    referencePrefix: process.env.HELPDESK_REFERENCE_PREFIX?.trim() || 'WOW',
    teamName: { en: 'WOW Superagency Support', fr: 'Assistance WOW Superagency' },
    adminUrl: process.env.HELPDESK_ADMIN_URL?.trim() || 'http://localhost:3000/helpdesk/',
    basePath: '/api/helpdesk',
    inboxes: {
      support: {
        public: true,
        uploads: attachmentsOn,
        receipt: true,
        allowedOrigins: allowedOrigins(),
        title: { en: 'Support', fr: 'Assistance' },
        // Customer portal uses a custom UI; keep the inbox minimal (no qualify/priorities).
      },
    },
    identify,
    identityTokenSecret: tokenSecret,
    storage: attachmentsOn ? createHelpdeskStorageAdapter() : undefined,
    maxAttachmentBytes: attachmentsOn ? HELPDESK_ATTACHMENT_MAX_BYTES : 1,
    email: {
      send: sendHelpdeskBrevoEmail,
    },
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
