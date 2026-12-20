import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { HelpArticlePage } from '@/components/wow/help/HelpArticlePage'
import { HelpCenterHome } from '@/components/wow/help/HelpCenterHome'
import { HelpSearchResults } from '@/components/wow/help/HelpSearchResults'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import {
  loadHelpKbArticles,
  loadPublishedHelpArticle,
  relatedHelpArticles,
} from '@/lib/help-kb/articles'
import {
  loadHelpKbArticleTypes,
  loadHelpKbBrands,
  loadHelpKbCategories,
} from '@/lib/help-kb/catalog'
import { getHelpDivision } from '@/lib/help-kb/divisions'
import {
  featuredHelpKbArticles,
  helpKbQueryIsActive,
  parseHelpKbQuery,
  searchHelpKbArticles,
} from '@/lib/help-kb/search'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'
import { helpCenterHref, supportPortalHref } from '@/lib/help-support-urls'
import { loadHelpCenterDocument } from '@/lib/helpwell-content'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'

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

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const articleSlug = articleSlugFromPath(slug)

  if (articleSlug) {
    const article = await loadPublishedHelpArticle(articleSlug)
    if (!article) {
      return { title: 'Help · WOW Superagency', robots: { index: false, follow: false } }
    }
    const url = helpKbCanonicalUrl(`/${article.slug}`)
    return {
      title: `${article.seoTitle || article.title} · Help · WOW Superagency`,
      description: article.seoDescription || article.description || article.title,
      alternates: { canonical: url },
      openGraph: {
        title: article.seoTitle || article.title,
        description: article.seoDescription || article.description || article.title,
        url,
        type: 'article',
      },
      keywords: [...article.tags, ...article.keywords, ...article.brands, ...article.categories],
    }
  }

  const parsed = parseHelpKbQuery(query)
  const searching = isHelpSearch(slug) || (isHelpHome(slug) && helpKbQueryIsActive(parsed))
  return {
    title: searching ? 'Search · Help · WOW Superagency' : 'How can we help you? · WOW Superagency',
    description:
      'Explore our knowledge base, discover our brands and divisions, find answers to frequently asked questions, and access helpful guides and resources.',
    alternates: { canonical: helpKbCanonicalUrl() },
    robots: searching ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default async function HelpPage({ params, searchParams }: PageProps) {
  const [{ slug }, query, headerList, locale] = await Promise.all([
    params,
    searchParams,
    headers(),
    resolveHelpSupportLocale(),
  ])

  const dictionary = await getDictionary(locale)
  const helpHome = helpCenterHref()
  const slugPath = slug?.join('/') ?? ''
  const activePath =
    slugPath === 'changelog' || slugPath.startsWith('changelog/')
      ? helpCenterHref('/changelog')
      : slugPath === 'roadmap' || slugPath.startsWith('roadmap/')
        ? helpCenterHref('/roadmap')
        : undefined

  const navbar = (
    <HelpSupportNavbar
      homeHref={helpHome}
      homeLabel={dictionary.helpSupportChrome.home}
      activePath={activePath}
      navbar={dictionary.navbar}
      languageSwitcher={dictionary.languageSwitcher}
      links={[
        {
          id: 'changelog',
          label: dictionary.helpSupportChrome.changelog,
          href: helpCenterHref('/changelog'),
        },
        { id: 'roadmap', label: dictionary.helpSupportChrome.roadmap, href: helpCenterHref('/roadmap') },
        { id: 'support', label: dictionary.helpSupportChrome.support, href: supportPortalHref() },
      ]}
    />
  )

  const parsed = parseHelpKbQuery(query)
  const showSearch = isHelpSearch(slug) || (isHelpHome(slug) && helpKbQueryIsActive(parsed))

  if (isHelpHome(slug) && !showSearch) {
    const [brands, categories, types, articles] = await Promise.all([
      loadHelpKbBrands(),
      loadHelpKbCategories(),
      loadHelpKbArticleTypes(),
      loadHelpKbArticles(),
    ])

    return (
      <>
        {navbar}
        <div className="help-shell-content">
          <HelpCenterHome
            brands={brands}
            categories={categories}
            types={types}
            featuredArticles={featuredHelpKbArticles(articles)}
          />
        </div>
      </>
    )
  }

  if (showSearch) {
    const [brands, categories, types, articles] = await Promise.all([
      loadHelpKbBrands(),
      loadHelpKbCategories(),
      loadHelpKbArticleTypes(),
      loadHelpKbArticles(),
    ])
    const results = await searchHelpKbArticles({
      articles,
      brands,
      categories,
      types,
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
        {navbar}
        <div className="help-shell-content">
          <HelpSearchResults
            brands={brands}
            categories={categories}
            types={types}
            query={parsed}
            results={results}
            related={related}
            divisionName={divisionName}
          />
        </div>
      </>
    )
  }

  const articleSlug = articleSlugFromPath(slug)
  if (articleSlug) {
    const [article, brands, categories, types, articles] = await Promise.all([
      loadPublishedHelpArticle(articleSlug),
      loadHelpKbBrands(),
      loadHelpKbCategories(),
      loadHelpKbArticleTypes(),
      loadHelpKbArticles(),
    ])
    if (article) {
      return (
        <>
          {navbar}
          <div className="help-shell-content">
            <HelpArticlePage
              article={article}
              brands={brands}
              categories={categories}
              types={types}
              related={relatedHelpArticles(article, articles)}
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
      {navbar}
      <div className="help-shell-content" dangerouslySetInnerHTML={{ __html: doc.bodyHtml }} />
    </>
  )
}
