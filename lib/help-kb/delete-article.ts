import { syncContent } from '@helpwell/core/search'

import { deleteHelpKbArticleTranslations } from '@/lib/help-kb/article-translations'
import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import { getHelpKbRuntime } from '@/lib/help-kb/runtime'
import { deleteHelpKbArticleMeta } from '@/lib/help-kb/store'

/**
 * Remove an article, its Help Center settings and its search entry.
 * Uploaded files stay on the media server: another article may use them.
 */
export async function deleteHelpArticle(slug: string): Promise<{ searchUpdated: boolean }> {
  const articles = await loadHelpKbArticles({ includeDrafts: true, includePrivate: true })
  const article = articles.find((item) => item.slug === slug)
  if (!article) throw new Error('This article no longer exists. Refresh the page.')

  const { db, content } = await getHelpKbRuntime()
  if (!content.remove) throw new Error('Articles cannot be deleted from this storage.')
  await content.remove(article.path)

  // The article is gone from here on, so a cleanup problem is logged, never reported as a failed delete.
  try {
    await deleteHelpKbArticleMeta(article.slug)
    await deleteHelpKbArticleTranslations(article.slug)
  } catch (error) {
    console.error('[helpwell] Article deleted, but its saved settings were not removed.', error)
  }

  try {
    await syncContent(db, content, {
      media: { apiPath: '/api/helpwell', screenshots: '_screenshots' },
      // Without this, HelpWell ignores a sync that finds nothing, and the last article would stay in search.
      allowEmpty: articles.length === 1,
    })
    return { searchUpdated: true }
  } catch (error) {
    console.error('[helpwell] Article deleted, but the search index was not updated.', error)
    return { searchUpdated: false }
  }
}
