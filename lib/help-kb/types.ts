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
}

export type HelpKbTag = {
  slug: string
  name: string
  isActive: boolean
}

export type HelpKbArticleType = {
  slug: string
  name: string
  order: number
  isActive: boolean
}

export type HelpKbVisibility = 'public' | 'private'
export type HelpKbStatus = 'draft' | 'published' | 'archived'

export type HelpKbArticle = {
  slug: string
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

export function isPublicHelpArticle(article: HelpKbArticle): boolean {
  return article.status === 'published' && article.visibility === 'public'
}
