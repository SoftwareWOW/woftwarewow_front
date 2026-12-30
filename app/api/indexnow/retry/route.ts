import { hasSecret, unauthorized } from '@/lib/indexnow/auth'
import { retryIndexNow } from '@/lib/indexnow/notify'

export const runtime = 'nodejs'
export const maxDuration = 60

/** Daily Vercel Cron (vercel.json): pages that could not be sent, or changed again too soon after being sent. */
export async function GET(request: Request) {
  if (!hasSecret(request, 'CRON_SECRET')) return unauthorized()
  return Response.json({ ok: true, ...(await retryIndexNow()) })
}
