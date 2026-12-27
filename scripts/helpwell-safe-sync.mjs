/**
 * Safe HelpWell sync for WOW Superagency.
 *
 * Merges repo `docs/` into Neon `helpwell_host_content` without overwriting
 * dashboard-authored paths, then indexes from that content source so
 * production dashboard articles stay in /help.
 *
 *   npm run helpwell:sync
 *   npm run helpwell:sync -- --force
 */

import { createRequire } from 'node:module'
import { readdir, readFile, stat } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import pg from 'pg'
import { createDb, migrate } from '@helpwell/core/db'
import { contentPath, createMemoryContentSource } from '@helpwell/core/content'
import { syncContent } from '@helpwell/core/search'

const require = createRequire(import.meta.url)
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const TABLE = 'helpwell_host_content'

try {
  const { loadEnvConfig } = require('@next/env')
  loadEnvConfig(root)
} catch {
  // optional outside Next
}

function normalizePostgresUrl(raw) {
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

async function walkFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const out = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
      out.push(...(await walkFiles(full)))
      continue
    }
    if (entry.isFile()) out.push(full)
  }
  return out
}

async function ensureTable(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      path TEXT PRIMARY KEY,
      data BYTEA NOT NULL,
      managed_by TEXT NOT NULL DEFAULT 'repo'
        CHECK (managed_by IN ('repo', 'dashboard')),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
}

async function mergeDocs(pool, docsRoot) {
  let considered = 0
  let written = 0
  let skippedDashboard = 0
  let files = []
  try {
    files = await walkFiles(docsRoot)
  } catch {
    return { considered, written, skippedDashboard }
  }

  for (const absolute of files) {
    const rel = relative(docsRoot, absolute).split(sep).join('/')
    const path = contentPath(rel)
    if (!path) continue
    considered += 1
    const info = await stat(absolute)
    if (!info.isFile()) continue
    const data = await readFile(absolute)

    const existing = await pool.query(`SELECT managed_by FROM ${TABLE} WHERE path = $1`, [path])
    if (existing.rows[0]?.managed_by === 'dashboard') {
      skippedDashboard += 1
      continue
    }

    await pool.query(
      `INSERT INTO ${TABLE} (path, data, managed_by, updated_at)
       VALUES ($1, $2, 'repo', NOW())
       ON CONFLICT (path) DO UPDATE SET
         data = EXCLUDED.data,
         managed_by = CASE
           WHEN ${TABLE}.managed_by = 'dashboard' THEN ${TABLE}.managed_by
           ELSE 'repo'
         END,
         updated_at = NOW()`,
      [path, data],
    )
    written += 1
  }

  return { considered, written, skippedDashboard }
}

async function loadContentSource(pool) {
  // Empty rows mark articles deleted in the dashboard (see lib/helpwell-content-source.ts).
  const result = await pool.query(`SELECT path, data FROM ${TABLE} WHERE octet_length(data) > 0`)
  const files = {}
  for (const row of result.rows) {
    files[row.path] = new Uint8Array(row.data)
  }
  return createMemoryContentSource(files)
}

async function main() {
  const rawUrl = process.env.HELPWELL_DATABASE_URL?.trim()
  if (!rawUrl || !/^postgres(ql)?:\/\//i.test(rawUrl)) {
    console.log('[helpwell-safe-sync] No HELPWELL_DATABASE_URL — falling back to helpwell sync.')
    const result = spawnSync('npx', ['helpwell', 'sync', ...process.argv.slice(2)], {
      cwd: root,
      stdio: 'inherit',
      shell: true,
    })
    process.exit(result.status ?? 1)
  }

  const url = normalizePostgresUrl(rawUrl)
  console.log('[helpwell-safe-sync] Opening HelpWell database…')
  const { db } = await createDb({ url })
  await migrate(db)

  const pool = new pg.Pool({
    connectionString: url,
    max: 4,
    ssl:
      url.includes('sslmode=require') || url.includes('neon.tech')
        ? { rejectUnauthorized: false }
        : undefined,
  })

  try {
    await ensureTable(pool)
    console.log('[helpwell-safe-sync] Merging docs/ into helpwell_host_content…')
    const merge = await mergeDocs(pool, join(root, 'docs'))
    console.log(
      `[helpwell-safe-sync] considered=${merge.considered} written=${merge.written} skippedDashboard=${merge.skippedDashboard}`,
    )

    const content = await loadContentSource(pool)
    console.log('[helpwell-safe-sync] Indexing from content source…')
    const result = await syncContent(db, content, {
      media: { apiPath: '/api/helpwell', screenshots: '_screenshots' },
      force: process.argv.includes('--force'),
    })

    if (result.skipped) {
      console.warn('[helpwell-safe-sync] Skipped indexing (empty source).')
    } else {
      console.log(
        `[helpwell-safe-sync] articles=${result.articles} indexed=${result.indexed} unchanged=${result.unchanged} removed=${result.removed} embedded=${result.embedded}`,
      )
      if (result.embeddingError) {
        console.warn('[helpwell-safe-sync] Embeddings failed:', result.embeddingError)
      }
    }
  } finally {
    await pool.end()
  }
}

main().catch((error) => {
  console.error('[helpwell-safe-sync] Failed:', error)
  process.exit(1)
})
