import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import pg from 'pg'

import { helpKbUsesPostgres } from '@/lib/help-kb/store'
import { isPostgresUrl, toNeonDirectUrl } from '@/lib/helpdesk-pool'
import type { HelpUploadKind, HelpUploadMime } from '@/lib/strapi/upload-limits'

export type HelpKbAttachment = {
  id: number
  articlePath: string | null
  strapiFileId: number
  documentId: string | null
  url: string
  name: string
  mime: HelpUploadMime | string
  kind: HelpUploadKind
  size: number
  width: number | null
  height: number | null
  hash: string | null
  ext: string | null
  createdAt: string
}

type AttachmentRow = {
  id: number | string
  article_path: string | null
  strapi_file_id: number
  document_id: string | null
  url: string
  name: string
  mime: string
  kind: HelpUploadKind
  size: number
  width: number | null
  height: number | null
  hash: string | null
  ext: string | null
  created_at: Date | string
}

const cache = globalThis as typeof globalThis & {
  helpKbAttachmentPool?: pg.Pool
  helpKbAttachmentReady?: Promise<void>
  helpKbAttachmentLocal?: HelpKbAttachment[]
}

function helpwellDatabaseUrl(): string {
  return process.env.HELPWELL_DATABASE_URL?.trim() || ''
}

function getPool(): pg.Pool {
  const raw = helpwellDatabaseUrl()
  if (!isPostgresUrl(raw)) {
    throw new Error('HELPWELL_DATABASE_URL must be a postgres:// URL for Help Center attachments.')
  }
  const url = toNeonDirectUrl(raw)
  if (!cache.helpKbAttachmentPool) {
    cache.helpKbAttachmentPool = new pg.Pool({
      connectionString: url,
      max: 4,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 30_000,
      ssl:
        url.includes('sslmode=require') || url.includes('neon.tech')
          ? { rejectUnauthorized: false }
          : undefined,
    })
    cache.helpKbAttachmentPool.on('error', () => {})
  }
  return cache.helpKbAttachmentPool
}

function localPath(): string {
  return join(process.cwd(), 'helpwell', 'data', 'help-kb-attachments.json')
}

function mapRow(row: AttachmentRow): HelpKbAttachment {
  const created =
    row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at)
  return {
    id: Number(row.id),
    articlePath: row.article_path,
    strapiFileId: row.strapi_file_id,
    documentId: row.document_id,
    url: row.url,
    name: row.name,
    mime: row.mime,
    kind: row.kind,
    size: row.size,
    width: row.width,
    height: row.height,
    hash: row.hash,
    ext: row.ext,
    createdAt: created,
  }
}

async function readLocal(): Promise<HelpKbAttachment[]> {
  if (cache.helpKbAttachmentLocal) return cache.helpKbAttachmentLocal
  try {
    const raw = await readFile(localPath(), 'utf8')
    const parsed = JSON.parse(raw) as HelpKbAttachment[]
    cache.helpKbAttachmentLocal = Array.isArray(parsed) ? parsed : []
  } catch {
    cache.helpKbAttachmentLocal = []
  }
  return cache.helpKbAttachmentLocal
}

async function writeLocal(rows: HelpKbAttachment[]): Promise<void> {
  cache.helpKbAttachmentLocal = rows
  const file = localPath()
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, `${JSON.stringify(rows, null, 2)}\n`, 'utf8')
}

async function ensureSchema(): Promise<void> {
  const pool = getPool()
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_attachments (
      id BIGSERIAL PRIMARY KEY,
      article_path TEXT,
      strapi_file_id INTEGER NOT NULL,
      document_id TEXT,
      url TEXT NOT NULL,
      name TEXT NOT NULL,
      mime TEXT NOT NULL,
      kind TEXT NOT NULL CHECK (kind IN ('image', 'document')),
      size INTEGER NOT NULL,
      width INTEGER,
      height INTEGER,
      hash TEXT,
      ext TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(
    `CREATE INDEX IF NOT EXISTS helpwell_host_kb_attachments_path_idx
     ON helpwell_host_kb_attachments (article_path, created_at DESC)`,
  )
  await pool.query(
    `CREATE UNIQUE INDEX IF NOT EXISTS helpwell_host_kb_attachments_strapi_idx
     ON helpwell_host_kb_attachments (strapi_file_id)`,
  )
}

export async function readyHelpKbAttachments(): Promise<void> {
  if (!helpKbUsesPostgres()) {
    await readLocal()
    return
  }
  cache.helpKbAttachmentReady ??= ensureSchema().catch((error: unknown) => {
    cache.helpKbAttachmentReady = undefined
    throw error
  })
  await cache.helpKbAttachmentReady
}

export async function recordHelpKbAttachment(input: {
  articlePath?: string | null
  strapiFileId: number
  documentId?: string | null
  url: string
  name: string
  mime: string
  kind: HelpUploadKind
  size: number
  width?: number | null
  height?: number | null
  hash?: string | null
  ext?: string | null
}): Promise<HelpKbAttachment> {
  await readyHelpKbAttachments()
  const articlePath = input.articlePath?.trim() || null

  if (!helpKbUsesPostgres()) {
    const rows = await readLocal()
    const existing = rows.find((row) => row.strapiFileId === input.strapiFileId)
    if (existing) {
      if (articlePath && !existing.articlePath) existing.articlePath = articlePath
      await writeLocal(rows)
      return existing
    }
    const next: HelpKbAttachment = {
      id: (rows.at(-1)?.id ?? 0) + 1,
      articlePath,
      strapiFileId: input.strapiFileId,
      documentId: input.documentId ?? null,
      url: input.url,
      name: input.name,
      mime: input.mime,
      kind: input.kind,
      size: input.size,
      width: input.width ?? null,
      height: input.height ?? null,
      hash: input.hash ?? null,
      ext: input.ext ?? null,
      createdAt: new Date().toISOString(),
    }
    rows.push(next)
    await writeLocal(rows)
    return next
  }

  const result = await getPool().query<AttachmentRow>(
    `INSERT INTO helpwell_host_kb_attachments
      (article_path, strapi_file_id, document_id, url, name, mime, kind, size, width, height, hash, ext)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     ON CONFLICT (strapi_file_id) DO UPDATE SET
       article_path = COALESCE(helpwell_host_kb_attachments.article_path, EXCLUDED.article_path)
     RETURNING *`,
    [
      articlePath,
      input.strapiFileId,
      input.documentId ?? null,
      input.url,
      input.name,
      input.mime,
      input.kind,
      input.size,
      input.width ?? null,
      input.height ?? null,
      input.hash ?? null,
      input.ext ?? null,
    ],
  )
  return mapRow(result.rows[0]!)
}

export async function listHelpKbAttachments(articlePath?: string | null): Promise<HelpKbAttachment[]> {
  await readyHelpKbAttachments()
  const path = articlePath?.trim() || ''

  if (!helpKbUsesPostgres()) {
    const rows = await readLocal()
    return rows
      .filter((row) => (path ? row.articlePath === path : true))
      .slice()
      .reverse()
  }

  const result = path
    ? await getPool().query<AttachmentRow>(
        `SELECT * FROM helpwell_host_kb_attachments
         WHERE article_path = $1
         ORDER BY created_at DESC`,
        [path],
      )
    : await getPool().query<AttachmentRow>(
        `SELECT * FROM helpwell_host_kb_attachments ORDER BY created_at DESC LIMIT 100`,
      )
  return result.rows.map(mapRow)
}

/** Uploaded images whose address appears in a text. */
export async function findHelpKbImagesIn(text: string): Promise<HelpKbAttachment[]> {
  await readyHelpKbAttachments()
  if (!helpKbUsesPostgres()) {
    return (await readLocal()).filter((row) => row.kind === 'image' && text.includes(row.url))
  }
  const result = await getPool().query<AttachmentRow>(
    `SELECT * FROM helpwell_host_kb_attachments WHERE kind = 'image' AND position(url in $1) > 0`,
    [text],
  )
  return result.rows.map(mapRow)
}

/** Drop the records of files that were deleted from the media server. */
export async function forgetHelpKbAttachments(strapiFileIds: number[]): Promise<void> {
  await readyHelpKbAttachments()
  if (!helpKbUsesPostgres()) {
    await writeLocal((await readLocal()).filter((row) => !strapiFileIds.includes(row.strapiFileId)))
    return
  }
  await getPool().query(`DELETE FROM helpwell_host_kb_attachments WHERE strapi_file_id = ANY($1::int[])`, [
    strapiFileIds,
  ])
}

export function helpKbAttachmentMarkdown(file: {
  kind: HelpUploadKind
  name: string
  url: string
}): string {
  const alt = file.name.replace(/\.[A-Za-z0-9]{1,8}$/, '').replace(/[[\]]+/g, ' ').trim() || 'file'
  if (file.kind === 'image') return `![${alt}](${file.url})`
  return `[${alt}](${file.url})`
}
