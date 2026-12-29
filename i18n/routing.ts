import { defineRouting } from 'next-intl/routing'
import { defaultLocale, locales } from './config'

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  // hreflang comes from page metadata. The middleware version lists every address, translated or not.
  alternateLinks: false,
})
