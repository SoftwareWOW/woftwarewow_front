import { cookies, headers } from 'next/headers'
import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { HELP_LOCALE_HEADER, isHelpLocale } from '@/lib/help-kb/locale'

/** The Help Center's language comes from its address. */
export async function resolveHelpLocale(): Promise<Locale> {
  const fromAddress = (await headers()).get(HELP_LOCALE_HEADER)
  return isHelpLocale(fromAddress) ? fromAddress : resolveHelpSupportLocale()
}

export async function resolveHelpSupportLocale(): Promise<Locale> {
  const store = await cookies()
  const raw = store.get('NEXT_LOCALE')?.value
  if (raw && (locales as readonly string[]).includes(raw)) {
    return raw as Locale
  }
  return defaultLocale
}
