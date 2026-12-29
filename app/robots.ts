import { getSiteUrl } from '@/lib/seo/site-url'
import type { MetadataRoute } from 'next'

/**
 * Pages that must not appear in search but can be opened (theme demos, placeholders) are not listed here:
 * a crawler has to be able to read their `noindex`. Named crawlers follow only their own group, so each group
 * repeats the private paths.
 */
const PRIVATE = ['/api/', '/admin', '/helpdesk', '/en-US/clientportal', '/fr-CA/clientportal']

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      // ChatGPT search results. Separate from GPTBot (model training), whose access is a company decision.
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: PRIVATE },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
