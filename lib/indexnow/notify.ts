import { submitToIndexNow } from '@/lib/indexnow/client'
import { inspectPage, type PageState } from '@/lib/indexnow/inspect-page'
import { type Candidate, claim, clearDue, dueUrls, knownHashes, markFailed, markSent, recordBaseline } from '@/lib/indexnow/store'
import { submittableUrls } from '@/lib/indexnow/urls'

export type NotifyInput = {
  /** Pages an editor or an article save has just changed. */
  changed?: Iterable<string>
  /** Pages that may have changed. Sent only when their content differs from what is on record. */
  check?: Iterable<string>
  /** Pages that may have disappeared. Sent only when they have; a change on them is no news. */
  maybeGone?: Iterable<string>
  /** Addresses that were public before this event, so their removal is news. */
  wasPublic?: Iterable<string>
}

export type NotifyResult = { sent: string[]; failed: string[]; baseline: number; skipped: Record<string, string> }

/** Only the live production site may send anything: never localhost, previews or staging. */
export function indexNowEnabled(): boolean {
  return process.env.VERCEL_ENV === 'production' && process.env.INDEXNOW_DISABLED !== '1'
}

async function inspectAll(urls: string[]): Promise<Map<string, PageState>> {
  const states = new Map<string, PageState>()
  const queue = [...urls]
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let url = queue.shift(); url; url = queue.shift()) states.set(url, await inspectPage(url))
    }),
  )
  return states
}

/**
 * Tells search engines about pages whose public content really changed. It never throws: publishing and the site
 * work the same whether IndexNow answers or not.
 */
export async function notifyIndexNow({ changed = [], check = [], maybeGone = [], wasPublic = [] }: NotifyInput): Promise<NotifyResult> {
  const result: NotifyResult = { sent: [], failed: [], baseline: 0, skipped: {} }
  if (!indexNowEnabled()) return result

  try {
    const sure = new Set(submittableUrls(changed))
    const compared = new Set([...sure, ...submittableUrls(check)])
    const urls = [...new Set([...compared, ...submittableUrls(maybeGone)])]
    if (!urls.length) return result
    const before = new Set(submittableUrls(wasPublic))
    const [states, known] = await Promise.all([inspectAll(urls), knownHashes(urls)])

    const send: Candidate[] = []
    const baseline: Candidate[] = []
    const settled: string[] = []
    for (const [url, state] of states) {
      const old = known.get(url)
      if (state.kind === 'other' || state.kind === 'unknown') {
        result.skipped[url] = state.reason
        if (state.kind === 'other') settled.push(url)
      } else if (old === state.hash) {
        result.skipped[url] = 'not changed since it was last sent'
        settled.push(url)
      } else if (state.kind === 'live' && !compared.has(url)) {
        result.skipped[url] = 'still there'
      } else if (state.kind === 'gone' && !old && !before.has(url)) {
        result.skipped[url] = 'was never public'
      } else if (state.kind === 'live' && !old && !sure.has(url)) {
        baseline.push({ url, hash: state.hash })
      } else {
        send.push({ url, hash: state.hash })
      }
    }

    await Promise.all([recordBaseline(baseline), clearDue(settled)])
    result.baseline = baseline.length
    const claimed = await claim(send)
    const mine = new Map(claimed.map((item) => [item.url, item]))
    for (const { url } of send) if (!mine.has(url)) result.skipped[url] = 'sent a moment ago; kept for the next retry'

    for (const answer of await submitToIndexNow([...mine.keys()])) {
      if (answer.ok) {
        await markSent(answer.urls.map((url) => mine.get(url)!))
        result.sent.push(...answer.urls)
      } else {
        await markFailed(answer.urls, answer.retryAfterMs)
        result.failed.push(...answer.urls)
      }
    }
    console.info('[indexnow]', JSON.stringify({ ...result, skipped: Object.entries(result.skipped).slice(0, 20) }))
  } catch (error) {
    console.error('[indexnow] Not sent:', error)
  }
  return result
}

/** Pages that failed earlier, or changed again during the waiting time. */
export async function retryIndexNow(): Promise<NotifyResult> {
  if (!indexNowEnabled()) return notifyIndexNow({})
  const urls = await dueUrls().catch((error: unknown) => {
    console.error('[indexnow] Retry list could not be read:', error)
    return []
  })
  return notifyIndexNow({ changed: urls, wasPublic: urls })
}
