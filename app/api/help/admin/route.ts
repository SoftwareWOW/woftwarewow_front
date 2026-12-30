import { isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import { deleteHelpArticle } from '@/lib/help-kb/delete-article'
import { normalizeHelpDivisionId } from '@/lib/help-kb/divisions'
import {
  deleteHelpKbItem,
  listHelpKbArticleTypes,
  listHelpKbCategories,
  listHelpKbTags,
  upsertHelpKbArticleMeta,
  upsertHelpKbArticleType,
  upsertHelpKbCategory,
  upsertHelpKbTag,
} from '@/lib/help-kb/store'
import { syncHelpArticleFrontmatter } from '@/lib/help-kb/sync-frontmatter'
import { withHelpIndexNow } from '@/lib/indexnow/help-center'
import type { HelpKbArticleMeta, HelpKbArticleType, HelpKbCategory, HelpKbTag } from '@/lib/help-kb/types'

const DELETE_ITEM_KINDS = {
  'delete-category': 'categories',
  'delete-tag': 'tags',
  'delete-type': 'articleTypes',
} as const

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  if (!isHelpKbAdmin(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const [categories, tags, articleTypes] = await Promise.all([
    listHelpKbCategories({ includeInactive: true }),
    listHelpKbTags({ includeInactive: true }),
    listHelpKbArticleTypes({ includeInactive: true }),
  ])
  return Response.json({ categories, tags, articleTypes })
}

export const POST = withHelpIndexNow(async function saveHelpCenter(request: Request) {
  if (!isHelpKbAdmin(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const payload = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const action = typeof payload?.action === 'string' ? payload.action : ''

  try {
    if (action === 'upsert-category') {
      await upsertHelpKbCategory(payload?.category as HelpKbCategory)
      return Response.json({ ok: true })
    }
    if (action === 'upsert-tag') {
      await upsertHelpKbTag(payload?.tag as HelpKbTag)
      return Response.json({ ok: true })
    }
    if (action === 'upsert-type') {
      await upsertHelpKbArticleType(payload?.articleType as HelpKbArticleType)
      return Response.json({ ok: true })
    }
    if (action === 'upsert-article-meta') {
      const meta = payload?.meta as HelpKbArticleMeta
      const path = typeof payload?.path === 'string' ? payload.path : ''
      const divisions = (meta.divisions ?? [])
        .map((item) => normalizeHelpDivisionId(item))
        .filter((item): item is string => Boolean(item))
      const next = { ...meta, divisions }
      await upsertHelpKbArticleMeta(next)
      if (path) await syncHelpArticleFrontmatter(path, next)
      return Response.json({ ok: true })
    }
    if (action === 'delete-article') {
      const slug = typeof payload?.slug === 'string' ? payload.slug : ''
      return Response.json({ ok: true, ...(await deleteHelpArticle(slug)) })
    }
    if (action === 'delete-category' || action === 'delete-tag' || action === 'delete-type') {
      await deleteHelpKbItem(DELETE_ITEM_KINDS[action], typeof payload?.slug === 'string' ? payload.slug : '')
      return Response.json({ ok: true })
    }
    return Response.json({ error: 'Unknown action' }, { status: 400 })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Save failed' },
      { status: 400 },
    )
  }
})
