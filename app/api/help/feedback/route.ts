import { defaultLocale } from '@/i18n/config'
import { isHelpLocale } from '@/lib/help-kb/locale'
import { findPublicHelpArticle, loadPublicHelpArticles } from '@/lib/help-kb/articles'
import { recordHelpKbFeedback } from '@/lib/help-kb/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as
    | { slug?: string; value?: string; locale?: string }
    | null
  const slug = payload?.slug?.trim() ?? ''
  const value = payload?.value === 'no' ? 'no' : payload?.value === 'yes' ? 'yes' : null
  if (!slug || !value) {
    return Response.json({ error: 'slug and value are required' }, { status: 400 })
  }
  const article = findPublicHelpArticle(
    await loadPublicHelpArticles(isHelpLocale(payload?.locale) ? payload.locale : defaultLocale),
    slug,
  )
  if (!article) {
    return Response.json({ error: 'Article not found' }, { status: 404 })
  }
  await recordHelpKbFeedback(article.slug, value)
  return Response.json({ ok: true })
}
