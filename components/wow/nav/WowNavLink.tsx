'use client'

import Link from '@/components/shared/SiteLink'
import { usePathname } from '@/i18n/navigation'
import { resolveSoftwareWowPublicHref } from '@/data/softwareWowMegaNavRoutes'
import { resolveWowMarketingPublicHref } from '@/data/wowMarketingMegaNavRoutes'
import { normalizeAppHref } from '@/i18n/division-paths'
import type { Locale } from '@/i18n/config'
import { helpLocaleHref } from '@/lib/help-kb/locale'
import { supportPortalHref } from '@/lib/help-support-urls'
import { useLocale } from 'next-intl'
import type { ComponentProps, MouseEvent } from 'react'

type WowNavLinkProps = ComponentProps<typeof Link>

/** Help/Support live outside next-intl locale prefixes (/help, /support, or subdomains). */
function isHelpSupportPublicHref(href: string): boolean {
  if (/^https?:\/\//i.test(href)) {
    try {
      const host = new URL(href).hostname.toLowerCase()
      return host.startsWith('help.') || host.startsWith('support.')
    } catch {
      return false
    }
  }
  return (
    href === '/help' ||
    href.startsWith('/help/') ||
    href === '/support' ||
    href.startsWith('/support/')
  )
}

function resolveHelpSupportHref(href: string, locale: Locale): string {
  if (href === '/help' || href.startsWith('/help/')) return helpLocaleHref(locale, href.slice('/help'.length))
  if (href === '/support' || href.startsWith('/support/')) return supportPortalHref(href)
  return href
}

export function WowNavLink({ href, onClick, ...rest }: WowNavLinkProps) {
  const pathname = usePathname()
  const locale = useLocale() as Locale

  if (typeof href !== 'string') {
    return <Link href={href} onClick={onClick} {...rest} />
  }

  // Plain <a> so next-intl does not prefix /en-US onto /help or /support.
  if (isHelpSupportPublicHref(href)) {
    return (
      <a
        href={resolveHelpSupportHref(href, locale)}
        onClick={onClick as ComponentProps<'a'>['onClick']}
        className={rest.className}
        onMouseEnter={rest.onMouseEnter as ComponentProps<'a'>['onMouseEnter']}
        onMouseLeave={rest.onMouseLeave as ComponentProps<'a'>['onMouseLeave']}
      >
        {rest.children}
      </a>
    )
  }

  const normalized = resolveWowMarketingPublicHref(
    resolveSoftwareWowPublicHref(normalizeAppHref(href)),
  )
  const hashIndex = normalized.indexOf('#')
  const path = hashIndex >= 0 ? normalized.slice(0, hashIndex) : normalized
  const fragment = hashIndex >= 0 ? normalized.slice(hashIndex + 1) : ''

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || !fragment) return

    const isSamePath = path === pathname || path === ''
    if (!isSamePath) return

    event.preventDefault()
    const url = `${window.location.pathname}${window.location.search}#${fragment}`
    window.history.replaceState(null, '', url)
    document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <Link href={normalized} onClick={handleClick} {...rest} />
}
