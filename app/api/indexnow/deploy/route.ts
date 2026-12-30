import { hasSecret, unauthorized } from '@/lib/indexnow/auth'
import { indexNowEnabled, notifyIndexNow } from '@/lib/indexnow/notify'
import { publicUrls } from '@/lib/indexnow/public-urls'
import { knownLiveUrls } from '@/lib/indexnow/store'

export const runtime = 'nodejs'
export const maxDuration = 60

const PAGES_PER_CALL = 40

/**
 * Called by .github/workflows/indexnow.yml after a production deployment, a part at a time. Compares every public
 * page with what is on record and sends only the ones whose content changed. The first run just records them.
 */
export async function POST(request: Request) {
  if (!hasSecret(request, 'INDEXNOW_WEBHOOK_SECRET')) return unauthorized()
  if (!indexNowEnabled()) return Response.json({ ok: true, disabled: true, next: null })

  const body = (await request.json().catch(() => null)) as { from?: unknown } | null
  const from = Number.isSafeInteger(body?.from) && Number(body?.from) >= 0 ? Number(body?.from) : 0
  try {
    const [listed, known] = await Promise.all([publicUrls('all'), knownLiveUrls()])
    const urls = [...new Set([...listed, ...known])].sort()
    const result = await notifyIndexNow({ check: urls.slice(from, from + PAGES_PER_CALL) })
    const next = from + PAGES_PER_CALL < urls.length ? from + PAGES_PER_CALL : null
    return Response.json({ ok: true, total: urls.length, next, ...result })
  } catch (error) {
    console.error('[indexnow] Deployment check failed:', error)
    return Response.json({ error: 'Deployment check failed' }, { status: 500 })
  }
}
