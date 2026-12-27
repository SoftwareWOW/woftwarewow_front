import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import matter from 'gray-matter'

import { getHelpKbRuntime } from '@/lib/help-kb/runtime'
import type { HelpKbArticleMeta } from '@/lib/help-kb/types'
import {
  helpwellUsesPostgresContent,
  writeArticleToPostgres,
} from '@/lib/helpwell-content-source'

/** Keep HelpWell markdown front matter aligned with admin metadata without rewriting the body. */
export async function syncHelpArticleFrontmatter(
  path: string,
  meta: HelpKbArticleMeta,
): Promise<void> {
  const { content } = await getHelpKbRuntime()
  const source = await content.readText(path)
  if (!source) return

  const parsed = matter(source)
  const data = { ...parsed.data } as Record<string, unknown>
  data.categories = meta.categories
  data.category = meta.categories[0] ?? data.category
  data.brands = meta.divisions
  // A separate copy: one shared array is written as a YAML alias, which HelpWell cannot read.
  data.divisions = [...meta.divisions]
  data.tags = meta.tags
  data.articleType = meta.articleType
  data.related = meta.related
  data.featured = meta.featured
  data.language = meta.language
  data.visibility = meta.visibility
  if (meta.seoTitle) data.seoTitle = meta.seoTitle
  if (meta.seoDescription) data.seoDescription = meta.seoDescription
  data.updated = new Date().toISOString().slice(0, 10)

  const markdown = matter.stringify(parsed.content.replace(/^\n/, ''), data)
  const usePostgres =
    helpwellUsesPostgresContent() &&
    (process.env.NODE_ENV === 'production' ||
      process.env.VERCEL === '1' ||
      process.env.HELPWELL_FORCE_NEON === '1')
  if (usePostgres) {
    await writeArticleToPostgres(path, markdown)
    return
  }
  if (content.write) {
    await content.write(path, markdown)
    return
  }
  const file = join(process.cwd(), 'docs', path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, markdown, 'utf8')
}
