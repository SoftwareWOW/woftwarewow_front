import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'

export const dynamic = 'force-dynamic'

export function GET() {
  const sitemap = helpKbCanonicalUrl('/sitemap.xml')
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /helpdesk',
    'Disallow: /search',
    'Disallow: /api/',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n')
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
