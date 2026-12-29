import { defaultLocale, type Locale } from '@/i18n/config'
import { resolveBrandLabel, resolveCategoryLabel } from '@/lib/help-kb/catalog'
import type { HelpKbArticle, HelpKbBrand, HelpKbCategory } from '@/lib/help-kb/types'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'

export function helpArticleJsonLd(input: {
  article: HelpKbArticle
  url: string
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  locale: Locale
  homeLabel: string
  tagNames: string[]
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
    inLanguage: input.article.contentLocale === defaultLocale ? input.article.language : input.article.contentLocale,
    articleSection: categoryNames[0] ?? undefined,
    keywords: [...input.tagNames, ...input.article.keywords, ...brandNames].join(', '),
    about: brandNames.map((name) => ({ '@type': 'Brand', name })),
    mainEntityOfPage: input.url,
    publisher: {
      '@type': 'Organization',
      '@id': 'https://wow.onl/#organization',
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
        name: input.homeLabel,
        item: helpKbCanonicalUrl('', input.locale),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: input.article.title,
        item: input.url,
      },
    ],
  }
  // Escaped so article text can never close the script tag.
  return JSON.stringify([article, breadcrumbs]).replace(/</g, '\\u003c')
}
