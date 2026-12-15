import { cookies } from 'next/headers'
import { defaultLocale, locales, type Locale } from '@/i18n/config'

export async function resolveHelpSupportLocale(): Promise<Locale> {
  const store = await cookies()
  const raw = store.get('NEXT_LOCALE')?.value
  if (raw && (locales as readonly string[]).includes(raw)) {
    return raw as Locale
  }
  return defaultLocale
}
