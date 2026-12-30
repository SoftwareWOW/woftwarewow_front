import { getHelpKbPool, helpKbUsesPostgres } from '@/lib/help-kb/store'

/**
 * What was last sent for each address. It lives in the existing HelpWell database, because Vercel runs many
 * short-lived servers and their memory is not shared. Without a database (local) it is kept in memory.
 */
type Row = { hash: string | null; sentAt: number | null; claimedAt: number | null; dueAt: number | null; tries: number }
export type Candidate = { url: string; hash: string }

/** IndexNow asks to wait 5 to 10 minutes before sending the same address again. */
export const COOLDOWN_MS = 10 * 60_000
/** A server that stopped halfway must not block an address for ever. */
const CLAIM_MS = 3 * 60_000
const MAX_TRIES = 5

const memory = new Map<string, Row>()
const empty = (): Row => ({ hash: null, sentAt: null, claimedAt: null, dueAt: null, tries: 0 })

let ready: Promise<unknown> | undefined
async function db() {
  const pool = getHelpKbPool()
  ready ??= pool
    .query(
      `CREATE TABLE IF NOT EXISTS helpwell_host_indexnow (
        url TEXT PRIMARY KEY,
        hash TEXT,
        sent_at TIMESTAMPTZ,
        claimed_at TIMESTAMPTZ,
        due_at TIMESTAMPTZ,
        tries INTEGER NOT NULL DEFAULT 0
      )`,
    )
    .catch((error: unknown) => {
      ready = undefined
      throw error
    })
  await ready
  return pool
}

/** The content last sent or recorded, by address. */
export async function knownHashes(urls: string[]): Promise<Map<string, string>> {
  if (!helpKbUsesPostgres()) {
    return new Map(urls.flatMap((url) => (memory.get(url)?.hash ? [[url, memory.get(url)!.hash!] as const] : [])))
  }
  const { rows } = await (await db()).query<{ url: string; hash: string }>(
    'SELECT url, hash FROM helpwell_host_indexnow WHERE url = ANY($1) AND hash IS NOT NULL',
    [urls],
  )
  return new Map(rows.map((row) => [row.url, row.hash]))
}

/** Every address that was live when last seen, so a page that disappears is noticed. */
export async function knownLiveUrls(): Promise<string[]> {
  if (!helpKbUsesPostgres()) return [...memory].filter(([, row]) => row.hash && row.hash !== 'gone').map(([url]) => url)
  const { rows } = await (await db()).query<{ url: string }>(
    "SELECT url FROM helpwell_host_indexnow WHERE hash IS NOT NULL AND hash <> 'gone' ORDER BY url",
  )
  return rows.map((row) => row.url)
}

/** Remembers today's content without sending it. Never overwrites what is already known. */
export async function recordBaseline(items: Candidate[]): Promise<void> {
  if (!items.length) return
  if (!helpKbUsesPostgres()) {
    for (const { url, hash } of items) if (!memory.get(url)?.hash) memory.set(url, { ...(memory.get(url) ?? empty()), hash })
    return
  }
  await (await db()).query(
    `INSERT INTO helpwell_host_indexnow (url, hash)
     SELECT * FROM unnest($1::text[], $2::text[])
     ON CONFLICT (url) DO UPDATE SET hash = excluded.hash WHERE helpwell_host_indexnow.hash IS NULL`,
    [items.map((item) => item.url), items.map((item) => item.hash)],
  )
}

/**
 * Reserves the addresses this server may send now. The database does it in one step, so two webhooks at the same
 * moment cannot both send a page. A page that changed again within the waiting time is kept for the next retry.
 */
export async function claim(items: Candidate[]): Promise<Candidate[]> {
  if (!items.length) return []
  if (!helpKbUsesPostgres()) {
    const now = Date.now()
    return items.filter(({ url, hash }) => {
      const row = memory.get(url) ?? empty()
      memory.set(url, row)
      if (row.hash === hash || (row.claimedAt && now - row.claimedAt < CLAIM_MS)) return false
      if (row.sentAt && now - row.sentAt < COOLDOWN_MS) {
        row.dueAt = row.sentAt + COOLDOWN_MS
        return false
      }
      row.claimedAt = now
      return true
    })
  }
  const pool = await db()
  const values = [items.map((item) => item.url), items.map((item) => item.hash)]
  const { rows } = await pool.query<{ url: string }>(
    `INSERT INTO helpwell_host_indexnow AS t (url, claimed_at)
     SELECT i.url, NOW() FROM unnest($1::text[], $2::text[]) AS i(url, hash)
       LEFT JOIN helpwell_host_indexnow k ON k.url = i.url
      WHERE k.hash IS DISTINCT FROM i.hash
     ON CONFLICT (url) DO UPDATE SET claimed_at = NOW()
      WHERE (t.claimed_at IS NULL OR t.claimed_at < NOW() - $3 * INTERVAL '1 millisecond')
        AND (t.sent_at IS NULL OR t.sent_at < NOW() - $4 * INTERVAL '1 millisecond')
     RETURNING url`,
    [...values, CLAIM_MS, COOLDOWN_MS],
  )
  await pool.query(
    `UPDATE helpwell_host_indexnow t SET due_at = t.sent_at + $3 * INTERVAL '1 millisecond'
       FROM unnest($1::text[], $2::text[]) AS i(url, hash)
      WHERE t.url = i.url AND t.hash IS DISTINCT FROM i.hash AND t.claimed_at IS NULL
        AND t.sent_at > NOW() - $3 * INTERVAL '1 millisecond'`,
    [...values, COOLDOWN_MS],
  )
  const mine = new Set(rows.map((row) => row.url))
  return items.filter((item) => mine.has(item.url))
}

export async function markSent(items: Candidate[]): Promise<void> {
  if (!helpKbUsesPostgres()) {
    for (const { url, hash } of items) memory.set(url, { ...empty(), hash, sentAt: Date.now() })
    return
  }
  await (await db()).query(
    `UPDATE helpwell_host_indexnow t
        SET hash = i.hash, sent_at = NOW(), claimed_at = NULL, due_at = NULL, tries = 0
       FROM unnest($1::text[], $2::text[]) AS i(url, hash) WHERE t.url = i.url`,
    [items.map((item) => item.url), items.map((item) => item.hash)],
  )
}

/** With `retryInMs` the daily retry picks the addresses up again, at most five times. */
export async function markFailed(urls: string[], retryInMs?: number): Promise<void> {
  if (!helpKbUsesPostgres()) {
    for (const url of urls) {
      const row = memory.get(url) ?? empty()
      const tries = row.tries + 1
      memory.set(url, { ...row, claimedAt: null, tries, dueAt: retryInMs && tries < MAX_TRIES ? Date.now() + retryInMs : null })
    }
    return
  }
  await (await db()).query(
    `UPDATE helpwell_host_indexnow SET claimed_at = NULL, tries = tries + 1,
        due_at = CASE WHEN $2::bigint IS NOT NULL AND tries + 1 < $3 THEN NOW() + $2 * INTERVAL '1 millisecond' END
      WHERE url = ANY($1)`,
    [urls, retryInMs ?? null, MAX_TRIES],
  )
}

export async function dueUrls(limit = 50): Promise<string[]> {
  if (!helpKbUsesPostgres()) {
    return [...memory].filter(([, row]) => row.dueAt && row.dueAt <= Date.now()).map(([url]) => url).slice(0, limit)
  }
  const { rows } = await (await db()).query<{ url: string }>(
    'SELECT url FROM helpwell_host_indexnow WHERE due_at <= NOW() ORDER BY due_at LIMIT $1',
    [limit],
  )
  return rows.map((row) => row.url)
}

/** The page is back to what was sent before, or cannot be sent: nothing left to retry. */
export async function clearDue(urls: string[]): Promise<void> {
  if (!urls.length) return
  if (!helpKbUsesPostgres()) {
    for (const url of urls) {
      const row = memory.get(url)
      if (row) row.dueAt = null
    }
    return
  }
  await (await db()).query('UPDATE helpwell_host_indexnow SET due_at = NULL WHERE url = ANY($1)', [urls])
}
