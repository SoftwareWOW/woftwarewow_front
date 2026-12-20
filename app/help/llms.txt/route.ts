import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import {
  loadHelpKbArticleTypes,
  loadHelpKbBrands,
  loadHelpKbCategories,
  resolveArticleTypeLabel,
  resolveBrandLabel,
  resolveCategoryLabel,
} from '@/lib/help-kb/catalog'
import { helpKbCanonicalUrl, helpKbSupportHref } from '@/lib/help-kb/urls'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET() {
  const [articles, brands, categories, types] = await Promise.all([
    loadHelpKbArticles(),
    loadHelpKbBrands(),
    loadHelpKbCategories(),
    loadHelpKbArticleTypes(),
  ])

  const lines = [
    '# WOW Superagency Help Center',
    '',
    '> Knowledge base for WOW Superagency brands, divisions, getting started, services, industries, pricing, delivery, billing, technical guides, and customer support.',
    '',
    `Help Center: ${helpKbCanonicalUrl()}`,
    `Customer Support: ${helpKbSupportHref()}`,
    '',
    '## Brands and divisions',
    ...brands.map((brand) => `- ${brand.name}`),
    '',
    '## Categories',
    ...categories.map((category) => `- ${category.name}: ${category.description}`),
    '',
    '## Article types',
    ...types.map((type) => `- ${type.name}`),
    '',
    '## Published articles',
    ...articles.map((article) => {
      const category = article.categories
        .map((slug) => resolveCategoryLabel(categories, slug))
        .filter(Boolean)
        .join(', ')
      const brandNames = article.brands.map((id) => resolveBrandLabel(brands, id)).join(', ')
      const type = resolveArticleTypeLabel(types, article.articleType)
      const meta = [category, brandNames, type, article.tags.join(', ')].filter(Boolean).join(' · ')
      return `- [${article.title}](${helpKbCanonicalUrl(`/${article.slug}`)})${meta ? ` — ${meta}` : ''}${
        article.description ? `: ${article.description}` : ''
      }`
    }),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
