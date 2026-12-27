import { readdir, readFile, stat } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import type { ContentEntry, ContentSource } from '@helpwell/core/content'
import { contentPath } from '@helpwell/core/content'
import pg from 'pg'

import { isPostgresUrl, toNeonDirectUrl } from '@/lib/helpdesk-pool'

const TABLE = 'helpwell_host_content'

/**
 * A removed path stays as an empty dashboard-managed row. Repo docs are merged again on every
 * start and skip dashboard rows, so without it a deleted article would come back.
 */
const NOT_REMOVED = 'octet_length(data) > 0'

type ManagedBy = 'repo' | 'dashboard'

type ContentRow = {
  path: string
  data: Buffer
  managed_by: ManagedBy
  updated_at: Date
}

/** The part of a database client this file needs: a Neon pool, or the embedded local database. */
export type ContentDatabase = {
  query<Row>(text: string, params?: unknown[]): Promise<{ rows: Row[] }>
}

const cache = globalThis as typeof globalThis & {
  helpwellLocalContentDb?: ContentDatabase
  helpwellContentPool?: pg.Pool
  helpwellContentReady?: Promise<void>
}

function helpwellDatabaseUrl(): string {
  return process.env.HELPWELL_DATABASE_URL?.trim() || ''
}

export function helpwellUsesPostgresContent(): boolean {
  return isPostgresUrl(helpwellDatabaseUrl())
}

/** Local development: keep articles in the embedded HelpWell database instead of Neon. */
export function useLocalContentDatabase(database: ContentDatabase): void {
  cache.helpwellLocalContentDb = database
  cache.helpwellContentReady = undefined
}

function getContentPool(): ContentDatabase {
  if (cache.helpwellLocalContentDb) return cache.helpwellLocalContentDb
  const raw = helpwellDatabaseUrl()
  if (!isPostgresUrl(raw)) {
    throw new Error('HELPWELL_DATABASE_URL must be a postgres:// URL for durable article storage.')
  }
  // Prefer Neon direct host — pooler resets are common with node-pg too.
  const url = toNeonDirectUrl(raw)
  if (!cache.helpwellContentPool) {
    cache.helpwellContentPool = new pg.Pool({
      connectionString: url,
      max: 4,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 30_000,
      ssl:
        url.includes('sslmode=require') || url.includes('neon.tech')
          ? { rejectUnauthorized: false }
          : undefined,
    })
    cache.helpwellContentPool.on('error', () => {})
  }
  return cache.helpwellContentPool
}

async function ensureContentTable(pool: ContentDatabase): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      path TEXT PRIMARY KEY,
      data BYTEA NOT NULL,
      managed_by TEXT NOT NULL DEFAULT 'repo'
        CHECK (managed_by IN ('repo', 'dashboard')),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(
    `CREATE INDEX IF NOT EXISTS helpwell_host_content_managed_idx ON ${TABLE} (managed_by)`,
  )
}

export async function readyHelpwellContentStore(): Promise<void> {
  if (!cache.helpwellLocalContentDb && !helpwellUsesPostgresContent()) return
  cache.helpwellContentReady ??= (async () => {
    const pool = getContentPool()
    await ensureContentTable(pool)
  })().catch((error: unknown) => {
    cache.helpwellContentReady = undefined
    throw error
  })
  await cache.helpwellContentReady
}

function toEntry(row: Pick<ContentRow, 'path' | 'data' | 'updated_at'>): ContentEntry {
  return {
    path: row.path,
    size: row.data.length,
    modifiedAt: row.updated_at instanceof Date ? row.updated_at : new Date(row.updated_at),
  }
}

async function upsertContent(
  path: string,
  data: Uint8Array | string,
  managedBy: ManagedBy,
  options?: { overwriteDashboard?: boolean },
): Promise<boolean> {
  const clean = contentPath(path)
  if (!clean) throw new Error(`Not a content path: ${path}`)
  const bytes = Buffer.from(typeof data === 'string' ? new TextEncoder().encode(data) : data)

  if (!options?.overwriteDashboard) {
    const existing = await getContentPool().query<{ managed_by: ManagedBy }>(
      `SELECT managed_by FROM ${TABLE} WHERE path = $1`,
      [clean],
    )
    if (existing.rows[0]?.managed_by === 'dashboard' && managedBy === 'repo') {
      return false
    }
  }

  await getContentPool().query(
    `INSERT INTO ${TABLE} (path, data, managed_by, updated_at)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (path) DO UPDATE SET
       data = EXCLUDED.data,
       managed_by = CASE
         WHEN ${TABLE}.managed_by = 'dashboard' AND EXCLUDED.managed_by = 'repo'
           THEN ${TABLE}.managed_by
         ELSE EXCLUDED.managed_by
       END,
       updated_at = NOW()`,
    [clean, bytes, managedBy],
  )
  return true
}

/**
 * Database ContentSource for HelpWell article + media files: Neon when live, embedded Postgres locally.
 * Durable across Vercel serverless invocations (no /var/task writes).
 */
export async function createPostgresContentSource(): Promise<ContentSource> {
  await readyHelpwellContentStore()
  const pool = getContentPool()

  const readBytes = async (path: string): Promise<Uint8Array | null> => {
    const clean = contentPath(path)
    if (!clean) return null
    const result = await pool.query<{ data: Buffer }>(
      `SELECT data FROM ${TABLE} WHERE path = $1 AND ${NOT_REMOVED}`,
      [clean],
    )
    const row = result.rows[0]
    return row ? new Uint8Array(row.data) : null
  }

  const source: ContentSource = {
    async list(prefix) {
      const want = prefix?.replace(/^\/+/, '') ?? ''
      const result = await pool.query<ContentRow>(
        want
          ? `SELECT path, data, managed_by, updated_at FROM ${TABLE} WHERE path LIKE $1 AND ${NOT_REMOVED} ORDER BY path`
          : `SELECT path, data, managed_by, updated_at FROM ${TABLE} WHERE ${NOT_REMOVED} ORDER BY path`,
        want ? [`${want}%`] : [],
      )
      return result.rows.map(toEntry)
    },
    read: readBytes,
    async readText(path) {
      const bytes = await readBytes(path)
      return bytes ? new TextDecoder().decode(bytes) : null
    },
    async write(path, data) {
      // Default writes from HelpWell (editor/media) are dashboard-managed.
      await upsertContent(path, data, 'dashboard')
    },
    async remove(path) {
      const clean = contentPath(path)
      if (!clean) return
      await pool.query(
        `UPDATE ${TABLE} SET data = ''::bytea, managed_by = 'dashboard', updated_at = NOW() WHERE path = $1`,
        [clean],
      )
    },
    async stat(path) {
      const clean = contentPath(path)
      if (!clean) return null
      const result = await pool.query<ContentRow>(
        `SELECT path, data, managed_by, updated_at FROM ${TABLE} WHERE path = $1 AND ${NOT_REMOVED}`,
        [clean],
      )
      const row = result.rows[0]
      return row ? toEntry(row) : null
    },
  }

  return source
}

/** Mark a path as authored in the dashboard (protects it from repo sync overwrites). */
export async function markContentDashboardManaged(path: string): Promise<void> {
  await readyHelpwellContentStore()
  const clean = contentPath(path)
  if (!clean) return
  await getContentPool().query(
    `UPDATE ${TABLE} SET managed_by = 'dashboard', updated_at = NOW() WHERE path = $1`,
    [clean],
  )
}

async function walkDocsFiles(root: string, dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const out: string[] = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
      out.push(...(await walkDocsFiles(root, full)))
      continue
    }
    if (!entry.isFile()) continue
    out.push(full)
  }
  return out
}

function toContentRelative(docsRoot: string, absoluteFile: string): string | null {
  const rel = relative(docsRoot, absoluteFile).split(sep).join('/')
  return contentPath(rel)
}

/**
 * Copy repo `docs/` into the content table without overwriting dashboard articles.
 */
export async function mergeRepoDocsIntoContent(
  docsRoot = join(process.cwd(), 'docs'),
): Promise<{ considered: number; written: number; skippedDashboard: number }> {
  await readyHelpwellContentStore()
  let considered = 0
  let written = 0
  let skippedDashboard = 0

  let files: string[] = []
  try {
    files = await walkDocsFiles(docsRoot, docsRoot)
  } catch {
    return { considered: 0, written: 0, skippedDashboard: 0 }
  }

  for (const absolute of files) {
    const path = toContentRelative(docsRoot, absolute)
    if (!path) continue
    considered += 1
    const info = await stat(absolute)
    if (!info.isFile()) continue
    const data = await readFile(absolute)
    const ok = await upsertContent(path, data, 'repo')
    if (ok) written += 1
    else skippedDashboard += 1
  }

  return { considered, written, skippedDashboard }
}

/** writeArticle hook: durable Postgres write marked as dashboard-managed. */
export async function writeArticleToPostgres(path: string, markdown: string): Promise<void> {
  await readyHelpwellContentStore()
  await upsertContent(path, markdown, 'dashboard', { overwriteDashboard: true })
  await markContentDashboardManaged(path)
}
