import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { helpCenterHref } from '@/lib/help-support-urls'

/** Set by proxy.ts from the address, for the layout: a layout does not receive the page's path. */
export const HELP_LOCALE_HEADER = 'x-help-locale'

/** Every language except the default one. English addresses have no prefix. */
export const translationLocales: Locale[] = locales.filter((locale) => locale !== defaultLocale)

export function isHelpLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

/** Split `/fr-CA/some/article` into its language and the rest. */
export function splitHelpLocale(slug: string[] | undefined): {
  locale: Locale
  prefixed: boolean
  slug: string[] | undefined
} {
  const [first, ...rest] = slug ?? []
  if (!isHelpLocale(first)) return { locale: defaultLocale, prefixed: false, slug }
  return { locale: first, prefixed: true, slug: rest.length ? rest : undefined }
}

/** `/faq/x` in English, `/fr-CA/faq/x` in French. */
export function helpLocalePath(locale: Locale, subpath = ''): string {
  const rest = subpath && !subpath.startsWith('/') ? `/${subpath}` : subpath
  return locale === defaultLocale ? rest : `/${locale}${rest}`
}

export function helpLocaleHref(locale: Locale, subpath = ''): string {
  return helpCenterHref(helpLocalePath(locale, subpath))
}

/** The language's own name: English, Français. */
export function nativeLanguageName(locale: Locale): string {
  const language = locale.split('-')[0]!
  const name = new Intl.DisplayNames([locale], { type: 'language' }).of(language) ?? locale
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1)
}

export function stripAccents(value: string): string {
  return value
    .replace(/œ/g, 'oe')
    .replace(/Œ/g, 'OE')
    .replace(/æ/g, 'ae')
    .replace(/Æ/g, 'AE')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}

/** A readable address from a title in any Latin-script language: « Démarrage rapide » gives demarrage-rapide. */
export function slugifyLocalized(value: string): string {
  return stripAccents(value)
    .toLowerCase()
    .replace(/['’"]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Fill `{name}` places in a translated text. */
export function fillCopy(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => String(values[key] ?? whole))
}
