import type { ContentSource } from '@helpwell/core/content'

import { listHelpKbArticleTranslations } from '@/lib/help-kb/article-translations'
import { findHelpKbImagesIn, forgetHelpKbAttachments, type HelpKbAttachment } from '@/lib/help-kb/attachments'
import type { HelpKbArticle } from '@/lib/help-kb/types'
import { deleteStrapiUploadFile } from '@/lib/strapi/upload'

/** `IMG_9800_780b25e2c6` for `…/uploads/IMG_9800_780b25e2c6.webp`. Also matches its smaller sizes. */
function fileStem(url: string): string {
  return (url.split(/[?#]/)[0]!.split('/').pop() ?? '').replace(/\.[A-Za-z0-9]+$/, '')
}

/** Images uploaded in the Help Center that this article shows, in any language. Ask before it is deleted. */
export async function helpArticleImages(article: HelpKbArticle): Promise<HelpKbAttachment[]> {
  const translations = await listHelpKbArticleTranslations()
  const own = translations.filter((item) => item.articleSlug === article.slug)
  return findHelpKbImagesIn([article.body, ...own.map((item) => item.body)].join('\n'))
}

/**
 * Delete a deleted article's images from the media server. An image that another article, draft,
 * language version or the changelog still shows is kept. Returns how many could not be deleted.
 */
export async function deleteHelpArticleImages(
  images: HelpKbAttachment[],
  deleted: HelpKbArticle,
  others: HelpKbArticle[],
  content: ContentSource,
): Promise<number> {
  if (!images.length) return 0

  // Any failure here stops the cleanup: without the full picture, nothing may be deleted.
  const [translations, files] = await Promise.all([listHelpKbArticleTranslations(), content.list()])
  const articlePaths = new Set([deleted.path, ...others.map((item) => item.path)])
  const otherPages = await Promise.all(
    files
      .filter((file) => /\.mdx?$/i.test(file.path) && !articlePaths.has(file.path))
      .map((file) => content.readText(file.path)),
  )
  const inUse = [
    ...others.map((item) => item.body),
    ...translations.filter((item) => item.articleSlug !== deleted.slug).map((item) => item.body),
    ...otherPages,
  ].join('\n')

  const unused = images.filter((image) => {
    const stem = fileStem(image.url)
    return stem && !inUse.includes(stem)
  })
  const results = await Promise.allSettled(unused.map((image) => deleteStrapiUploadFile(image.strapiFileId, image.url)))
  const deletedIds = unused.filter((_, i) => results[i]!.status === 'fulfilled').map((image) => image.strapiFileId)
  if (deletedIds.length) await forgetHelpKbAttachments(deletedIds)

  const failed = results.filter((result) => result.status === 'rejected')
  for (const { reason } of failed) console.error('[helpwell] Article deleted, but an image was not.', reason)
  return failed.length
}
