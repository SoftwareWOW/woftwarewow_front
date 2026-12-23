import matter from 'gray-matter'

import {
  inferHelpArticleType,
  inferHelpCategories,
  parseHelpArticleFrontmatter,
} from '@/lib/help-kb/frontmatter'

function collectionFromPath(path: string): string {
  return path.replace(/\\/g, '/').split('/').filter(Boolean)[0] ?? ''
}

/** Fill the Help Center article fields HelpWell leaves empty on a new save. */
export function ensureHelpArticleFormat(path: string, markdown: string): string {
  const parsed = matter(markdown)
  const data = { ...parsed.data } as Record<string, unknown>
  const extra = parseHelpArticleFrontmatter(markdown)
  const collection = collectionFromPath(path)
  const title = typeof data.title === 'string' ? data.title : ''
  const slug = path.replace(/\.mdx?$/i, '')

  if (!extra.categories.length) {
    const categories = inferHelpCategories({
      categories: [],
      collection,
      slug,
      title,
    })
    if (categories.length) {
      data.categories = categories
      data.category = categories[0]
    }
  }

  if (!extra.brands.length) {
    data.brands = ['superagency']
    data.divisions = ['superagency']
  }

  if (!extra.articleType) {
    const articleType = inferHelpArticleType({
      articleType: null,
      collection,
      slug,
      title,
    })
    if (articleType) data.articleType = articleType
  }

  if (typeof data.language !== 'string' || !data.language.trim()) data.language = 'en'
  if (!data.visibility) data.visibility = extra.visibility || 'public'
  if (!extra.updatedAt) data.updated = new Date().toISOString().slice(0, 10)

  const body = parsed.content.replace(/^\n/, '')
  return matter.stringify(body.endsWith('\n') ? body : `${body}\n`, data)
}
