import { loadHelpKbArticles } from '@/lib/help-kb/articles'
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

export async function GET() {
  const articles = await loadHelpKbArticles()
  const urls = [
    { loc: helpKbCanonicalUrl(), lastmod: new Date().toISOString() },
    ...articles.map((article) => ({
      loc: helpKbCanonicalUrl(`/${article.slug}`),
      lastmod: article.updatedAt ?? new Date().toISOString(),
    })),
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${xmlEscape(entry.loc)}</loc>
    <lastmod>${xmlEscape(entry.lastmod)}</lastmod>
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
