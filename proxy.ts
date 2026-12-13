import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { routing } from './i18n/routing'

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

function publicBase(envName: string, fallback: string): string {
  const configured = process.env[envName]?.trim() || fallback
  return configured.replace(/\/$/, '')
}

export default function proxy(request: NextRequest) {
  const host = hostname(request)
  const { pathname } = request.nextUrl

  // Help / Support systems sit outside next-intl locale prefixes.
  if (isHelpSupportPath(pathname) && !HELP_HOSTS.has(host) && !SUPPORT_HOSTS.has(host)) {
    return NextResponse.next()
  }

  if (HELP_HOSTS.has(host)) {
    if (pathname.startsWith('/api/helpwell') || pathname.startsWith('/help')) {
      return NextResponse.next()
    }
    // Cross-link from Help articles to Support should leave the help host.
    if (pathname === '/support' || pathname.startsWith('/support/')) {
      const base = publicBase('SUPPORT_PUBLIC_URL', 'http://localhost:3000/support')
      const rest = pathname.replace(/^\/support/, '') || ''
      return NextResponse.redirect(`${base}${rest}`)
    }
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/help' : `/help${pathname}`
    return NextResponse.rewrite(url)
  }

  if (SUPPORT_HOSTS.has(host)) {
    if (
      pathname.startsWith('/api/helpdesk') ||
      pathname.startsWith('/api/helpdesk-agent') ||
      pathname.startsWith('/helpdesk') ||
      pathname.startsWith('/support')
    ) {
      return NextResponse.next()
    }
    if (pathname === '/help' || pathname.startsWith('/help/')) {
      const base = publicBase('HELPWELL_PUBLIC_URL', 'http://localhost:3000/help')
      const rest = pathname.replace(/^\/help/, '') || ''
      return NextResponse.redirect(`${base}${rest}`)
    }
    const url = request.nextUrl.clone()
    url.pathname = pathname === '/' ? '/support' : `/support${pathname}`
    return NextResponse.rewrite(url)
  }

  return intlMiddleware(request)
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}
