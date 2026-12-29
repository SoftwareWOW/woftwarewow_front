import { exploreDivisions } from '@/components/wow/footer/footer-tab-data'
import { defaultLocale } from '@/i18n/config'
import { getSiteUrl, localizedUrl } from '@/lib/seo/site-url'

/** Optional summary for AI tools (llmstxt.org). No search engine promises to use it; robots.txt and the sitemap matter more. */
export function GET() {
  const siteUrl = getSiteUrl()
  const page = (path: string) => localizedUrl(defaultLocale, path)

  const lines = [
    '# WOW Superagency',
    '',
    '> Integrated technology, marketing, design, AI, and growth services for small and mid-sized businesses, delivered by eleven specialised divisions with one point of contact.',
    '',
    `The site is published in English (${siteUrl}/en-US) and Canadian French (${siteUrl}/fr-CA).`,
    '',
    '## Key pages',
    `- [Home](${page('/')})`,
    `- [About](${page('/about')})`,
    `- [Services](${page('/services')})`,
    `- [Case studies](${page('/case-study')})`,
    `- [Blog](${page('/blog')})`,
    `- [FAQ](${page('/faq')})`,
    `- [Request a quotation](${page('/quotation')})`,
    `- [Contact](${page('/contact')})`,
    '',
    '## Divisions',
    ...exploreDivisions.map((division) => `- [${division.title}](${page(division.href)}): ${division.subtitle}`),
    '',
    '## Help',
    '- [Help Center](https://help.wow.onl): guides and answers',
    '- [Customer support](https://support.wow.onl): open and follow support tickets',
    '',
    '## Machine-readable',
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    `- [Robots](${siteUrl}/robots.txt)`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  })
}
