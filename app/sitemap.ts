import { languageAlternates } from '@/lib/seo/localized-alternates'
import { getSitemapPages } from '@/lib/seo/sitemap-entries'
import { localizedUrl } from '@/lib/seo/site-url'
import type { MetadataRoute } from 'next'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getSitemapPages()

  return pages.flatMap((page) =>
    page.locales.map((locale) => ({
      url: localizedUrl(locale, page.path),
      ...(page.lastModified ? { lastModified: page.lastModified } : {}),
      ...(page.locales.length > 1 ? { alternates: { languages: languageAlternates(page.path) } } : {}),
    })),
  )
}
