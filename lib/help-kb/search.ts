import { recordSearch, searchArticles } from '@helpwell/core/search'

import { defaultLocale, type Locale } from '@/i18n/config'
import { helpDivisionLabel } from '@/lib/help-kb/divisions'
import { stripAccents } from '@/lib/help-kb/locale'
import { getHelpKbRuntime } from '@/lib/help-kb/runtime'
import { recordHelpKbSearch } from '@/lib/help-kb/store'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbQuery,
  HelpKbTag,
} from '@/lib/help-kb/types'
import { isPublicHelpArticle } from '@/lib/help-kb/types'

function normalize(value: string): string {
  return stripAccents(value).toLowerCase().replace(/\s+/g, ' ').trim()
}

/** French words that say nothing about the topic. Without this, « le » or « de » would match every article. */
const FRENCH_FILLERS = new Set(
  'au aux avec ce ces cette comment dans de des du en est et il je la le les leur ma mes mon ne nos notre nous on ou par pas pour qu que qui sa ses son sont sur un une vos votre vous'.split(
    ' ',
  ),
)

function tokens(value: string, locale: Locale): string[] {
  const words = normalize(value)
    .split(/[^a-z0-9]+/i)
    .map((token) => token.trim())
    .filter((token) => token.length > 1)
  if (!locale.startsWith('fr')) return words
  const useful = words.filter((word) => !FRENCH_FILLERS.has(word))
  return useful.length ? useful : words
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  const rows = Array.from({ length: a.length + 1 }, (_, i) => i)
  for (let j = 1; j <= b.length; j += 1) {
    let previous = rows[0]!
    rows[0] = j
    for (let i = 1; i <= a.length; i += 1) {
      const current = rows[i]!
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      rows[i] = Math.min(rows[i]! + 1, rows[i - 1]! + 1, previous + cost)
      previous = current
    }
  }
  return rows[a.length]!
}

function fuzzyIncludes(haystack: string, token: string): boolean {
  if (haystack.includes(token)) return true
  if (token.length < 4) return false
  return haystack.split(/[^a-z0-9]+/i).some((word) => {
    if (Math.abs(word.length - token.length) > 2) return false
    return levenshtein(word, token) <= (token.length > 6 ? 2 : 1)
  })
}

function tagNames(article: HelpKbArticle, tags: HelpKbTag[]): string[] {
  return article.tags.map((slug) => tags.find((tag) => tag.slug === slug)?.name ?? slug)
}

function articleHaystack(
  article: HelpKbArticle,
  brands: HelpKbBrand[],
  categories: HelpKbCategory[],
  types: HelpKbArticleType[],
  tags: HelpKbTag[],
): string {
  const brandNames = article.brands.map(
    (id) => brands.find((brand) => brand.id === id || brand.slug === id)?.name ?? helpDivisionLabel(id),
  )
  const categoryNames = article.categories.map(
    (slug) => categories.find((category) => category.slug === slug)?.name ?? slug,
  )
  const typeName = types.find((item) => item.slug === article.articleType)?.name ?? article.articleType ?? ''
  return normalize(
    [
      article.title,
      article.description,
      article.body,
      article.slug,
      article.collection,
      typeName,
      ...categoryNames,
      ...article.categories,
      ...brandNames,
      ...article.brands,
      ...article.tags,
      ...tagNames(article, tags),
      ...article.keywords,
    ].join(' '),
  )
}

function articleMatchesBrands(article: HelpKbArticle, selected: string[]): boolean {
  if (!selected.length) return true
  return selected.some((id) => article.brands.includes(id))
}

function articleMatchesCategories(article: HelpKbArticle, selected: string[]): boolean {
  if (!selected.length) return true
  return selected.some((slug) => article.categories.includes(slug))
}

function listParam(value: string | string[] | undefined): string[] {
  if (!value) return []
  const items = Array.isArray(value) ? value : value.split(',')
  return items.map((item) => item.trim()).filter(Boolean)
}

export function parseHelpKbQuery(
  searchParams: Record<string, string | string[] | undefined>,
): HelpKbQuery {
  const rawQ = searchParams.q
  const q = Array.isArray(rawQ) ? rawQ[0] ?? '' : rawQ ?? ''
  const brands = [...listParam(searchParams.brand), ...listParam(searchParams.division)]
  const categories = [...listParam(searchParams.category)]
  const rawType = searchParams.type
  const typeValue = Array.isArray(rawType) ? rawType[0] : rawType
  const rawTag = searchParams.tag
  const tagValue = Array.isArray(rawTag) ? rawTag[0] : rawTag
  const rawSort = searchParams.sort
  const sortValue = Array.isArray(rawSort) ? rawSort[0] : rawSort

  return {
    q: q.trim(),
    brands: [...new Set(brands)],
    categories: [...new Set(categories)],
    type: typeValue?.trim() || null,
    tag: tagValue?.trim() || null,
    sort: sortValue === 'updated' ? 'updated' : 'relevance',
  }
}

export function helpKbQueryIsActive(query: HelpKbQuery): boolean {
  return Boolean(query.q || query.brands.length || query.categories.length || query.type || query.tag)
}

export async function searchHelpKbArticles(input: {
  articles: HelpKbArticle[]
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  tags: HelpKbTag[]
  locale: Locale
  query: HelpKbQuery
  log?: boolean
}): Promise<HelpKbArticle[]> {
  const published = input.articles.filter(isPublicHelpArticle)
  const filtered = published.filter((article) => {
    if (!articleMatchesBrands(article, input.query.brands)) return false
    if (!articleMatchesCategories(article, input.query.categories)) return false
    if (input.query.type && article.articleType !== input.query.type) return false
    if (input.query.tag && !article.tags.includes(input.query.tag)) return false
    return true
  })

  let results = filtered
  if (input.query.q) {
    const needleTokens = tokens(input.query.q, input.locale)
    const scored = filtered
      .map((article) => {
        const haystack = articleHaystack(article, input.brands, input.categories, input.types, input.tags)
        const title = normalize(article.title)
        let score = 0
        if (title.includes(normalize(input.query.q))) score += 12
        for (const token of needleTokens) {
          if (title.includes(token)) score += 8
          else if (fuzzyIncludes(title, token)) score += 4
          if (normalize(article.description).includes(token)) score += 4
          else if (fuzzyIncludes(normalize(article.description), token)) score += 2
          if ([...article.tags, ...tagNames(article, input.tags).map(normalize)].some((tag) => tag.includes(token) || fuzzyIncludes(tag, token))) score += 5
          if (article.keywords.some((keyword) => normalize(keyword).includes(token))) score += 6
          if (haystack.includes(token)) score += 2
          else if (fuzzyIncludes(haystack, token)) score += 1
        }
        return { article, score }
      })
      .filter((row) => row.score > 0)

    try {
      const { db } = await getHelpKbRuntime()
      const hits = await searchArticles(db, input.query.q, { limit: 20, includeDrafts: false })
      for (const hit of hits) {
        const existing = scored.find((row) => row.article.slug === hit.slug)
        if (existing) existing.score += hit.matchedBy.includes('semantic') ? 14 : 10
        else {
          const article = filtered.find((item) => item.slug === hit.slug)
          if (article) scored.push({ article, score: 9 })
        }
      }
    } catch {
      // HelpWell search is additive; local field matching still returns results.
    }

    // Matches written in the visitor's language come first; English stands in after them.
    const own = (article: HelpKbArticle) => (article.contentLocale === input.locale ? 1 : 0)
    results = scored
      .sort((a, b) => own(b.article) - own(a.article) || b.score - a.score || a.article.title.localeCompare(b.article.title))
      .map((row) => row.article)
  }

  if (input.query.sort === 'updated' || !input.query.q) {
    results = [...results].sort((a, b) => {
      const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0
      const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0
      return bTime - aTime || a.title.localeCompare(b.title)
    })
  }

  if (input.log && input.query.q) {
    const payload = {
      query: input.query.q,
      resultsCount: results.length,
      filters: {
        brands: input.query.brands,
        categories: input.query.categories,
        type: input.query.type,
        ...(input.locale === defaultLocale ? {} : { locale: input.locale }),
      },
    }
    void recordHelpKbSearch(payload).catch(() => {})
    try {
      const { db } = await getHelpKbRuntime()
      void recordSearch(db, {
        query: input.query.q,
        resultsCount: results.length,
        source: 'help_center',
      }).catch(() => {})
    } catch {
      // Analytics must never block search.
    }
  }

  return results
}

export function suggestHelpKbArticles(input: {
  articles: HelpKbArticle[]
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  tags: HelpKbTag[]
  locale: Locale
  q: string
  limit?: number
}): Array<{ slug: string; title: string; description: string }> {
  const needle = normalize(input.q)
  if (needle.length < 2) return []
  const needleTokens = tokens(input.q, input.locale)
  return input.articles
    .filter(isPublicHelpArticle)
    .map((article) => {
      const haystack = articleHaystack(article, input.brands, input.categories, input.types, input.tags)
      const title = normalize(article.title)
      let score = 0
      if (title.startsWith(needle) || title.includes(needle)) score += 10
      for (const token of needleTokens) {
        if (title.includes(token) || fuzzyIncludes(title, token)) score += 4
        if (haystack.includes(token) || fuzzyIncludes(haystack, token)) score += 1
      }
      return { article, score }
    })
    .filter((row) => row.score > 0)
    .sort(
      (a, b) =>
        Number(b.article.contentLocale === input.locale) - Number(a.article.contentLocale === input.locale) ||
        b.score - a.score,
    )
    .slice(0, input.limit ?? 6)
    .map((row) => ({
      slug: row.article.urlSlug,
      title: row.article.title,
      description: row.article.description,
    }))
}

export function featuredHelpKbArticles(articles: HelpKbArticle[]): HelpKbArticle[] {
  return articles.filter((article) => isPublicHelpArticle(article) && article.featured).slice(0, 9)
}
