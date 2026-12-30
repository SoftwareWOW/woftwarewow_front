import { revalidatePath, revalidateTag } from 'next/cache'
import { after } from 'next/server'
import { hasSecret, unauthorized } from '@/lib/indexnow/auth'
import { indexNowEnabled, notifyIndexNow } from '@/lib/indexnow/notify'
import { publicUrls } from '@/lib/indexnow/public-urls'
import { changeFromStrapi, parseStrapiEvent } from '@/lib/indexnow/strapi-event'

export const runtime = 'nodejs'
export const maxDuration = 60

const MAX_BODY = 2_000_000
const MAX_SIBLINGS = 60

/** Strapi → Settings → Webhooks. Refreshes the changed pages at once, then tells IndexNow in the background. */
export async function POST(request: Request) {
  if (!hasSecret(request, 'INDEXNOW_WEBHOOK_SECRET')) return unauthorized()
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return Response.json({ error: 'Too large' }, { status: 413 })

  const body = await request.json().catch(() => null)
  // The "Trigger" button in Strapi sends this to test the connection.
  if ((body as { event?: string } | null)?.event === 'trigger-test') return Response.json({ ok: true, test: true })
  const event = parseStrapiEvent(body)
  if (!event) return Response.json({ error: 'Not a Strapi event' }, { status: 400 })

  const change = changeFromStrapi(event)
  if (!change) return Response.json({ ok: true, ignored: true })

  // Read before the refresh, so a removed or renamed page is still in it. Strapi waits 10 seconds for this answer.
  const wasPublic = indexNowEnabled() && change.changed.length ? await publicUrls() : []
  for (const tag of change.tags) revalidateTag(tag, { expire: 0 })
  revalidatePath('/sitemap.xml')

  after(() => {
    const siblings = change.siblings ? wasPublic.filter((url) => url.includes(change.siblings!)).slice(0, MAX_SIBLINGS) : []
    return notifyIndexNow({ changed: change.changed, check: change.check, maybeGone: siblings, wasPublic })
  })
  return Response.json({ ok: true, refreshed: change.tags, pages: change.changed })
}
