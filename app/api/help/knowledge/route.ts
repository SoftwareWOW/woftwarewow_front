import { isHelpKbKnowledgeAuthorized } from '@/lib/help-kb/admin-auth'
import { defaultLocale } from '@/i18n/config'
import { findPublicHelpArticle, loadPublicHelpArticles } from '@/lib/help-kb/articles'
import { loadHelpKbCatalog } from '@/lib/help-kb/catalog'
import { isHelpLocale } from '@/lib/help-kb/locale'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  if (!isHelpKbKnowledgeAuthorized(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const url = new URL(request.url)
  const slug = url.searchParams.get('slug')?.trim()
  const asked = url.searchParams.get('locale')
  const locale = isHelpLocale(asked) ? asked : defaultLocale
  const [articles, { brands, categories, types }] = await Promise.all([
    loadPublicHelpArticles(locale),
    loadHelpKbCatalog(locale),
  ])

  const publicArticles = articles.map((article) => ({
    slug: article.slug,
    url: helpKbCanonicalUrl(`/${article.urlSlug}`, article.contentLocale),
    title: article.title,
    description: article.description,
    content: slug ? article.body : undefined,
    divisions: article.brands,
    categories: article.categories,
    tags: article.tags,
    articleType: article.articleType,
    language: article.contentLocale === defaultLocale ? article.language : article.contentLocale,
    updatedAt: article.updatedAt,
  }))

  if (slug) {
    const article = findPublicHelpArticle(articles, slug)
    if (!article) return Response.json({ error: 'Not found' }, { status: 404 })
    return Response.json({
      article: publicArticles.find((item) => item.slug === article.slug),
    })
  }

  return Response.json({
    divisions: brands.map((brand) => ({ id: brand.id, name: brand.name, slug: brand.slug })),
    categories: categories.map((category) => ({
      slug: category.slug,
      name: category.name,
      description: category.description,
    })),
    articleTypes: types.map((type) => ({ slug: type.slug, name: type.name })),
    articles: publicArticles,
  })
}
