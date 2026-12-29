'use client'

import { normalizeDivisionHref } from '@/i18n/division-paths'
import { routing } from '@/i18n/routing'
import { Link as LocalizedLink } from '@/i18n/navigation'
import { MOVED_PATHS } from '@/lib/seo/moved-paths'
import { useLocale } from 'next-intl'
import NextLink from 'next/link'
import { createContext, type ComponentProps, useContext } from 'react'

/** Set on help.wow.onl and support.wow.onl, where marketing links have to leave for the main site. */
export const MainSiteContext = createContext<string | null>(null)

/** Paths that have no language prefix. */
const OUTSIDE_LOCALES = /^\/(?:api|admin|helpdesk|help|support|images|video|_next)(?:[/?#]|$)/
const HAS_LOCALE = new RegExp(`^/(?:${routing.locales.join('|')})(?:[/?#]|$)`)

/**
 * Drop-in replacement for next/link that keeps the visitor's language: `/about` becomes `/fr-CA/about` in the
 * HTML itself, instead of going through a redirect that can lose it.
 */
export default function SiteLink({ href: rawHref, ...props }: ComponentProps<typeof NextLink>) {
  const href = typeof rawHref === 'string' ? (MOVED_PATHS[rawHref] ?? normalizeDivisionHref(rawHref)) : rawHref
  const locale = useLocale()
  const mainSite = useContext(MainSiteContext)

  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//') || OUTSIDE_LOCALES.test(href)) {
    return <NextLink href={href} {...props} />
  }

  const hasLocale = HAS_LOCALE.test(href)
  if (mainSite) {
    const path = hasLocale ? href : `/${locale}${href === '/' ? '' : href}`
    return <NextLink href={`${mainSite}${path}`} {...props} />
  }
  if (hasLocale) return <NextLink href={href} {...props} />

  const { locale: _locale, ...rest } = props
  return <LocalizedLink href={href} {...rest} />
}
