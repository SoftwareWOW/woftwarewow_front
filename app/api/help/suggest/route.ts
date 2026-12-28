import { defaultLocale } from '@/i18n/config'
import { loadPublicHelpArticles } from '@/lib/help-kb/articles'
import { loadHelpKbCatalog } from '@/lib/help-kb/catalog'
import { isHelpLocale } from '@/lib/help-kb/locale'
import { suggestHelpKbArticles } from '@/lib/help-kb/search'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const q = url.searchParams.get('q') ?? ''
  const asked = url.searchParams.get('locale')
  const locale = isHelpLocale(asked) ? asked : defaultLocale
  const [articles, catalog] = await Promise.all([loadPublicHelpArticles(locale), loadHelpKbCatalog(locale)])
  return Response.json({
    suggestions: suggestHelpKbArticles({ articles, ...catalog, locale, q }),
  })
}
