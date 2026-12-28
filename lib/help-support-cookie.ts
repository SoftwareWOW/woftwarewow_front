import type { Locale } from '@/i18n/config'

export const LOCALE_COOKIE = 'NEXT_LOCALE'

/**
 * Cookies that remember the language. On help.wow.onl and support.wow.onl it is saved for the shared
 * domain, so both keep the same language; the older one-host cookie is cleared first or it could win.
 */
export function localeCookies(locale: Locale, hostname: string): string[] {
  const shared = /^(?:help|support)\.([^.]+\..+)$/i.exec(hostname)?.[1]
  const save = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`
  return shared ? [`${LOCALE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`, `${save}; Domain=${shared}`] : [save]
}
