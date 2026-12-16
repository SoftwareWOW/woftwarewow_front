'use client'

import { Link, usePathname } from '@/i18n/navigation'
import { resolveSoftwareWowPublicHref } from '@/data/softwareWowMegaNavRoutes'
import { resolveWowMarketingPublicHref } from '@/data/wowMarketingMegaNavRoutes'
import { normalizeAppHref } from '@/i18n/division-paths'
import { helpCenterHref, supportPortalHref } from '@/lib/help-support-urls'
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

function resolveHelpSupportHref(href: string): string {
  if (href === '/help' || href.startsWith('/help/')) return helpCenterHref(href)
  if (href === '/support' || href.startsWith('/support/')) return supportPortalHref(href)
  return href
}

export function WowNavLink({ href, onClick, ...rest }: WowNavLinkProps) {
  const pathname = usePathname()

  if (typeof href !== 'string') {
    return <Link href={href} onClick={onClick} {...rest} />
  }

  // Plain <a> so next-intl does not prefix /en-US onto /help or /support.
  if (isHelpSupportPublicHref(href)) {
    return (
      <a
        href={resolveHelpSupportHref(href)}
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
