import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { HelpArticlePage } from '@/components/wow/help/HelpArticlePage'
import { HelpCenterHome } from '@/components/wow/help/HelpCenterHome'
import { HelpSearchResults } from '@/components/wow/help/HelpSearchResults'
import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { findPublicHelpArticle, loadPublicHelpArticles, relatedHelpArticles } from '@/lib/help-kb/articles'
import { loadHelpKbCatalog } from '@/lib/help-kb/catalog'
import { getHelpDivision } from '@/lib/help-kb/divisions'
import {
  featuredHelpKbArticles,
  helpKbQueryIsActive,
  parseHelpKbQuery,
  searchHelpKbArticles,
} from '@/lib/help-kb/search'
import { helpLocaleHref, splitHelpLocale } from '@/lib/help-kb/locale'
import { addressHelpKbQuery, resolveHelpKbQuery } from '@/lib/help-kb/query-address'
import { type HelpKbArticle, isTestHelpArticle } from '@/lib/help-kb/types'
import { helpKbArticleHref, helpKbCanonicalUrl, helpKbSearchHref } from '@/lib/help-kb/urls'
import { supportPortalHref } from '@/lib/help-support-urls'
import { loadHelpCenterDocument } from '@/lib/helpwell-content'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type PageProps = {
  params: Promise<{ slug?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function buildHelpRequest(
  slug: string[] | undefined,
  searchParams: Record<string, string | string[] | undefined>,
  headerList: Headers,
): Request {
  const path = slug?.length ? `/help/${slug.join('/')}` : '/help'
  const url = new URL(path, 'http://localhost')
  for (const [key, value] of Object.entries(searchParams)) {
    if (value == null) continue
    if (Array.isArray(value)) value.forEach((item) => url.searchParams.append(key, item))
    else url.searchParams.set(key, value)
  }

  const incoming = new Headers()
  const cookie = headerList.get('cookie')
  const accept = headerList.get('accept')
  const host = headerList.get('host')
  if (cookie) incoming.set('cookie', cookie)
  if (accept) incoming.set('accept', accept)
  if (host) incoming.set('host', host)

  return new Request(url, { method: 'GET', headers: incoming })
}

function isHelpHome(slug: string[] | undefined): boolean {
  return !slug?.length
}

function isHelpSearch(slug: string[] | undefined): boolean {
  return slug?.length === 1 && slug[0] === 'search'
}

function articleSlugFromPath(slug: string[] | undefined): string | null {
  if (!slug?.length) return null
  if (slug[0] === 'changelog' || slug[0] === 'roadmap' || slug[0] === 'c' || slug[0] === 'search') {
    return null
  }
  return slug.join('/')
}

/** One address per language, for hreflang. English is the default for every other language. */
function languageAlternates(address: (locale: Locale) => string | null): Record<string, string> | undefined {
  const found = locales.flatMap((locale) => {
    const url = address(locale)
    return url ? [[locale, url] as const] : []
  })
  if (found.length < 2) return undefined
  const languages: Record<string, string> = Object.fromEntries(found)
  if (languages[defaultLocale]) languages['x-default'] = languages[defaultLocale]
  return languages
}

/** Where the language switcher goes from an article: the same article, or the Help Center when it has no version to show. */
function articleAlternates(article: HelpKbArticle): Partial<Record<Locale, string>> {
  return Object.fromEntries(
    locales.map((locale) => {
      const slug = article.publishedSlugs[locale] ?? article.publishedSlugs[defaultLocale]
      return [locale, slug ? helpKbArticleHref(slug, locale) : helpLocaleHref(locale)]
    }),
  )
}

const HELP_OG_IMAGE = {
  url: 'https://wow.onl/images/wow/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'WOW Superagency',
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug: path }, query] = await Promise.all([params, searchParams])
  const { locale, slug } = splitHelpLocale(path)
  const copy = (await getDictionary(locale)).helpCenter
  const articleSlug = articleSlugFromPath(slug)

  if (articleSlug) {
    const article = findPublicHelpArticle(await loadPublicHelpArticles(locale), articleSlug)
    if (!article) {
      return { title: copy.metaSuffix, robots: { index: false, follow: false } }
    }
    const url = helpKbCanonicalUrl(`/${article.urlSlug}`, locale)
    // English standing in for a missing translation: readable here, but only the English address is indexed.
    const standsIn = article.contentLocale !== locale
    const { categories, tags } = await loadHelpKbCatalog(locale)
    const names = (slugs: string[], items: Array<{ slug: string; name: string }>) =>
      locale === defaultLocale ? slugs : slugs.map((item) => items.find((entry) => entry.slug === item)?.name ?? item)
    return {
      title: `${article.seoTitle || article.title} · ${copy.metaSuffix}`,
      description: article.seoDescription || article.description || article.title,
      ...(standsIn || isTestHelpArticle(article)
        ? { robots: { index: false, follow: true } }
        : {
            alternates: {
              canonical: url,
              languages: languageAlternates((item) => {
                const address = article.publishedSlugs[item]
                return address ? helpKbCanonicalUrl(`/${address}`, item) : null
              }),
            },
          }),
      openGraph: {
        title: article.seoTitle || article.title,
        description: article.seoDescription || article.description || article.title,
        url,
        type: 'article',
        locale: article.contentLocale.replace('-', '_'),
        siteName: copy.metaSuffix,
        images: [HELP_OG_IMAGE],
      },
      twitter: { card: 'summary_large_image', images: [HELP_OG_IMAGE.url] },
      keywords: [
        ...names(article.tags, tags),
        ...article.keywords,
        ...article.brands,
        ...names(article.categories, categories),
      ],
    }
  }

  const parsed = parseHelpKbQuery(query)
  const searching = isHelpSearch(slug) || (isHelpHome(slug) && helpKbQueryIsActive(parsed))
  return {
    title: searching ? copy.metaSearchTitle : copy.metaHomeTitle,
    description: copy.metaDescription,
    alternates: {
      // Changelog and roadmap exist once, in English; only the home page has language versions.
      canonical: helpKbCanonicalUrl('', isHelpHome(slug) || searching ? locale : defaultLocale),
      languages:
        isHelpHome(slug) && !searching ? languageAlternates((item) => helpKbCanonicalUrl('', item)) : undefined,
    },
    openGraph: {
      title: copy.metaHomeTitle,
      description: copy.metaDescription,
      url: helpKbCanonicalUrl('', locale),
      type: 'website',
      locale: locale.replace('-', '_'),
      siteName: copy.metaSuffix,
      images: [HELP_OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', images: [HELP_OG_IMAGE.url] },
    robots: searching ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default async function HelpPage({ params, searchParams }: PageProps) {
  const [{ slug: path }, query, headerList] = await Promise.all([params, searchParams, headers()])
  const { locale, slug } = splitHelpLocale(path)

  const dictionary = await getDictionary(locale)
  const copy = dictionary.helpCenter
  const helpHome = helpLocaleHref(locale)
  const slugPath = slug?.join('/') ?? ''
  const activePath =
    slugPath === 'changelog' || slugPath.startsWith('changelog/')
      ? helpLocaleHref(locale, '/changelog')
      : slugPath === 'roadmap' || slugPath.startsWith('roadmap/')
        ? helpLocaleHref(locale, '/roadmap')
        : undefined

  const navbar = (alternates: Partial<Record<Locale, string>>) => (
    <HelpSupportNavbar
      homeHref={helpHome}
      homeLabel={dictionary.helpSupportChrome.home}
      activePath={activePath}
      navbar={dictionary.navbar}
      languageSwitcher={dictionary.languageSwitcher}
      alternates={alternates}
      links={[
        {
          id: 'changelog',
          label: dictionary.helpSupportChrome.changelog,
          href: helpLocaleHref(locale, '/changelog'),
        },
        { id: 'roadmap', label: dictionary.helpSupportChrome.roadmap, href: helpLocaleHref(locale, '/roadmap') },
        { id: 'support', label: dictionary.helpSupportChrome.support, href: supportPortalHref() },
      ]}
    />
  )

  const asked = parseHelpKbQuery(query)
  const showSearch = isHelpSearch(slug) || (isHelpHome(slug) && helpKbQueryIsActive(asked))
  const samePath = Object.fromEntries(
    locales.map((item) => [item, helpLocaleHref(item, slugPath ? `/${slugPath}` : '')]),
  )

  if (isHelpHome(slug) && !showSearch) {
    const [{ brands, categories }, articles] = await Promise.all([
      loadHelpKbCatalog(locale),
      loadPublicHelpArticles(locale),
    ])

    return (
      <>
        {navbar(samePath)}
        <div className="help-shell-content">
          <HelpCenterHome
            brands={brands}
            categories={categories}
            featuredArticles={featuredHelpKbArticles(articles)}
            locale={locale}
            copy={copy}
          />
        </div>
      </>
    )
  }

  if (showSearch) {
    const [catalog, articles] = await Promise.all([loadHelpKbCatalog(locale), loadPublicHelpArticles(locale)])
    const { brands, categories, types, tags } = catalog
    const parsed = resolveHelpKbQuery(asked, catalog)
    const alternates = Object.fromEntries(
      await Promise.all(
        locales.map(async (item) => [
          item,
          helpKbSearchHref(addressHelpKbQuery(parsed, item === locale ? catalog : await loadHelpKbCatalog(item)), item),
        ]),
      ),
    )
    const results = await searchHelpKbArticles({
      articles,
      brands,
      categories,
      types,
      tags,
      locale,
      query: parsed,
      log: Boolean(parsed.q),
    })
    const related =
      results.length || !parsed.q
        ? []
        : articles.filter((article) => article.featured).slice(0, 3)
    const divisionName =
      parsed.brands.length === 1 ? getHelpDivision(parsed.brands[0]!)?.name ?? null : null

    return (
      <>
        {navbar(alternates)}
        <div className="help-shell-content">
          <HelpSearchResults
            brands={brands}
            categories={categories}
            types={types}
            tags={tags}
            query={parsed}
            results={results}
            related={related}
            divisionName={divisionName}
            locale={locale}
            copy={copy}
          />
        </div>
      </>
    )
  }

  const articleSlug = articleSlugFromPath(slug)
  if (articleSlug) {
    const [{ brands, categories, types, tags }, articles] = await Promise.all([
      loadHelpKbCatalog(locale),
      loadPublicHelpArticles(locale),
    ])
    const article = findPublicHelpArticle(articles, articleSlug)
    if (article) {
      // An address in another language, or the English one of a translated article, moves to this language's own.
      const otherLanguage = Object.values(article.publishedSlugs).includes(articleSlug)
      if (articleSlug !== article.urlSlug && (locale !== defaultLocale || otherLanguage)) {
        redirect(helpKbArticleHref(article.urlSlug, locale))
      }
      return (
        <>
          {navbar(articleAlternates(article))}
          <div className="help-shell-content">
            <HelpArticlePage
              article={article}
              brands={brands}
              categories={categories}
              types={types}
              tags={tags}
              related={relatedHelpArticles(article, articles)}
              locale={locale}
              copy={copy}
            />
          </div>
        </>
      )
    }
  }

  const request = buildHelpRequest(slug, query, headerList)
  const doc = await loadHelpCenterDocument(request)

  if (!doc.isHtml || doc.status === 404) {
    notFound()
  }

  return (
    <>
      {doc.headExtras ? (
        <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: doc.headExtras }} />
      ) : null}
      {navbar(samePath)}
      <div className="help-shell-content" dangerouslySetInnerHTML={{ __html: doc.bodyHtml }} />
    </>
  )
}
