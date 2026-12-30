import { HELP_ORIGIN, MAIN_ORIGIN, submittableUrls } from '@/lib/indexnow/urls'

async function readSitemap(origin: string): Promise<string[]> {
  try {
    const response = await fetch(`${origin}/sitemap.xml`, { cache: 'no-store', signal: AbortSignal.timeout(6_000) })
    if (!response.ok) return []
    const xml = await response.text()
    return submittableUrls([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(/&amp;/g, '&')))
  } catch (error) {
    console.warn(`[indexnow] ${origin}/sitemap.xml could not be read:`, error instanceof Error ? error.message : error)
    return []
  }
}

/** The addresses the live sitemaps name right now. */
export async function publicUrls(sites: 'main' | 'all' = 'main'): Promise<string[]> {
  return (await Promise.all([readSitemap(MAIN_ORIGIN), ...(sites === 'all' ? [readSitemap(HELP_ORIGIN)] : [])])).flat()
}
