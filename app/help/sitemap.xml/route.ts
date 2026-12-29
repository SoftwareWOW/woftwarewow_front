import { defaultLocale, locales, type Locale } from '@/i18n/config'
import { loadPublicHelpArticles } from '@/lib/help-kb/articles'
import { isTestHelpArticle } from '@/lib/help-kb/types'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/** The same page in every language it is published in, itself included. */
function alternateLinks(paths: Partial<Record<Locale, string>>): string {
  const languages = Object.entries(paths) as Array<[Locale, string]>
  if (languages.length < 2) return ''
  const links = languages.map(([locale, path]) => [locale as string, helpKbCanonicalUrl(path, locale)])
  const main = paths[defaultLocale]
  if (main !== undefined) links.push(['x-default', helpKbCanonicalUrl(main)])
  return links
    .map(([lang, href]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href!)}"/>`)
    .join('')
}

export async function GET() {
  const home = Object.fromEntries(locales.map((locale) => [locale, '']))
  const urls: Array<{ loc: string; lastmod: string | null; paths: Partial<Record<Locale, string>> }> = []
  for (const locale of locales) {
    const articles = (await loadPublicHelpArticles(locale)).filter((article) => !isTestHelpArticle(article))
    // The home page lists the articles, so it changes when the newest of them does.
    const dates = articles.flatMap((article) => (article.updatedAt ? [new Date(article.updatedAt).getTime()] : []))
    urls.push({
      loc: helpKbCanonicalUrl('', locale),
      lastmod: dates.length ? new Date(Math.max(...dates)).toISOString() : null,
      paths: home,
    })
    for (const article of articles) {
      // English standing in for a missing translation has no address of its own to index.
      if (article.contentLocale !== locale) continue
      urls.push({
        loc: helpKbCanonicalUrl(`/${article.urlSlug}`, locale),
        lastmod: article.updatedAt,
        paths: Object.fromEntries(
          Object.entries(article.publishedSlugs).map(([item, slug]) => [item, `/${slug}`]),
        ),
      })
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (entry) => `  <url>
    <loc>${xmlEscape(entry.loc)}</loc>
${entry.lastmod ? `    <lastmod>${xmlEscape(entry.lastmod)}</lastmod>` : ''}${alternateLinks(entry.paths)}
  </url>`,
  )
  .join('\n')}
</urlset>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
