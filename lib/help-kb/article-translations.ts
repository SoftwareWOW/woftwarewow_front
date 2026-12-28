import type { Locale } from '@/i18n/config'
import { isHelpLocale, slugifyLocalized } from '@/lib/help-kb/locale'
import {
  getHelpKbPool,
  helpKbUsesPostgres,
  readLocalStore,
  readyHelpKbStore,
  writeLocalStore,
} from '@/lib/help-kb/store'
import type { HelpKbArticleTranslation, HelpKbStatus } from '@/lib/help-kb/types'

/** First parts of an address that belong to other Help Center pages. */
const RESERVED = new Set(['search', 'changelog', 'roadmap', 'c'])

type Row = {
  article_slug: string
  locale: string
  slug: string
  title: string
  description: string
  body: string
  seo_title: string | null
  seo_description: string | null
  status: HelpKbStatus
  created_at: Date | string
  updated_at: Date | string
}

const iso = (value: Date | string) => new Date(value).toISOString()

function mapRow(row: Row): HelpKbArticleTranslation {
  return {
    articleSlug: row.article_slug,
    locale: row.locale as Locale,
    slug: row.slug,
    title: row.title,
    description: row.description,
    body: row.body,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    status: row.status,
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
  }
}

export async function listHelpKbArticleTranslations(): Promise<HelpKbArticleTranslation[]> {
  await readyHelpKbStore()
  const all = helpKbUsesPostgres()
    ? (await getHelpKbPool().query<Row>(`SELECT * FROM helpwell_host_kb_article_translations`)).rows.map(mapRow)
    : (await readLocalStore()).articleTranslations
  // A language removed from the site keeps its rows, but they are not used.
  return all.filter((item) => isHelpLocale(item.locale))
}

export async function getHelpKbArticleTranslation(
  articleSlug: string,
  locale: Locale,
): Promise<HelpKbArticleTranslation | null> {
  const all = await listHelpKbArticleTranslations()
  return all.find((item) => item.articleSlug === articleSlug && item.locale === locale) ?? null
}

/** Clean an address, keeping `/` between its parts. */
export function translationSlug(value: string): string {
  return value.split('/').map(slugifyLocalized).filter(Boolean).join('/')
}

export type HelpKbArticleTranslationInput = Omit<HelpKbArticleTranslation, 'createdAt' | 'updatedAt'>

/** Save one language of an article. `articleSlugs` are the addresses English articles already use. */
export async function saveHelpKbArticleTranslation(
  input: HelpKbArticleTranslationInput,
  articleSlugs: string[],
): Promise<HelpKbArticleTranslation> {
  const title = input.title.trim()
  if (!title) throw new Error('Give this language version a title.')
  const slug = translationSlug(input.slug || title)
  if (!slug) throw new Error('Use at least one letter or number (A–Z, 0–9) in the address.')
  if (RESERVED.has(slug.split('/')[0]!)) throw new Error('This address is used by another Help Center page.')
  if (input.status === 'published' && !input.body.trim()) {
    throw new Error('Write the article text before you publish it.')
  }
  const all = await listHelpKbArticleTranslations()
  const taken =
    all.some((item) => item.locale === input.locale && item.slug === slug && item.articleSlug !== input.articleSlug) ||
    articleSlugs.some((item) => item === slug && item !== input.articleSlug)
  if (taken) throw new Error('Another article already uses this address. Choose a different one.')

  const now = new Date().toISOString()
  const existing = all.find((item) => item.articleSlug === input.articleSlug && item.locale === input.locale)
  const next: HelpKbArticleTranslation = {
    articleSlug: input.articleSlug,
    locale: input.locale,
    slug,
    title,
    description: input.description.trim(),
    body: input.body,
    seoTitle: input.seoTitle?.trim() || null,
    seoDescription: input.seoDescription?.trim() || null,
    status: input.status,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  }

  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.articleTranslations = [
      ...store.articleTranslations.filter(
        (item) => !(item.articleSlug === next.articleSlug && item.locale === next.locale),
      ),
      next,
    ]
    await writeLocalStore(store)
    return next
  }

  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_article_translations
      (article_slug, locale, slug, title, description, body, seo_title, seo_description, status, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
     ON CONFLICT (article_slug, locale) DO UPDATE SET
       slug = EXCLUDED.slug,
       title = EXCLUDED.title,
       description = EXCLUDED.description,
       body = EXCLUDED.body,
       seo_title = EXCLUDED.seo_title,
       seo_description = EXCLUDED.seo_description,
       status = EXCLUDED.status,
       updated_at = NOW()`,
    [
      next.articleSlug,
      next.locale,
      next.slug,
      next.title,
      next.description,
      next.body,
      next.seoTitle,
      next.seoDescription,
      next.status,
    ],
  )
  return next
}

export async function deleteHelpKbArticleTranslations(articleSlug: string): Promise<void> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.articleTranslations = store.articleTranslations.filter((item) => item.articleSlug !== articleSlug)
    await writeLocalStore(store)
    return
  }
  await getHelpKbPool().query(`DELETE FROM helpwell_host_kb_article_translations WHERE article_slug = $1`, [
    articleSlug,
  ])
}
