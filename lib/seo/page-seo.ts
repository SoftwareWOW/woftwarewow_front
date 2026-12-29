import { defaultLocale, type Locale, locales } from '@/i18n/config'
import { languageAlternates } from '@/lib/seo/localized-alternates'
import { getPageCopy } from '@/lib/seo/page-copy'
import { isIndexablePath } from '@/lib/seo/page-policy'
import { localizedUrl } from '@/lib/seo/site-url'
import { staticPageLocales } from '@/lib/seo/translation-status'
import type { Metadata } from 'next'

export const SITE_NAME = 'WOW Superagency'

const DEFAULT_OG_IMAGE = {
  url: '/images/wow/og-default.jpg',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

export type PageParams = { locale: string; [key: string]: string }

export type PageProps<P extends PageParams = PageParams> = { params: Promise<P> }

export type PageSeoOptions<P extends PageParams> = {
  /** Languages a CMS entry really exists in. Static pages use `translation-status.ts`. */
  availableLocales?: (params: P) => Promise<readonly Locale[]>
  /** False for placeholder or empty pages. */
  index?: boolean | ((params: P) => Promise<boolean>)
  /** Public path when it differs from the template, e.g. a CMS entry reachable under two slugs. */
  resolvePath?: (params: P) => Promise<string>
  openGraphType?: 'website' | 'article'
}

export type PageSeo = {
  title: string
  description: string
  path: string
  locale: string
  url: string
  image: string
}

/** `/blog/[slug]` + `{ slug: 'a' }` → `/blog/a`. */
export function fillPath(template: string, params: PageParams): string {
  return template.replace(/\[(\w+)\]/g, (_, key: string) => encodeURIComponent(decodeURIComponent(params[key] ?? '')))
}

function plainTitle(title: Metadata['title']): string {
  if (typeof title === 'string') return title.trim()
  if (title && 'absolute' in title && title.absolute) return title.absolute.trim()
  if (title && 'default' in title) return title.default.trim()
  return ''
}

/** Keep search descriptions to whole words when a CMS summary is a full paragraph. */
export function clipDescription(value: string, max = 300): string {
  const text = value.replace(/\s+/g, ' ').trim()
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

/** The company name is the same in every language; some French CMS titles translate or capitalise it. */
function normalizeBrand(title: string): string {
  return title.replace(/(superagence\s+wow|wow\s+superagenc[ey])\s*$/i, SITE_NAME)
}

/** Test entries and leftover instructions in the CMS must not become a search result. */
export function isPlaceholderText(value: string | null | undefined): boolean {
  return /lorem ipsum|asdf|these alternatives can add|ces alternatives peuvent ajouter/i.test(value ?? '')
}

function firstImage(openGraph: Metadata['openGraph']) {
  const images = openGraph?.images
  return Array.isArray(images) ? images[0] : images
}

function ogLocale(locale: string): string {
  return locale.replace('-', '_')
}

/**
 * Completes a page's own title and description with everything search engines and social networks need:
 * self canonical, hreflang, Open Graph, Twitter card and robots. Next.js replaces nested metadata instead of
 * merging it, so these are always filled in completely here and never inherited from the layout.
 */
export async function buildPageMetadata<P extends PageParams>(
  template: string,
  params: P,
  own: Metadata,
  options: PageSeoOptions<P> = {},
): Promise<Metadata> {
  const { locale } = params
  const path = options.resolvePath ? await options.resolvePath(params) : fillPath(template, params)
  const available = options.availableLocales ? await options.availableLocales(params) : staticPageLocales(path)
  const translated = available.length > 1
  // A page shown in the wrong language names the version it really is as the original.
  const canonicalLocale = available.includes(locale as Locale) ? locale : (available[0] ?? defaultLocale)
  const url = localizedUrl(canonicalLocale, path)

  // A page without its own description has no CMS SEO entry, so its short title is only a placeholder.
  const ownDescription = isPlaceholderText(own.description) ? '' : own.description?.trim()
  const copy = ownDescription ? null : getPageCopy(path, locale)
  const baseTitle = copy?.title ?? normalizeBrand(plainTitle(own.title))
  const title = !baseTitle ? SITE_NAME : /wow/i.test(baseTitle) ? baseTitle : `${baseTitle} | ${SITE_NAME}`
  const description = clipDescription(ownDescription || copy?.description || '')
  const image = firstImage(own.openGraph) ?? DEFAULT_OG_IMAGE
  const allowed = typeof options.index === 'function' ? await options.index(params) : options.index !== false
  const indexable = allowed && isIndexablePath(path)

  return {
    ...own,
    title: { absolute: title },
    ...(description ? { description } : {}),
    alternates: {
      canonical: url,
      ...(translated && indexable ? { languages: languageAlternates(path) } : {}),
    },
    openGraph: {
      ...own.openGraph,
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: ogLocale(locale),
      alternateLocale: translated ? locales.filter((item) => item !== locale).map(ogLocale) : undefined,
      type: options.openGraphType ?? 'website',
      images: [image],
    } as Metadata['openGraph'],
    twitter: { card: 'summary_large_image', title, description, images: [image] as never },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  }
}

/** Wraps a page's `generateMetadata`. `template` is the public path without the locale. */
export function withPageSeo<P extends PageParams = PageParams>(
  template: string,
  own?: (props: PageProps<P>) => Metadata | Promise<Metadata>,
  options?: PageSeoOptions<P>,
) {
  return async function generateMetadata(props: PageProps<P>): Promise<Metadata> {
    const [params, metadata] = await Promise.all([props.params, own?.(props)])
    return buildPageMetadata(template, params, metadata ?? {}, options)
  }
}

/** Reads back what `withPageSeo` produced, so structured data always matches the visible metadata. */
export function readPageSeo(metadata: Metadata, params: PageParams): PageSeo {
  const url = String(metadata.alternates?.canonical ?? '')
  const image = firstImage(metadata.openGraph)
  const rawImage = typeof image === 'string' ? image : image instanceof URL ? image.href : String(image?.url ?? '')
  const base = new URL(url || localizedUrl(params.locale, '/'))
  return {
    title: plainTitle(metadata.title),
    description: metadata.description ?? '',
    path: base.pathname.replace(/^\/[^/]+/, '') || '/',
    locale: base.pathname.split('/')[1] || params.locale,
    url: base.href,
    image: rawImage ? new URL(rawImage, base).href : '',
  }
}
