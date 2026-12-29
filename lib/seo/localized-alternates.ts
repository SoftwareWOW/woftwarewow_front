import { defaultLocale, locales } from '@/i18n/config'
import { localizedUrl } from '@/lib/seo/site-url'

/** hreflang map for a page that exists in every language, plus `x-default` (English). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((item) => [item, localizedUrl(item, path)])),
    'x-default': localizedUrl(defaultLocale, path),
  }
}

/** Path after locale, e.g. `/software` or `/software/services/custom-software`. */
export function localizedAlternates(locale: string, localizedPath: string) {
  return {
    canonical: localizedUrl(locale, localizedPath),
    languages: languageAlternates(localizedPath),
  }
}
