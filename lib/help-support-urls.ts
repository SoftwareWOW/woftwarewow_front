/**
 * Central Help Center + Customer Support public URLs.
 *
 * Production defaults: https://help.wow.onl / https://support.wow.onl
 * Local UI hrefs: /help /support (relative — avoids SSR/client hydration mismatches)
 *
 * Client components must only rely on NEXT_PUBLIC_* (inlined in the browser bundle).
 * Absolute helpers absolutize relative local paths for emails / server consumers.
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
 * Resolve a public root for UI hrefs.
 * Localhost absolute env values become path-only so server + client HTML match.
 * Prefer NEXT_PUBLIC_* first — those are the only keys available in the browser.
 */
function resolveUiRoot(
  publicKey: string,
  serverKey: string,
  productionDefault: string,
  localDefault: string,
  options?: { treatHelpHostnameAsRoot?: boolean; treatSupportHostnameAsRoot?: boolean },
): string {
  // Browser bundle only inlines NEXT_PUBLIC_*; using serverKey on SSR caused hydration diffs.
  const raw = firstEnv([publicKey, serverKey])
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

    // Local: always path-only for <a href> (SSR === client).
    if (isLocalhostHost(url.hostname)) {
      const path = stripTrailingSlash(url.pathname || '') || localDefault
      return path.startsWith('/') ? path : localDefault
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

    const path = stripTrailingSlash(url.pathname || '')
    return path && path !== '/' ? `${url.origin}${path}` : url.origin
  } catch {
    return preferProductionDefaults() ? productionDefault : localDefault
  }
}

function localOrigin(): string {
  const raw = firstEnv(['NEXT_PUBLIC_SITE_URL', 'HELPWELL_APP_ORIGIN'])
  if (raw && !preferProductionDefaults()) {
    try {
      const url = new URL(raw.startsWith('http') ? raw : `http://${raw}`)
      if (isLocalhostHost(url.hostname)) return url.origin
    } catch {
      // fall through
    }
  }
  return 'http://localhost:3000'
}

/** Absolutize a UI root for emails / server-only consumers. */
function asAbsolutePublicUrl(uiRoot: string, productionDefault: string): string {
  if (uiRoot.startsWith('http://') || uiRoot.startsWith('https://')) return uiRoot
  if (preferProductionDefaults()) return productionDefault
  const path = uiRoot.startsWith('/') ? uiRoot : `/${uiRoot}`
  return `${localOrigin()}${path}`
}

/** UI root of the Help Center (relative on localhost). */
export function helpCenterPublicUrl(): string {
  return resolveUiRoot('NEXT_PUBLIC_HELPWELL_PUBLIC_URL', 'HELPWELL_PUBLIC_URL', PROD_HELP, LOCAL_HELP, {
    treatHelpHostnameAsRoot: true,
  })
}

/** UI root of Customer Support (relative on localhost). */
export function supportPublicUrlUi(): string {
  return resolveUiRoot(
    'NEXT_PUBLIC_SUPPORT_PUBLIC_URL',
    'SUPPORT_PUBLIC_URL',
    PROD_SUPPORT,
    LOCAL_SUPPORT,
    { treatSupportHostnameAsRoot: true },
  )
}

/**
 * Absolute Support portal URL for emails and server consumers.
 * Locally: http://localhost:3000/support. Production: https://support.wow.onl.
 */
export function supportPublicUrl(): string {
  return asAbsolutePublicUrl(supportPublicUrlUi(), PROD_SUPPORT)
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
 * Help Center href for UI links (relative on localhost).
 * Examples (prod): https://help.wow.onl , https://help.wow.onl/changelog
 * Examples (local): /help , /help/changelog
 */
export function helpCenterHref(subpath?: string): string {
  const root = helpCenterPublicUrl()
  const rest = normalizeHelpSubpath(subpath)
  if (!rest) return root
  return `${root}${rest}`
}

/**
 * Support portal href for UI links (relative on localhost).
 */
export function supportPortalHref(subpath?: string): string {
  const root = supportPublicUrlUi()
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
    // www only redirects to the main address, so links skip that hop.
    return url.hostname === 'www.wow.onl' ? 'https://wow.onl' : url.origin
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
  const root = supportPublicUrlUi()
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
