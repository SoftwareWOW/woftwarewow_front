import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import { loadHelpKbArticleTypes, loadHelpKbBrands, loadHelpKbCategories } from '@/lib/help-kb/catalog'
import { suggestHelpKbArticles } from '@/lib/help-kb/search'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const q = url.searchParams.get('q') ?? ''
  const [articles, brands, categories, types] = await Promise.all([
    loadHelpKbArticles(),
    loadHelpKbBrands(),
    loadHelpKbCategories(),
    loadHelpKbArticleTypes(),
  ])
  return Response.json({
    suggestions: suggestHelpKbArticles({ articles, brands, categories, types, q }),
  })
}
