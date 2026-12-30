/** Public by design: search engines read the same value from https://{host}/{key}.txt. */
export const INDEXNOW_KEY = '82f6163645e246cda3c97f9a9badd58e'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_URLS = 10_000
const TIMEOUT_MS = 10_000
/** Longer waits than this are left to the daily retry instead of keeping the function running. */
const MAX_WAIT_MS = 10_000

export type SubmitResult = {
  urls: string[]
  status: number
  ok: boolean
  /** Set when trying again later can help; undefined when the request itself is wrong. */
  retryAfterMs?: number
}

const MEANING: Record<number, string> = {
  200: 'received',
  202: 'received, key check pending',
  400: 'invalid format',
  403: 'key not valid: the key file could not be read or does not match',
  422: 'an address does not belong to the host, or the key does not match',
  429: 'too many requests',
}

function retryAfter(response: Response): number | undefined {
  const value = response.headers.get('retry-after')
  if (!value) return undefined
  const ms = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now()
  return Number.isFinite(ms) ? Math.max(ms, 0) : undefined
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function submitChunk(host: string, urls: string[]): Promise<SubmitResult> {
  for (let attempt = 1; ; attempt++) {
    let status = 0
    let wait: number | undefined
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host,
          key: INDEXNOW_KEY,
          keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
          urlList: urls,
        }),
        cache: 'no-store',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      status = response.status
      wait = retryAfter(response)
      await response.body?.cancel()
    } catch (error) {
      console.warn(`[indexnow] ${host}: no answer`, error instanceof Error ? error.message : error)
    }

    if (status === 200 || status === 202) {
      console.info(`[indexnow] ${host}: ${urls.length} address(es) ${MEANING[status]}`)
      return { urls, status, ok: true }
    }
    const temporary = status === 0 || status === 429 || status >= 500
    const next = wait ?? (status === 429 ? 60 * 60_000 : 1000 * 2 ** attempt)
    if (temporary && attempt < 3 && next <= MAX_WAIT_MS) {
      await sleep(next)
      continue
    }
    console.error(`[indexnow] ${host}: ${status || 'network error'} ${MEANING[status] ?? ''}`, urls.slice(0, 5))
    return { urls, status, ok: false, ...(temporary ? { retryAfterMs: Math.max(next, 10 * 60_000) } : {}) }
  }
}

/** Sends addresses to IndexNow, one request per host. Never throws. */
export async function submitToIndexNow(urls: string[]): Promise<SubmitResult[]> {
  const results: SubmitResult[] = []
  for (const host of new Set(urls.map((url) => new URL(url).host))) {
    const list = urls.filter((url) => new URL(url).host === host)
    for (let index = 0; index < list.length; index += MAX_URLS) {
      results.push(await submitChunk(host, list.slice(index, index + MAX_URLS)))
    }
  }
  return results
}
