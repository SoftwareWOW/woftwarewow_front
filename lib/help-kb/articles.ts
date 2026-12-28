import { readKnowledgeBaseFrom, rewriteMediaUrls } from '@helpwell/core/content'

import { defaultLocale, type Locale } from '@/i18n/config'
import { listHelpKbArticleTranslations } from '@/lib/help-kb/article-translations'
import { normalizeHelpDivisionId } from '@/lib/help-kb/divisions'
import {
  inferHelpArticleType,
  inferHelpCategories,
  parseHelpArticleFrontmatter,
} from '@/lib/help-kb/frontmatter'
import { getHelpKbRuntime } from '@/lib/help-kb/runtime'
import { listDeletedHelpKbSlugs, listHelpKbArticleMeta } from '@/lib/help-kb/store'
import type { HelpKbArticle, HelpKbArticleMeta, HelpKbArticleTranslation } from '@/lib/help-kb/types'
import { isPublicHelpArticle } from '@/lib/help-kb/types'

function isoDate(value: Date | string | null | undefined): string | null {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function unique(values: string[]): string[] {
  return [...new Set(values.map((item) => item.trim()).filter(Boolean))]
}

function mergeMeta(
  extra: ReturnType<typeof parseHelpArticleFrontmatter>,
  overlay: HelpKbArticleMeta | undefined,
  inferred: { categories: string[]; articleType: string | null },
  deleted: Awaited<ReturnType<typeof listDeletedHelpKbSlugs>> | null,
): Pick<
  HelpKbArticle,
  | 'categories'
  | 'category'
  | 'brands'
  | 'tags'
  | 'articleType'
  | 'related'
  | 'featured'
  | 'language'
  | 'visibility'
  | 'seoTitle'
  | 'seoDescription'
> {
  const categories = unique(
    overlay?.categories.length ? overlay.categories : inferred.categories,
  ).filter((slug) => !deleted?.categories.has(slug))
  const brands = unique(
    (overlay?.divisions.length ? overlay.divisions : extra.brands)
      .map((item) => normalizeHelpDivisionId(item) ?? item)
      .filter(Boolean),
  )
  const tags = unique(overlay?.tags.length ? overlay.tags : extra.tags).filter(
    (slug) => !deleted?.tags.has(slug),
  )
  const articleType = overlay?.articleType ?? inferred.articleType
  return {
    categories,
    category: categories[0] ?? null,
    brands: brands.length ? brands : ['superagency'],
    tags,
    articleType: articleType && deleted?.articleTypes.has(articleType) ? null : articleType,
    related: unique(overlay?.related.length ? overlay.related : extra.related),
    featured: overlay ? overlay.featured : extra.featured,
    language: overlay?.language || extra.language || 'en',
    visibility: overlay?.visibility ?? extra.visibility,
    seoTitle: overlay?.seoTitle ?? extra.seoTitle,
    seoDescription: overlay?.seoDescription ?? extra.seoDescription,
  }
}

export async function loadHelpKbArticles(options?: {
  includeDrafts?: boolean
  includePrivate?: boolean
}): Promise<HelpKbArticle[]> {
  const { content } = await getHelpKbRuntime()
  const [knowledgeBase, overlays, deleted] = await Promise.all([
    readKnowledgeBaseFrom(content, { media: false }),
    listHelpKbArticleMeta().catch(() => [] as HelpKbArticleMeta[]),
    listDeletedHelpKbSlugs().catch(() => null),
  ])
  const overlayBySlug = new Map(overlays.map((item) => [item.slug, item]))
  const identifiedCollections = new Set(
    knowledgeBase.collections
      .filter((collection) => collection.visibility === 'identified')
      .map((collection) => collection.id),
  )

  return knowledgeBase.articles
    .map((article) => {
      const extra = parseHelpArticleFrontmatter(article.source)
      const categories = inferHelpCategories({
        categories: extra.categories,
        collection: article.collection,
        slug: article.slug,
        title: article.title,
      })
      const articleType = inferHelpArticleType({
        articleType: extra.articleType,
        collection: article.collection,
        slug: article.slug,
        title: article.title,
      })
      const overlay = overlayBySlug.get(article.slug)
      const merged = mergeMeta(extra, overlay, { categories, articleType }, deleted)
      const updatedAt = extra.updatedAt ?? isoDate(article.updatedAt)
      const identified = identifiedCollections.has(article.collection)
      return {
        slug: article.slug,
        urlSlug: article.slug,
        contentLocale: defaultLocale,
        publishedSlugs: article.status === 'published' ? { [defaultLocale]: article.slug } : {},
        path: article.path,
        collection: article.collection,
        title: article.title,
        description: article.description ?? '',
        body: rewriteMediaUrls(article.body, article.path, { apiPath: '/api/helpwell' }),
        status: article.status,
        visibility: identified ? 'private' : merged.visibility,
        language: merged.language,
        category: merged.category,
        categories: merged.categories,
        brands: merged.brands,
        tags: merged.tags,
        keywords: extra.keywords,
        articleType: merged.articleType,
        related: merged.related,
        featured: merged.featured,
        seoTitle: merged.seoTitle,
        seoDescription: merged.seoDescription,
        createdAt: extra.createdAt ?? updatedAt,
        updatedAt,
        order: article.order,
      } satisfies HelpKbArticle
    })
    .filter((article) => {
      if (options?.includeDrafts && options?.includePrivate) return true
      if (!options?.includeDrafts && article.status !== 'published') return false
      if (!options?.includePrivate && article.visibility !== 'public') return false
      return true
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
}

export function findHelpArticleBySlug(
  articles: HelpKbArticle[],
  slugPath: string,
): HelpKbArticle | null {
  const needle = slugPath.replace(/^\/+/, '').replace(/\/+$/, '')
  return (
    articles.find((article) => article.slug === needle) ??
    articles.find((article) => article.path.replace(/\.mdx?$/, '') === needle) ??
    articles.find((article) => article.slug.endsWith(`/${needle}`)) ??
    null
  )
}

/**
 * What visitors may read in one language, one entry per article: the published translation, or the
 * published English version (`contentLocale` tells which). Unpublished versions never appear.
 */
export async function loadPublicHelpArticles(locale: Locale): Promise<HelpKbArticle[]> {
  const [articles, translations] = await Promise.all([
    loadHelpKbArticles({ includeDrafts: true, includePrivate: true }),
    listHelpKbArticleTranslations().catch((error: unknown) => {
      console.error('[helpwell] Translations could not be read; showing English only.', error)
      return [] as HelpKbArticleTranslation[]
    }),
  ])
  const byArticle = new Map<string, HelpKbArticleTranslation[]>()
  for (const item of translations) {
    if (item.status === 'published') byArticle.set(item.articleSlug, [...(byArticle.get(item.articleSlug) ?? []), item])
  }

  return articles
    .filter((article) => article.visibility === 'public')
    .flatMap((article): HelpKbArticle[] => {
      const published = byArticle.get(article.slug) ?? []
      const publishedSlugs = { ...article.publishedSlugs }
      for (const item of published) publishedSlugs[item.locale] = item.slug
      const translation = published.find((item) => item.locale === locale)
      if (!translation) return article.status === 'published' ? [{ ...article, publishedSlugs }] : []
      return [
        {
          ...article,
          publishedSlugs,
          urlSlug: translation.slug,
          contentLocale: locale,
          status: 'published',
          title: translation.title,
          description: translation.description,
          body: rewriteMediaUrls(translation.body, article.path, { apiPath: '/api/helpwell' }),
          seoTitle: translation.seoTitle,
          seoDescription: translation.seoDescription,
          createdAt: translation.createdAt,
          updatedAt: translation.updatedAt,
        },
      ]
    })
}

/** Find by this language's address, or by any other address of the same article. */
export function findPublicHelpArticle(articles: HelpKbArticle[], address: string): HelpKbArticle | null {
  return (
    articles.find((article) => article.urlSlug === address) ??
    findHelpArticleBySlug(articles, address) ??
    articles.find((article) => Object.values(article.publishedSlugs).includes(address)) ??
    null
  )
}

export function relatedHelpArticles(
  article: HelpKbArticle,
  articles: HelpKbArticle[],
  limit = 4,
): HelpKbArticle[] {
  const explicit = article.related
    .map((slug) => findHelpArticleBySlug(articles, slug))
    .filter((item): item is HelpKbArticle => item !== null && item.slug !== article.slug)
  if (explicit.length) return explicit.slice(0, limit)

  return articles
    .filter((item) => item.slug !== article.slug && isPublicHelpArticle(item))
    .map((item) => {
      let score = 0
      if (item.categories.some((category) => article.categories.includes(category))) score += 4
      if (item.brands.some((brand) => article.brands.includes(brand))) score += 3
      if (item.articleType && item.articleType === article.articleType) score += 2
      if (item.tags.some((tag) => article.tags.includes(tag))) score += 2
      return { item, score }
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, limit)
    .map((row) => row.item)
}
