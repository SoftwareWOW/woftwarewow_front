import { defaultLocale, type Locale } from '@/i18n/config'
import { helpLocaleHref, helpLocalePath } from '@/lib/help-kb/locale'
import { helpCenterHref, helpCenterPublicUrl, supportPortalHref } from '@/lib/help-support-urls'
import type { HelpKbQuery } from '@/lib/help-kb/types'

const PROD_HELP = 'https://help.wow.onl'

function preferProductionCanonical(): boolean {
  return process.env.NODE_ENV === 'production' || process.env.VERCEL === '1'
}

export function helpKbArticleHref(slug: string, locale: Locale = defaultLocale): string {
  return helpLocaleHref(locale, `/${slug}`)
}

export function helpKbSearchHref(query: Partial<HelpKbQuery> = {}, locale: Locale = defaultLocale): string {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  for (const brand of query.brands ?? []) params.append('division', brand)
  for (const category of query.categories ?? []) params.append('category', category)
  if (query.type) params.set('type', query.type)
  if (query.tag) params.set('tag', query.tag)
  if (query.sort && query.sort !== 'relevance') params.set('sort', query.sort)
  const search = params.toString()
  const root = helpLocaleHref(locale, '/search')
  return search ? `${root}?${search}` : root
}

export function helpKbCanonicalUrl(path?: string, locale: Locale = defaultLocale): string {
  const subpath = helpLocalePath(locale, path)
  if (preferProductionCanonical()) {
    const rest = subpath ? (subpath.startsWith('/') ? subpath : `/${subpath}`) : ''
    return `${PROD_HELP}${rest}`
  }
  const href = helpCenterHref(subpath)
  if (href.startsWith('http://') || href.startsWith('https://')) return href
  const root = helpCenterPublicUrl()
  if (root.startsWith('http://') || root.startsWith('https://')) {
    return `${root}${subpath ? (subpath.startsWith('/') ? subpath : `/${subpath}`) : ''}`
  }
  return `http://localhost:3000${href.startsWith('/') ? href : `/${href}`}`
}

export function helpKbSupportHref(): string {
  if (preferProductionCanonical()) return 'https://support.wow.onl'
  return supportPortalHref()
}
