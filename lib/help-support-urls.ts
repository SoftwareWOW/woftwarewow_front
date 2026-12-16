/**
 * Central Help Center + Customer Support public URLs.
 *
 * Production defaults: https://help.wow.onl / https://support.wow.onl
 * Local defaults: /help /support (same-origin paths on localhost:3000)
 *
 * Env (server + client): prefer NEXT_PUBLIC_* so client components see the same values.
 * Server-only HELPWELL_PUBLIC_URL / SUPPORT_PUBLIC_URL are also read.
 */

const PROD_HELP = 'https://help.wow.onl'
const PROD_SUPPORT = 'https://support.wow.onl'
const LOCAL_HELP = '/help'
const LOCAL_SUPPORT = '/support'

function preferProductionDefaults(): boolean {
  return process.env.NODE_ENV === 'production' || process.env.VERCEL === '1'
}

function isLocalhostHost(hostname: string): boolean {
  return /^(localhost|127\.0\.0\.1)$/i.test(hostname)
}

function isLocalhostUrl(value: string): boolean {
  if (value.startsWith('/')) return false
  try {
    return isLocalhostHost(new URL(value).hostname)
  } catch {
    return /localhost|127\.0\.0\.1/i.test(value)
  }
}

function stripTrailingSlash(value: string): string {
  if (value === '/') return value
  return value.replace(/\/+$/, '')
}

function firstEnv(keys: string[]): string | undefined {
  for (const key of keys) {
    const value = process.env[key]?.trim()
    if (value) return value
  }
  return undefined
}

/**
 * Resolve a configured public URL, dropping localhost values in production builds
 * so mis-copied .env.example values never ship.
 */
function resolveConfiguredUrl(
  keys: string[],
  productionDefault: string,
  localDefault: string,
  options?: { treatHelpHostnameAsRoot?: boolean; treatSupportHostnameAsRoot?: boolean },
): string {
  const raw = firstEnv(keys)
  if (!raw || (preferProductionDefaults() && isLocalhostUrl(raw))) {
    return preferProductionDefaults() ? productionDefault : localDefault
  }

  if (raw.startsWith('/')) {
    return stripTrailingSlash(raw) || localDefault
  }

  try {
    const url = new URL(raw)
    if (preferProductionDefaults() && isLocalhostHost(url.hostname)) {
      return productionDefault
    }

    const host = url.hostname.toLowerCase()
    if (options?.treatHelpHostnameAsRoot && (host.startsWith('help.') || host === 'help.localhost')) {
      return url.origin
    }
    if (
      options?.treatSupportHostnameAsRoot &&
      (host.startsWith('support.') || host === 'support.localhost')
    ) {
      return url.origin
    }

    // Path-mounted public URL (e.g. http://localhost:3000/help).
    const path = stripTrailingSlash(url.pathname || '')
    return path && path !== '/' ? `${url.origin}${path}` : url.origin
  } catch {
    return preferProductionDefaults() ? productionDefault : localDefault
  }
}

/** Public root of the Help Center (no trailing slash). */
export function helpCenterPublicUrl(): string {
  return resolveConfiguredUrl(
    ['NEXT_PUBLIC_HELPWELL_PUBLIC_URL', 'HELPWELL_PUBLIC_URL'],
    PROD_HELP,
    LOCAL_HELP,
    { treatHelpHostnameAsRoot: true },
  )
}

/** Public root of the Customer Support portal (no trailing slash). */
export function supportPublicUrl(): string {
  return resolveConfiguredUrl(
    ['NEXT_PUBLIC_SUPPORT_PUBLIC_URL', 'SUPPORT_PUBLIC_URL'],
    PROD_SUPPORT,
    LOCAL_SUPPORT,
    { treatSupportHostnameAsRoot: true },
  )
}

/**
 * Normalize a help subpath: '', '/', 'changelog', '/changelog', '/help/foo' → '/foo' or ''.
 */
function normalizeHelpSubpath(subpath?: string): string {
  if (!subpath) return ''
  let path = subpath.trim()
  if (!path || path === '/') return ''
  if (!path.startsWith('/')) path = `/${path}`
  if (path === '/help' || path.startsWith('/help/')) {
    path = path.slice('/help'.length) || ''
  }
  if (path === '/') return ''
  return path
}

/**
 * Absolute or same-origin Help Center href.
 * Examples (prod): helpCenterHref() → https://help.wow.onl
 *                  helpCenterHref('/changelog') → https://help.wow.onl/changelog
 * Examples (local): helpCenterHref() → /help
 *                   helpCenterHref('/changelog') → /help/changelog
 */
export function helpCenterHref(subpath?: string): string {
  const root = helpCenterPublicUrl()
  const rest = normalizeHelpSubpath(subpath)
  if (!rest) return root
  return `${root}${rest}`
}

/**
 * Absolute or same-origin Support portal href.
 * Optional subpath is rare; most callers want the portal root.
 */
export function supportPortalHref(subpath?: string): string {
  const root = supportPublicUrl()
  if (!subpath) return root
  let path = subpath.trim()
  if (!path || path === '/') return root
  if (!path.startsWith('/')) path = `/${path}`
  if (path === '/support' || path.startsWith('/support/')) {
    path = path.slice('/support'.length) || ''
  }
  if (!path || path === '/') return root
  return `${root}${path}`
}

/** Main marketing site origin (never localhost in production). */
export function siteHomeUrl(): string {
  const raw = firstEnv(['NEXT_PUBLIC_SITE_URL', 'HELPWELL_APP_ORIGIN'])
  if (!raw || (preferProductionDefaults() && isLocalhostUrl(raw))) {
    return preferProductionDefaults() ? 'https://wow.onl' : 'http://localhost:3000'
  }
  try {
    const url = new URL(raw.startsWith('http') ? raw : `https://${raw}`)
    if (preferProductionDefaults() && isLocalhostHost(url.hostname)) return 'https://wow.onl'
    return url.origin
  } catch {
    return preferProductionDefaults() ? 'https://wow.onl' : 'http://localhost:3000'
  }
}

/** True when the Help public URL is a dedicated host (no /help path prefix in the browser). */
export function helpCenterUsesSubdomain(): boolean {
  const root = helpCenterPublicUrl()
  if (root.startsWith('/')) return false
  try {
    const url = new URL(root)
    return url.pathname === '/' || url.pathname === ''
  } catch {
    return false
  }
}

/** True when Support public URL is a dedicated host. */
export function supportUsesSubdomain(): boolean {
  const root = supportPublicUrl()
  if (root.startsWith('/')) return false
  try {
    const url = new URL(root)
    return url.pathname === '/' || url.pathname === ''
  } catch {
    return false
  }
}

/**
 * Map an internal app path (/help/foo) to the customer-facing href.
 * Leaves unrelated paths unchanged.
 */
export function toPublicHelpSupportHref(href: string): string {
  if (href === '/help' || href.startsWith('/help/')) return helpCenterHref(href)
  if (href === '/support' || href.startsWith('/support/')) return supportPortalHref(href)
  return href
}
