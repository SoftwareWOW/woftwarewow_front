const DEFAULT_SITE_URL = 'https://wow.onl'

/**
 * Public site origin used in canonicals, hreflang, sitemap and structured data (no trailing slash).
 * `www.wow.onl` only redirects to `wow.onl`, so it is never returned even when SITE_URL still says www.
 */
export function getSiteUrl(): string {
  const raw = process.env.SITE_URL?.trim()
  if (!raw) return DEFAULT_SITE_URL
  try {
    const url = new URL(raw)
    if (url.hostname === 'www.wow.onl') return DEFAULT_SITE_URL
    return url.origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

/** `/about` + `en-US` → `https://wow.onl/en-US/about`; `/` → `https://wow.onl/en-US`. */
export function localizedUrl(locale: string, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `${getSiteUrl()}/${locale}${clean}`
}
