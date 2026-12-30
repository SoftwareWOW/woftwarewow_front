import { after } from 'next/server'
import { locales } from '@/i18n/config'
import { isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import { loadPublicHelpArticles } from '@/lib/help-kb/articles'
import { isTestHelpArticle } from '@/lib/help-kb/types'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'
import { indexNowEnabled, notifyIndexNow } from '@/lib/indexnow/notify'

/** Public articles only: drafts, private articles and test entries are not in this list. */
async function snapshot(): Promise<Map<string, string>> {
  const pages = new Map<string, string>()
  for (const locale of locales) {
    for (const article of await loadPublicHelpArticles(locale)) {
      if (article.contentLocale !== locale || isTestHelpArticle(article)) continue
      const { title, description, body, seoTitle, seoDescription } = article
      pages.set(helpKbCanonicalUrl(article.urlSlug, locale), JSON.stringify([title, description, body, seoTitle, seoDescription]))
    }
  }
  return pages
}

/** Wraps the routes that save Help Center articles: after a successful save, the public pages that differ are sent. */
export function withHelpIndexNow(handler: (request: Request) => Promise<Response>) {
  return async (request: Request): Promise<Response> => {
    // The same routes serve visitors (search, chat). Only signed-in admins can change an article.
    if (!indexNowEnabled() || !isHelpKbAdmin(request)) return handler(request)
    const before = await snapshot().catch((error: unknown) => {
      console.error('[indexnow] Help Center articles could not be read:', error)
      return null
    })
    const response = await handler(request)
    // The article editor answers a successful save with a redirect.
    if (before && response.status < 400) {
      after(async () => {
        try {
          const now = await snapshot()
          const changed = [...new Set([...before.keys(), ...now.keys()])].filter((url) => before.get(url) !== now.get(url))
          if (changed.length) await notifyIndexNow({ changed, wasPublic: before.keys() })
        } catch (error) {
          console.error('[indexnow] Help Center change not sent:', error)
        }
      })
    }
    return response
  }
}
