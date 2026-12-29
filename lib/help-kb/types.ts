import type { Locale } from '@/i18n/config'

/** One language of a category, tag or article type. Empty fields fall back to English. */
export type HelpKbItemTranslation = {
  name: string
  description: string
  slug: string
}

export type HelpKbItemTranslations = Partial<Record<Locale, HelpKbItemTranslation>>

export type HelpKbBrand = {
  id: string
  name: string
  slug: string
  href: string
  logoLight: string
  logoDark: string
  order: number
}

export type HelpKbCategory = {
  slug: string
  name: string
  description: string
  icon: string
  order: number
  isActive: boolean
  translations?: HelpKbItemTranslations
  /** The address used in links for the current language. `slug` is the permanent ID. */
  urlSlug?: string
}

export type HelpKbTag = {
  slug: string
  name: string
  isActive: boolean
  translations?: HelpKbItemTranslations
  urlSlug?: string
}

export type HelpKbArticleType = {
  slug: string
  name: string
  description: string
  order: number
  isActive: boolean
  translations?: HelpKbItemTranslations
  urlSlug?: string
}

export type HelpKbVisibility = 'public' | 'private'
export type HelpKbStatus = 'draft' | 'published' | 'archived'

export type HelpKbArticle = {
  /** The permanent ID, shared by every language. */
  slug: string
  /** The address of the language shown. */
  urlSlug: string
  /** The language the text is really in. Differs from the page's language when English stands in. */
  contentLocale: Locale
  /** Address of every published language version. */
  publishedSlugs: Partial<Record<Locale, string>>
  path: string
  collection: string
  title: string
  description: string
  body: string
  status: HelpKbStatus
  visibility: HelpKbVisibility
  language: string
  category: string | null
  categories: string[]
  brands: string[]
  tags: string[]
  keywords: string[]
  articleType: string | null
  related: string[]
  featured: boolean
  seoTitle: string | null
  seoDescription: string | null
  createdAt: string | null
  updatedAt: string | null
  order: number
}

export type HelpKbArticleTranslation = {
  articleSlug: string
  locale: Locale
  slug: string
  title: string
  description: string
  body: string
  seoTitle: string | null
  seoDescription: string | null
  status: HelpKbStatus
  createdAt: string
  updatedAt: string
}

export type HelpKbArticleMeta = {
  slug: string
  categories: string[]
  divisions: string[]
  tags: string[]
  articleType: string | null
  related: string[]
  featured: boolean
  language: string
  visibility: HelpKbVisibility
  seoTitle: string | null
  seoDescription: string | null
}

export type HelpKbQuery = {
  q: string
  brands: string[]
  categories: string[]
  type: string | null
  tag: string | null
  sort: 'relevance' | 'updated'
}

export type HelpKbPopularSection = {
  title: string
  articles: HelpKbArticle[]
}

/** Left over from testing: the title is one character repeated ("wwwwww", "111111"). Readable, but never indexed. */
export function isTestHelpArticle(article: Pick<HelpKbArticle, 'title'>): boolean {
  return /^(.)\1{3,}$/.test(article.title.trim())
}

export function isPublicHelpArticle(article: HelpKbArticle): boolean {
  return article.status === 'published' && article.visibility === 'public'
}
