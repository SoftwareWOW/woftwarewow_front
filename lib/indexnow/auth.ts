import { createHash, timingSafeEqual } from 'node:crypto'

const digest = (value: string) => createHash('sha256').update(value).digest()

/** Fails closed: an unset or short secret lets nobody in. */
export function hasSecret(request: Request, name: 'INDEXNOW_WEBHOOK_SECRET' | 'CRON_SECRET'): boolean {
  const secret = process.env[name]?.trim() ?? ''
  const presented = /^Bearer\s+(\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
  return secret.length >= 32 && !!presented && timingSafeEqual(digest(presented), digest(secret))
}

export const unauthorized = () => Response.json({ error: 'Unauthorized' }, { status: 401 })
