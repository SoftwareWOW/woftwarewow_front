import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale } from './i18n/config'
import { routing } from './i18n/routing'
import { HELP_LOCALE_HEADER, helpLocalePath, isHelpLocale, splitHelpLocale } from './lib/help-kb/locale'
import { localeCookies, LOCALE_COOKIE } from './lib/help-support-cookie'

const intlMiddleware = createMiddleware(routing)

const HELP_HOSTS = new Set(
  (process.env.HELP_HOSTNAMES ?? 'help.wow.onl,help.localhost')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean),
)

const SUPPORT_HOSTS = new Set(
  (process.env.SUPPORT_HOSTNAMES ?? 'support.wow.onl,support.localhost')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean),
)

function hostname(request: NextRequest): string {
  return request.headers.get('host')?.split(':')[0]?.toLowerCase() ?? ''
}

function isHelpSupportPath(pathname: string): boolean {
  return (
    pathname === '/help' ||
    pathname.startsWith('/help/') ||
    pathname === '/support' ||
    pathname.startsWith('/support/') ||
    pathname === '/helpdesk' ||
    pathname.startsWith('/helpdesk/') ||
    pathname === '/admin/helpwell' ||
    pathname.startsWith('/admin/helpwell/')
  )
}

function stripTrailingSlash(value: string): string {
  if (value === '/') return value
  return value.replace(/\/+$/, '')
}

/** Prefer NEXT_PUBLIC_* then server env; drop localhost in production. */
function configuredPublicUrl(
  keys: string[],
  productionFallback: string,
  localFallback: string,
): string {
  const isProd = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1'
  for (const key of keys) {
    const raw = process.env[key]?.trim()
    if (!raw) continue
    if (isProd && /localhost|127\.0\.0\.1/i.test(raw)) continue
    try {
      if (raw.startsWith('/')) return stripTrailingSlash(raw)
      const url = new URL(raw)
      if (isProd && /^(localhost|127\.0\.0\.1)$/i.test(url.hostname)) continue
      const host = url.hostname.toLowerCase()
      // Dedicated help/support hosts: browser URL has no /help or /support prefix.
      if (host.startsWith('help.') || host.startsWith('support.') || host.endsWith('.localhost')) {
        return url.origin
      }
      const path = stripTrailingSlash(url.pathname || '')
      return path && path !== '/' ? `${url.origin}${path}` : url.origin
    } catch {
      continue
    }
  }
  return isProd ? productionFallback : localFallback
}

function helpPublicRoot(): string {
  return configuredPublicUrl(
    ['NEXT_PUBLIC_HELPWELL_PUBLIC_URL', 'HELPWELL_PUBLIC_URL'],
    'https://help.wow.onl',
    'http://localhost:3000/help',
  )
}

function supportPublicRoot(): string {
  return configuredPublicUrl(
    ['NEXT_PUBLIC_SUPPORT_PUBLIC_URL', 'SUPPORT_PUBLIC_URL'],
    'https://support.wow.onl',
    'http://localhost:3000/support',
  )
}

function isAbsoluteHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value)
}

/** Redirect wow.onl/help → help.wow.onl when the public Help URL is a dedicated host. */
function shouldCanonicalRedirectToHelp(): boolean {
  const root = helpPublicRoot()
  if (!isAbsoluteHttpUrl(root)) return false
  try {
    const url = new URL(root)
    return HELP_HOSTS.has(url.hostname.toLowerCase())
  } catch {
    return false
  }
}

function shouldCanonicalRedirectToSupport(): boolean {
  const root = supportPublicRoot()
  if (!isAbsoluteHttpUrl(root)) return false
  try {
    const url = new URL(root)
    return SUPPORT_HOSTS.has(url.hostname.toLowerCase())
  } catch {
    return false
  }
}

function redirectPreservingQuery(request: NextRequest, targetBase: string, restPath: string) {
  const destination = new URL(targetBase)
  const path = restPath && restPath !== '/' ? restPath : ''
  destination.pathname = `${destination.pathname.replace(/\/+$/, '')}${path}` || '/'
  destination.search = request.nextUrl.search
  return NextResponse.redirect(destination, 308)
}

/**
 * Help Center languages: English has no prefix, others do (/fr-CA/...). `rest` is the path inside the
 * Help Center and `base` what comes before it on this host.
 */
function helpResponse(
  request: NextRequest,
  base: string,
  rest: string,
  respond: (init: { request: { headers: Headers } }) => NextResponse,
) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value
  const { locale, prefixed, slug } = splitHelpLocale(rest.split('/').filter(Boolean))
  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone()
    url.pathname = `${base}${path}` || '/'
    return NextResponse.redirect(url, 307)
  }
  const remember = (response: NextResponse) => {
    if (prefixed && saved !== locale) {
      for (const cookie of localeCookies(locale, hostname(request))) response.headers.append('set-cookie', cookie)
    }
    return response
  }

  if (prefixed && locale === defaultLocale) return remember(redirectTo(slug?.length ? `/${slug.join('/')}` : ''))
  // Keep the chosen language on addresses without a prefix. Search engines send no cookie, so they are never moved.
  if (!prefixed && isHelpLocale(saved) && saved !== defaultLocale && /^(GET|HEAD)$/.test(request.method)) {
    return redirectTo(helpLocalePath(saved, rest === '/' ? '' : rest))
  }

  const headers = new Headers(request.headers)
  headers.set(HELP_LOCALE_HEADER, locale)
  return remember(respond({ request: { headers } }))
}

const ROOT_FILES = new Set(['/robots.txt', '/sitemap.xml', '/llms.txt'])

export default function proxy(request: NextRequest) {
  const host = hostname(request)
  const { pathname } = request.nextUrl

  // Help / Support systems sit outside next-intl locale prefixes.
  if (isHelpSupportPath(pathname) && !HELP_HOSTS.has(host) && !SUPPORT_HOSTS.has(host)) {
    // Production: send main-site /help and /support to dedicated subdomains.
    // Keep /helpdesk and /admin/helpwell on the main host. Never touch /api/*.
    if (
      (pathname === '/help' || pathname.startsWith('/help/')) &&
      shouldCanonicalRedirectToHelp()
    ) {
      const rest = pathname === '/help' ? '' : pathname.slice('/help'.length)
      return redirectPreservingQuery(request, helpPublicRoot(), rest)
    }
    if (
      (pathname === '/support' || pathname.startsWith('/support/')) &&
      shouldCanonicalRedirectToSupport()
    ) {
      const rest = pathname === '/support' ? '' : pathname.slice('/support'.length)
      return redirectPreservingQuery(request, supportPublicRoot(), rest)
    }
    if (pathname === '/help' || pathname.startsWith('/help/')) {
      return helpResponse(request, '/help', pathname.slice('/help'.length), (init) => NextResponse.next(init))
    }
    return NextResponse.next()
  }

  if (HELP_HOSTS.has(host)) {
    // APIs stay as-is (matcher usually excludes /api, but keep this explicit).
    if (pathname.startsWith('/api/')) {
      return NextResponse.next()
    }

    // Cross-link to Support leaves the help host.
    if (pathname === '/support' || pathname.startsWith('/support/')) {
      const rest = pathname === '/support' ? '' : pathname.slice('/support'.length)
      return redirectPreservingQuery(request, supportPublicRoot(), rest)
    }

    // Strip /help prefix so help.wow.onl/help/foo → help.wow.onl/foo (clean URLs).
    if (pathname === '/help' || pathname.startsWith('/help/')) {
      const rest = pathname === '/help' ? '/' : pathname.slice('/help'.length) || '/'
      const url = request.nextUrl.clone()
      url.pathname = rest
      return NextResponse.redirect(url, 308)
    }

    // Admin / agent UIs stay on the main site.
    if (pathname.startsWith('/admin/') || pathname.startsWith('/helpdesk')) {
      const site =
        process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
        process.env.HELPWELL_APP_ORIGIN?.trim() ||
        'https://wow.onl'
      return redirectPreservingQuery(request, stripTrailingSlash(site), pathname)
    }

    const url = request.nextUrl.clone()
    if (ROOT_FILES.has(pathname)) {
      url.pathname = `/help${pathname}`
      return NextResponse.rewrite(url)
    }
    url.pathname = pathname === '/' ? '/help' : `/help${pathname}`
    return helpResponse(request, '', pathname, (init) => NextResponse.rewrite(url, init))
  }

  if (SUPPORT_HOSTS.has(host)) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.next()
    }

    if (pathname === '/help' || pathname.startsWith('/help/')) {
      const rest = pathname === '/help' ? '' : pathname.slice('/help'.length)
      return redirectPreservingQuery(request, helpPublicRoot(), rest)
    }

    // Strip /support prefix so support.wow.onl/support → support.wow.onl/
    if (pathname === '/support' || pathname.startsWith('/support/')) {
      const rest = pathname === '/support' ? '/' : pathname.slice('/support'.length) || '/'
      const url = request.nextUrl.clone()
      url.pathname = rest
      return NextResponse.redirect(url, 308)
    }

    if (pathname.startsWith('/admin/') || pathname.startsWith('/helpdesk')) {
      const site =
        process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
        process.env.HELPWELL_APP_ORIGIN?.trim() ||
        'https://wow.onl'
      return redirectPreservingQuery(request, stripTrailingSlash(site), pathname)
    }

    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/support' : `/support${pathname}`
    return NextResponse.rewrite(url)
  }

  // These live at the site root. The language middleware would send them to /en-US/… , which does not exist.
  if (ROOT_FILES.has(pathname)) return NextResponse.next()

  return intlMiddleware(request)
}

export const config = {
  // Exclude API + static assets so we never redirect /api/helpwell or /api/helpdesk.
  matcher: [
    '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
    '/sitemap.xml',
    '/robots.txt',
    '/llms.txt',
  ],
}
