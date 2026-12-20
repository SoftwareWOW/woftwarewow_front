import { resolveBrandLabel, resolveCategoryLabel } from '@/lib/help-kb/catalog'
import type { HelpKbArticle, HelpKbBrand, HelpKbCategory } from '@/lib/help-kb/types'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'

export function helpArticleJsonLd(input: {
  article: HelpKbArticle
  url: string
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
}): string {
  const categoryNames = input.article.categories
    .map((slug) => resolveCategoryLabel(input.categories, slug))
    .filter((item): item is string => Boolean(item))
  const brandNames = input.article.brands.map((id) => resolveBrandLabel(input.brands, id))
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: input.article.seoTitle || input.article.title,
    description: input.article.seoDescription || input.article.description,
    datePublished: input.article.createdAt,
    dateModified: input.article.updatedAt,
    url: input.url,
    inLanguage: input.article.language,
    articleSection: categoryNames[0] ?? undefined,
    keywords: [...input.article.tags, ...input.article.keywords, ...brandNames].join(', '),
    about: brandNames.map((name) => ({ '@type': 'Brand', name })),
    publisher: {
      '@type': 'Organization',
      name: 'WOW Superagency',
      url: 'https://wow.onl',
    },
  }
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Help Center',
        item: helpKbCanonicalUrl(),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: input.article.title,
        item: input.url,
      },
    ],
  }
  return JSON.stringify([article, breadcrumbs])
}
