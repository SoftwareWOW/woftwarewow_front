import { parseFrontmatter } from '@helpwell/core/content'
import matter from 'gray-matter'

import { normalizeHelpDivisionId } from '@/lib/help-kb/divisions'
import type { HelpKbVisibility } from '@/lib/help-kb/types'

function asString(value: unknown): string | null {
  if (typeof value === 'string' && value.trim()) return value.trim()
  if (typeof value === 'number') return String(value)
  return null
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => asString(item))
      .filter((item): item is string => Boolean(item))
  }
  const raw = asString(value)
  if (!raw) return []
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function asBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value
  const raw = asString(value)?.toLowerCase()
  return raw === 'true' || raw === 'yes' || raw === '1'
}

export function slugifyHelpValue(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function normalizeCategorySlug(value: string): string {
  const slug = slugifyHelpValue(value)
  if (slug === 'pricing-rfq') return 'pricing-quotations'
  return slug
}

export type HelpArticleFrontmatter = {
  categories: string[]
  brands: string[]
  tags: string[]
  keywords: string[]
  articleType: string | null
  related: string[]
  featured: boolean
  language: string
  visibility: HelpKbVisibility
  seoTitle: string | null
  seoDescription: string | null
  createdAt: string | null
  updatedAt: string | null
}

export function parseHelpArticleFrontmatter(source: string | undefined): HelpArticleFrontmatter {
  if (!source) {
    return {
      categories: [],
      brands: [],
      tags: [],
      keywords: [],
      articleType: null,
      related: [],
      featured: false,
      language: 'en',
      visibility: 'public',
      seoTitle: null,
      seoDescription: null,
      createdAt: null,
      updatedAt: null,
    }
  }

  const { data } = parseFrontmatter(source)
  // Articles saved earlier can hold a YAML alias (`divisions: *ref_0`), which HelpWell's parser does not resolve.
  if (/^brands: &ref_\d+\s*$/m.test(source)) {
    const resolved = matter(source).data
    data.brands = resolved.brands
    data.divisions = resolved.divisions
  }
  const categories = [
    ...asStringList(data.categories),
    ...asStringList(data.category),
  ]
    .map(normalizeCategorySlug)
    .filter(Boolean)

  const visibilityRaw = asString(data.visibility)?.toLowerCase()
  const articleTypeRaw =
    asString(data.articleType) ?? asString(data.article_type) ?? asString(data.type)

  return {
    categories: [...new Set(categories)],
    brands: [
      ...asStringList(data.brands),
      ...asStringList(data.brand),
      ...asStringList(data.divisions),
      ...asStringList(data.division),
    ]
      .map((item) => normalizeHelpDivisionId(item) ?? item.trim())
      .filter(Boolean),
    tags: asStringList(data.tags).map((item) => slugifyHelpValue(item) || item),
    keywords: [...asStringList(data.keywords), ...asStringList(data.keyword)],
    articleType: articleTypeRaw ? slugifyHelpValue(articleTypeRaw) : null,
    related: [...asStringList(data.related), ...asStringList(data.relatedArticles)].map((item) =>
      item.replace(/^\/+/, '').replace(/^help\//, ''),
    ),
    featured: asBoolean(data.featured),
    language: asString(data.language) ?? asString(data.lang) ?? 'en',
    visibility: visibilityRaw === 'private' ? 'private' : 'public',
    seoTitle: asString(data.seoTitle) ?? asString(data.seo_title),
    seoDescription: asString(data.seoDescription) ?? asString(data.seo_description),
    createdAt: asString(data.created) ?? asString(data.createdAt) ?? asString(data.created_at),
    updatedAt: asString(data.updated) ?? asString(data.updatedAt) ?? asString(data.updated_at),
  }
}

export function inferHelpCategories(input: {
  categories: string[]
  collection: string
  slug: string
  title: string
}): string[] {
  if (input.categories.length) return input.categories
  const haystack = `${input.slug} ${input.title} ${input.collection}`.toLowerCase()
  if (/\b(rfq|quote|quotation|pricing|estimate)\b/.test(haystack)) return ['pricing-quotations']
  if (input.collection === 'getting-started') return ['getting-started']
  if (
    input.collection === 'faq' ||
    input.collection === 'frequently-asked-questions' ||
    input.collection === 'frequently-asked-question'
  ) {
    return ['customer-support']
  }
  const inferred = slugifyHelpValue(input.collection)
  return inferred ? [inferred] : []
}

export function inferHelpArticleType(input: {
  articleType: string | null
  collection: string
  slug: string
  title: string
}): string | null {
  if (input.articleType) return input.articleType
  const haystack = `${input.slug} ${input.title} ${input.collection}`.toLowerCase()
  if (/\b(faq|question)\b/.test(haystack) || input.collection === 'faq') {
    return 'frequently-asked-question'
  }
  if (/\b(troubleshoot|error|fix)\b/.test(haystack)) return 'troubleshooting'
  if (input.collection === 'getting-started') return 'how-to-guide'
  return 'business-information'
}
