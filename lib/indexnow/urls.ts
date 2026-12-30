import { locales } from '@/i18n/config'
import { isIndexablePath } from '@/lib/seo/page-policy'

export const MAIN_ORIGIN = 'https://wow.onl'
export const HELP_ORIGIN = 'https://help.wow.onl'

/** Private or internal on every host, whatever the page itself says. */
const PRIVATE = /^\/(api|admin|helpdesk|support|help|search|_next|_vercel)(\/|$)/i

/**
 * The address exactly as it may be sent, or null. Only finished public addresses of the two hosts pass: no localhost,
 * preview, www or support addresses, no query strings, and nothing from the private or noindex lists.
 */
export function submittableUrl(value: string): string | null {
  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    return null
  }
  if (url.origin !== MAIN_ORIGIN && url.origin !== HELP_ORIGIN) return null
  if (url.username || url.password || url.search || url.href.length > 2048) return null

  const path = url.pathname.replace(/\/+$/, '')
  if (/\.\w{2,5}$/.test(path)) return null
  const [, first = ''] = path.split('/')
  const localized = (locales as readonly string[]).includes(first)
  const rest = (localized ? path.slice(first.length + 1) : path) || '/'
  if (PRIVATE.test(rest)) return null
  if (url.origin === MAIN_ORIGIN && (!localized || !isIndexablePath(rest))) return null
  return `${url.origin}${path}`
}

export function submittableUrls(values: Iterable<string>): string[] {
  return [...new Set([...values].map(submittableUrl).filter((url): url is string => url !== null))]
}
