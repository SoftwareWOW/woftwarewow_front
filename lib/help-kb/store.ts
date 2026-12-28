import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import pg from 'pg'

import { isPostgresUrl, toNeonDirectUrl } from '@/lib/helpdesk-pool'
import { slugifyHelpValue } from '@/lib/help-kb/frontmatter'
import {
  HELP_KB_SEED_ARTICLE_TYPES,
  HELP_KB_SEED_CATEGORIES,
  HELP_KB_SEED_TAGS,
} from '@/lib/help-kb/seed'
import { defaultLocale, type Locale } from '@/i18n/config'
import { isHelpLocale, slugifyLocalized } from '@/lib/help-kb/locale'
import type {
  HelpKbArticleMeta,
  HelpKbArticleTranslation,
  HelpKbArticleType,
  HelpKbCategory,
  HelpKbItemTranslations,
  HelpKbTag,
  HelpKbVisibility,
} from '@/lib/help-kb/types'

/** Deleted items stay as marked rows, so the starter lists are not added again and articles can skip them. */
type Deletable<T> = T & { isDeleted?: boolean }

export type HelpKbItemKind = 'categories' | 'tags' | 'articleTypes'

const ITEM_TABLES: Record<HelpKbItemKind, string> = {
  categories: 'helpwell_host_kb_categories',
  tags: 'helpwell_host_kb_tags',
  articleTypes: 'helpwell_host_kb_article_types',
}

type LocalStore = {
  categories: Deletable<HelpKbCategory>[]
  tags: Deletable<HelpKbTag>[]
  articleTypes: Deletable<HelpKbArticleType>[]
  articleMeta: Record<string, HelpKbArticleMeta>
  itemTranslations: Record<HelpKbItemKind, Record<string, HelpKbItemTranslations>>
  articleTranslations: HelpKbArticleTranslation[]
  feedback: Array<{ slug: string; value: 'yes' | 'no'; createdAt: string }>
  searchLog: Array<{ query: string; resultsCount: number; createdAt: string }>
}

// These outlive a code change in `next dev`. Raise the V number when the stored data or tables change shape,
// so a server that is already running loads them again.
const cache = globalThis as typeof globalThis & {
  helpKbPool?: pg.Pool
  helpKbReadyV2?: Promise<void>
  helpKbLocalV2?: LocalStore
}

function helpwellDatabaseUrl(): string {
  return process.env.HELPWELL_DATABASE_URL?.trim() || ''
}

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === 'production' || process.env.VERCEL === '1'
}

/** Use Neon whenever HelpWell itself would use Neon. */
export function helpKbUsesPostgres(): boolean {
  const url = helpwellDatabaseUrl()
  if (!isPostgresUrl(url)) return false
  return isProductionRuntime() || process.env.HELPWELL_FORCE_NEON === '1'
}

export function getHelpKbPool(): pg.Pool {
  const raw = helpwellDatabaseUrl()
  if (!isPostgresUrl(raw)) {
    throw new Error('HELPWELL_DATABASE_URL must be a postgres:// URL for Help Center metadata.')
  }
  const url = toNeonDirectUrl(raw)
  if (!cache.helpKbPool) {
    cache.helpKbPool = new pg.Pool({
      connectionString: url,
      max: 4,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 30_000,
      ssl:
        url.includes('sslmode=require') || url.includes('neon.tech')
          ? { rejectUnauthorized: false }
          : undefined,
    })
    cache.helpKbPool.on('error', () => {})
  }
  return cache.helpKbPool
}

function localStorePath(): string {
  return join(process.cwd(), 'helpwell', 'data', 'help-kb-store.json')
}

function emptyLocalStore(): LocalStore {
  return {
    categories: HELP_KB_SEED_CATEGORIES.map((item) => ({ ...item })),
    tags: HELP_KB_SEED_TAGS.map((item) => ({ ...item })),
    articleTypes: HELP_KB_SEED_ARTICLE_TYPES.map((item) => ({ ...item })),
    articleMeta: {},
    itemTranslations: { categories: {}, tags: {}, articleTypes: {} },
    articleTranslations: [],
    feedback: [],
    searchLog: [],
  }
}

export async function readLocalStore(): Promise<LocalStore> {
  if (cache.helpKbLocalV2) return cache.helpKbLocalV2
  try {
    const raw = await readFile(localStorePath(), 'utf8')
    const parsed = JSON.parse(raw) as Partial<LocalStore>
    cache.helpKbLocalV2 = {
      ...emptyLocalStore(),
      ...parsed,
      categories: parsed.categories?.length ? parsed.categories : emptyLocalStore().categories,
      tags: parsed.tags?.length ? parsed.tags : emptyLocalStore().tags,
      articleTypes: parsed.articleTypes?.length
        ? parsed.articleTypes
        : emptyLocalStore().articleTypes,
      articleMeta: parsed.articleMeta ?? {},
      itemTranslations: { ...emptyLocalStore().itemTranslations, ...parsed.itemTranslations },
      articleTranslations: parsed.articleTranslations ?? [],
      feedback: parsed.feedback ?? [],
      searchLog: parsed.searchLog ?? [],
    }
  } catch {
    cache.helpKbLocalV2 = emptyLocalStore()
  }
  return cache.helpKbLocalV2
}

export async function writeLocalStore(store: LocalStore): Promise<void> {
  if (isProductionRuntime()) {
    throw new Error('Help Center metadata cannot be written to the local filesystem in production.')
  }
  cache.helpKbLocalV2 = store
  const file = localStorePath()
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, `${JSON.stringify(store, null, 2)}\n`, 'utf8')
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value) as unknown
      if (Array.isArray(parsed)) return asStringArray(parsed)
    } catch {
      return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  }
  return []
}

async function ensurePostgresSchema(pool: pg.Pool): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_categories (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'book-open',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_tags (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_article_types (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  for (const table of Object.values(ITEM_TABLES)) {
    await pool.query(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN NOT NULL DEFAULT FALSE`)
  }
  await pool.query(
    `ALTER TABLE helpwell_host_kb_article_types ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT ''`,
  )
  // The tables above and the article files hold English. Other languages are rows here, so a new one needs no change.
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_item_translations (
      kind TEXT NOT NULL,
      item_slug TEXT NOT NULL,
      locale TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (kind, item_slug, locale)
    )
  `)
  await pool.query(
    `CREATE UNIQUE INDEX IF NOT EXISTS helpwell_host_kb_item_translations_slug_idx
       ON helpwell_host_kb_item_translations (kind, locale, slug) WHERE slug <> ''`,
  )
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_article_translations (
      article_slug TEXT NOT NULL,
      locale TEXT NOT NULL,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      seo_title TEXT,
      seo_description TEXT,
      status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (article_slug, locale)
    )
  `)
  await pool.query(
    `CREATE UNIQUE INDEX IF NOT EXISTS helpwell_host_kb_article_translations_slug_idx
       ON helpwell_host_kb_article_translations (locale, slug)`,
  )
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_article_meta (
      slug TEXT PRIMARY KEY,
      categories JSONB NOT NULL DEFAULT '[]'::jsonb,
      divisions JSONB NOT NULL DEFAULT '[]'::jsonb,
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      article_type TEXT,
      related JSONB NOT NULL DEFAULT '[]'::jsonb,
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      language TEXT NOT NULL DEFAULT 'en',
      visibility TEXT NOT NULL DEFAULT 'public'
        CHECK (visibility IN ('public', 'private')),
      seo_title TEXT,
      seo_description TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_feedback (
      id BIGSERIAL PRIMARY KEY,
      slug TEXT NOT NULL,
      value TEXT NOT NULL CHECK (value IN ('yes', 'no')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS helpwell_host_kb_search_log (
      id BIGSERIAL PRIMARY KEY,
      query TEXT NOT NULL,
      results_count INTEGER NOT NULL DEFAULT 0,
      filters JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)
  await pool.query(
    `CREATE INDEX IF NOT EXISTS helpwell_host_kb_feedback_slug_idx ON helpwell_host_kb_feedback (slug)`,
  )
  await pool.query(
    `CREATE INDEX IF NOT EXISTS helpwell_host_kb_search_log_created_idx ON helpwell_host_kb_search_log (created_at DESC)`,
  )

  try {
    await pool.query(`CREATE EXTENSION IF NOT EXISTS pg_trgm`)
  } catch {
    // Optional typo-tolerant index; keyword search still works without it.
  }

  const categoryCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM helpwell_host_kb_categories`,
  )
  if (Number(categoryCount.rows[0]?.count ?? 0) === 0) {
    for (const category of HELP_KB_SEED_CATEGORIES) {
      await pool.query(
        `INSERT INTO helpwell_host_kb_categories
          (slug, name, description, icon, sort_order, is_active)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (slug) DO NOTHING`,
        [
          category.slug,
          category.name,
          category.description,
          category.icon,
          category.order,
          category.isActive,
        ],
      )
    }
  }

  const typeCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM helpwell_host_kb_article_types`,
  )
  if (Number(typeCount.rows[0]?.count ?? 0) === 0) {
    for (const articleType of HELP_KB_SEED_ARTICLE_TYPES) {
      await pool.query(
        `INSERT INTO helpwell_host_kb_article_types (slug, name, sort_order, is_active)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (slug) DO NOTHING`,
        [articleType.slug, articleType.name, articleType.order, articleType.isActive],
      )
    }
  }

  const tagCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM helpwell_host_kb_tags`,
  )
  if (Number(tagCount.rows[0]?.count ?? 0) === 0) {
    for (const tag of HELP_KB_SEED_TAGS) {
      await pool.query(
        `INSERT INTO helpwell_host_kb_tags (slug, name, is_active)
         VALUES ($1, $2, $3)
         ON CONFLICT (slug) DO NOTHING`,
        [tag.slug, tag.name, tag.isActive],
      )
    }
  }
}

export async function readyHelpKbStore(): Promise<void> {
  if (!helpKbUsesPostgres()) {
    await readLocalStore()
    return
  }
  cache.helpKbReadyV2 ??= (async () => {
    await ensurePostgresSchema(getHelpKbPool())
  })().catch((error: unknown) => {
    cache.helpKbReadyV2 = undefined
    throw error
  })
  await cache.helpKbReadyV2
}

/** Every language's texts for one kind of item, by item. */
async function readItemTranslations(kind: HelpKbItemKind): Promise<Record<string, HelpKbItemTranslations>> {
  if (!helpKbUsesPostgres()) return (await readLocalStore()).itemTranslations[kind]
  const result = await getHelpKbPool().query<{
    item_slug: string
    locale: string
    name: string
    description: string
    slug: string
  }>(
    `SELECT item_slug, locale, name, description, slug FROM helpwell_host_kb_item_translations WHERE kind = $1`,
    [kind],
  )
  const all: Record<string, HelpKbItemTranslations> = {}
  for (const row of result.rows) {
    if (!isHelpLocale(row.locale)) continue
    all[row.item_slug] = {
      ...all[row.item_slug],
      [row.locale]: { name: row.name, description: row.description, slug: row.slug },
    }
  }
  return all
}

async function withTranslations<T extends { slug: string }>(kind: HelpKbItemKind, items: T[]) {
  const translations = await readItemTranslations(kind)
  return items.map((item) => ({ ...item, translations: translations[item.slug] ?? {} }))
}

/** Clean the submitted languages and refuse an address another item uses. Runs before anything is saved. */
async function checkItemTranslations(
  kind: HelpKbItemKind,
  itemSlug: string,
  input: HelpKbItemTranslations | undefined,
): Promise<HelpKbItemTranslations | null> {
  if (!input) return null
  const [existing, deleted] = await Promise.all([readItemTranslations(kind), listDeletedHelpKbSlugs()])
  const items =
    kind === 'categories'
      ? await listHelpKbCategories({ includeInactive: true })
      : kind === 'tags'
        ? await listHelpKbTags({ includeInactive: true })
        : await listHelpKbArticleTypes({ includeInactive: true })
  const clean: HelpKbItemTranslations = {}
  for (const [locale, value] of Object.entries(input)) {
    if (!isHelpLocale(locale) || !value) continue
    // English names live on the item itself; only its address can differ from the permanent ID.
    const name = locale === defaultLocale ? '' : String(value.name ?? '').trim()
    const description = locale === defaultLocale ? '' : String(value.description ?? '').trim()
    let slug = slugifyLocalized(String(value.slug ?? '')) || slugifyLocalized(name)
    if (slug === itemSlug) slug = ''
    const taken =
      slug &&
      (items.some((item) => item.slug === slug && item.slug !== itemSlug) ||
        Object.entries(existing).some(
          ([other, languages]) =>
            other !== itemSlug && !deleted[kind].has(other) && languages[locale as Locale]?.slug === slug,
        ))
    if (taken) throw new Error(`The address “${slug}” is already used. Choose a different one.`)
    clean[locale] = { name, description, slug }
  }
  return clean
}

async function saveItemTranslations(
  kind: HelpKbItemKind,
  itemSlug: string,
  translations: HelpKbItemTranslations | null,
): Promise<void> {
  if (!translations) return
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.itemTranslations[kind][itemSlug] = { ...store.itemTranslations[kind][itemSlug], ...translations }
    await writeLocalStore(store)
    return
  }
  for (const [locale, value] of Object.entries(translations)) {
    await getHelpKbPool().query(
      `INSERT INTO helpwell_host_kb_item_translations (kind, item_slug, locale, name, description, slug, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())
       ON CONFLICT (kind, item_slug, locale) DO UPDATE SET
         name = EXCLUDED.name,
         description = EXCLUDED.description,
         slug = EXCLUDED.slug,
         updated_at = NOW()`,
      [kind, itemSlug, locale, value.name, value.description, value.slug],
    )
  }
}

async function removeItemTranslations(kind: HelpKbItemKind, itemSlug: string): Promise<void> {
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    delete store.itemTranslations[kind][itemSlug]
    await writeLocalStore(store)
    return
  }
  await getHelpKbPool().query(
    `DELETE FROM helpwell_host_kb_item_translations WHERE kind = $1 AND item_slug = $2`,
    [kind, itemSlug],
  )
}

function mapCategory(row: {
  slug: string
  name: string
  description: string
  icon: string
  sort_order: number
  is_active: boolean
}): HelpKbCategory {
  return {
    slug: row.slug,
    name: row.name,
    description: row.description,
    icon: row.icon,
    order: row.sort_order,
    isActive: row.is_active,
  }
}

export async function listHelpKbCategories(options?: {
  includeInactive?: boolean
}): Promise<HelpKbCategory[]> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    return withTranslations(
      'categories',
      store.categories
        .filter((category) => !category.isDeleted && (options?.includeInactive || category.isActive))
        .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
    )
  }
  const result = await getHelpKbPool().query<{
    slug: string
    name: string
    description: string
    icon: string
    sort_order: number
    is_active: boolean
  }>(
    options?.includeInactive
      ? `SELECT slug, name, description, icon, sort_order, is_active
         FROM helpwell_host_kb_categories
         WHERE is_deleted = FALSE
         ORDER BY sort_order ASC, name ASC`
      : `SELECT slug, name, description, icon, sort_order, is_active
         FROM helpwell_host_kb_categories
         WHERE is_active = TRUE AND is_deleted = FALSE
         ORDER BY sort_order ASC, name ASC`,
  )
  return withTranslations('categories', result.rows.map(mapCategory))
}

export async function upsertHelpKbCategory(input: HelpKbCategory): Promise<void> {
  await readyHelpKbStore()
  const slug = slugifyHelpValue(input.slug || input.name)
  if (!slug) throw new Error('Category slug is required.')
  const translations = await checkItemTranslations('categories', slug, input.translations)
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    const { translations: _languages, urlSlug: _address, ...item } = input
    const next = { ...item, slug }
    const index = store.categories.findIndex((item) => item.slug === slug)
    if (index >= 0) store.categories[index] = next
    else store.categories.push(next)
    await writeLocalStore(store)
    await saveItemTranslations('categories', slug, translations)
    return
  }
  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_categories
      (slug, name, description, icon, sort_order, is_active, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW())
     ON CONFLICT (slug) DO UPDATE SET
       name = EXCLUDED.name,
       description = EXCLUDED.description,
       icon = EXCLUDED.icon,
       sort_order = EXCLUDED.sort_order,
       is_active = EXCLUDED.is_active,
       is_deleted = FALSE,
       updated_at = NOW()`,
    [slug, input.name.trim(), input.description.trim(), input.icon.trim() || 'book-open', input.order, input.isActive],
  )
  await saveItemTranslations('categories', slug, translations)
}

export async function listHelpKbTags(options?: { includeInactive?: boolean }): Promise<HelpKbTag[]> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    return withTranslations(
      'tags',
      store.tags
        .filter((tag) => !tag.isDeleted && (options?.includeInactive || tag.isActive))
        .sort((a, b) => a.name.localeCompare(b.name)),
    )
  }
  const result = await getHelpKbPool().query<{ slug: string; name: string; is_active: boolean }>(
    options?.includeInactive
      ? `SELECT slug, name, is_active FROM helpwell_host_kb_tags WHERE is_deleted = FALSE ORDER BY name ASC`
      : `SELECT slug, name, is_active FROM helpwell_host_kb_tags WHERE is_active = TRUE AND is_deleted = FALSE ORDER BY name ASC`,
  )
  return withTranslations(
    'tags',
    result.rows.map((row) => ({ slug: row.slug, name: row.name, isActive: row.is_active })),
  )
}

export async function upsertHelpKbTag(input: HelpKbTag): Promise<void> {
  await readyHelpKbStore()
  const slug = slugifyHelpValue(input.slug || input.name)
  if (!slug) throw new Error('Tag slug is required.')
  const translations = await checkItemTranslations('tags', slug, input.translations)
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    const next = { slug, name: input.name.trim(), isActive: input.isActive }
    const index = store.tags.findIndex((item) => item.slug === slug)
    if (index >= 0) store.tags[index] = next
    else store.tags.push(next)
    await writeLocalStore(store)
    await saveItemTranslations('tags', slug, translations)
    return
  }
  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_tags (slug, name, is_active, updated_at)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (slug) DO UPDATE SET
       name = EXCLUDED.name,
       is_active = EXCLUDED.is_active,
       is_deleted = FALSE,
       updated_at = NOW()`,
    [slug, input.name.trim(), input.isActive],
  )
  await saveItemTranslations('tags', slug, translations)
}

export async function listHelpKbArticleTypes(options?: {
  includeInactive?: boolean
}): Promise<HelpKbArticleType[]> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    return withTranslations(
      'articleTypes',
      store.articleTypes
        .filter((item) => !item.isDeleted && (options?.includeInactive || item.isActive))
        .map((item) => ({ ...item, description: item.description ?? '' }))
        .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
    )
  }
  const result = await getHelpKbPool().query<{
    slug: string
    name: string
    description: string
    sort_order: number
    is_active: boolean
  }>(
    options?.includeInactive
      ? `SELECT slug, name, description, sort_order, is_active FROM helpwell_host_kb_article_types WHERE is_deleted = FALSE ORDER BY sort_order ASC, name ASC`
      : `SELECT slug, name, description, sort_order, is_active FROM helpwell_host_kb_article_types WHERE is_active = TRUE AND is_deleted = FALSE ORDER BY sort_order ASC, name ASC`,
  )
  return withTranslations(
    'articleTypes',
    result.rows.map((row) => ({
      slug: row.slug,
      name: row.name,
      description: row.description,
      order: row.sort_order,
      isActive: row.is_active,
    })),
  )
}

export async function upsertHelpKbArticleType(input: HelpKbArticleType): Promise<void> {
  await readyHelpKbStore()
  const slug = slugifyHelpValue(input.slug || input.name)
  if (!slug) throw new Error('Article type slug is required.')
  const translations = await checkItemTranslations('articleTypes', slug, input.translations)
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    const { translations: _languages, urlSlug: _address, ...item } = input
    const next = { ...item, slug }
    const index = store.articleTypes.findIndex((item) => item.slug === slug)
    if (index >= 0) store.articleTypes[index] = next
    else store.articleTypes.push(next)
    await writeLocalStore(store)
    await saveItemTranslations('articleTypes', slug, translations)
    return
  }
  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_article_types (slug, name, sort_order, is_active, description, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (slug) DO UPDATE SET
       name = EXCLUDED.name,
       description = EXCLUDED.description,
       sort_order = EXCLUDED.sort_order,
       is_active = EXCLUDED.is_active,
       is_deleted = FALSE,
       updated_at = NOW()`,
    [slug, input.name.trim(), input.order, input.isActive, (input.description ?? '').trim()],
  )
  await saveItemTranslations('articleTypes', slug, translations)
}

export async function deleteHelpKbItem(kind: HelpKbItemKind, slug: string): Promise<void> {
  await readyHelpKbStore()
  let found: boolean
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    const item = store[kind].find((entry) => entry.slug === slug && !entry.isDeleted)
    found = Boolean(item)
    if (item) {
      item.isDeleted = true
      await writeLocalStore(store)
    }
  } else {
    const result = await getHelpKbPool().query(
      `UPDATE ${ITEM_TABLES[kind]} SET is_deleted = TRUE, updated_at = NOW() WHERE slug = $1 AND is_deleted = FALSE`,
      [slug],
    )
    found = Boolean(result.rowCount)
  }
  if (!found) throw new Error('This item no longer exists. Refresh the page.')
  await removeItemTranslations(kind, slug)
}

/** Slugs that articles may still mention but that must not be shown any more. */
export async function listDeletedHelpKbSlugs(): Promise<Record<HelpKbItemKind, Set<string>>> {
  await readyHelpKbStore()
  const deleted = {
    categories: new Set<string>(),
    tags: new Set<string>(),
    articleTypes: new Set<string>(),
  }
  const kinds = Object.keys(ITEM_TABLES) as HelpKbItemKind[]
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    for (const kind of kinds) {
      for (const item of store[kind]) if (item.isDeleted) deleted[kind].add(item.slug)
    }
    return deleted
  }
  const result = await getHelpKbPool().query<{ kind: HelpKbItemKind; slug: string }>(
    kinds
      .map((kind) => `SELECT '${kind}' AS kind, slug FROM ${ITEM_TABLES[kind]} WHERE is_deleted = TRUE`)
      .join(' UNION ALL '),
  )
  for (const row of result.rows) deleted[row.kind].add(row.slug)
  return deleted
}

function mapMeta(row: {
  slug: string
  categories: unknown
  divisions: unknown
  tags: unknown
  article_type: string | null
  related: unknown
  featured: boolean
  language: string
  visibility: string
  seo_title: string | null
  seo_description: string | null
}): HelpKbArticleMeta {
  return {
    slug: row.slug,
    categories: asStringArray(row.categories),
    divisions: asStringArray(row.divisions),
    tags: asStringArray(row.tags),
    articleType: row.article_type,
    related: asStringArray(row.related),
    featured: row.featured,
    language: row.language || 'en',
    visibility: row.visibility === 'private' ? 'private' : 'public',
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  }
}

export async function listHelpKbArticleMeta(): Promise<HelpKbArticleMeta[]> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    return Object.values(store.articleMeta)
  }
  const result = await getHelpKbPool().query<{
    slug: string
    categories: unknown
    divisions: unknown
    tags: unknown
    article_type: string | null
    related: unknown
    featured: boolean
    language: string
    visibility: string
    seo_title: string | null
    seo_description: string | null
  }>(`SELECT * FROM helpwell_host_kb_article_meta`)
  return result.rows.map(mapMeta)
}

export async function getHelpKbArticleMeta(slug: string): Promise<HelpKbArticleMeta | null> {
  const all = await listHelpKbArticleMeta()
  return all.find((item) => item.slug === slug) ?? null
}

export async function upsertHelpKbArticleMeta(input: HelpKbArticleMeta): Promise<void> {
  await readyHelpKbStore()
  const slug = input.slug.trim()
  if (!slug) throw new Error('Article slug is required.')
  const visibility: HelpKbVisibility = input.visibility === 'private' ? 'private' : 'public'
  const meta: HelpKbArticleMeta = {
    slug,
    categories: input.categories.map((item) => slugifyHelpValue(item)).filter(Boolean),
    divisions: input.divisions.map((item) => item.trim()).filter(Boolean),
    tags: input.tags.map((item) => slugifyHelpValue(item)).filter(Boolean),
    articleType: input.articleType ? slugifyHelpValue(input.articleType) : null,
    related: input.related.map((item) => item.trim()).filter(Boolean),
    featured: Boolean(input.featured),
    language: input.language.trim() || 'en',
    visibility,
    seoTitle: input.seoTitle?.trim() || null,
    seoDescription: input.seoDescription?.trim() || null,
  }

  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.articleMeta[slug] = meta
    await writeLocalStore(store)
    return
  }

  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_article_meta
      (slug, categories, divisions, tags, article_type, related, featured, language, visibility, seo_title, seo_description, updated_at)
     VALUES ($1, $2::jsonb, $3::jsonb, $4::jsonb, $5, $6::jsonb, $7, $8, $9, $10, $11, NOW())
     ON CONFLICT (slug) DO UPDATE SET
       categories = EXCLUDED.categories,
       divisions = EXCLUDED.divisions,
       tags = EXCLUDED.tags,
       article_type = EXCLUDED.article_type,
       related = EXCLUDED.related,
       featured = EXCLUDED.featured,
       language = EXCLUDED.language,
       visibility = EXCLUDED.visibility,
       seo_title = EXCLUDED.seo_title,
       seo_description = EXCLUDED.seo_description,
       updated_at = NOW()`,
    [
      meta.slug,
      JSON.stringify(meta.categories),
      JSON.stringify(meta.divisions),
      JSON.stringify(meta.tags),
      meta.articleType,
      JSON.stringify(meta.related),
      meta.featured,
      meta.language,
      meta.visibility,
      meta.seoTitle,
      meta.seoDescription,
    ],
  )
}

export async function deleteHelpKbArticleMeta(slug: string): Promise<void> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    delete store.articleMeta[slug]
    await writeLocalStore(store)
    return
  }
  await getHelpKbPool().query(`DELETE FROM helpwell_host_kb_article_meta WHERE slug = $1`, [slug])
}

export async function recordHelpKbFeedback(slug: string, value: 'yes' | 'no'): Promise<void> {
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.feedback.push({ slug, value, createdAt: new Date().toISOString() })
    await writeLocalStore(store)
    return
  }
  await getHelpKbPool().query(`INSERT INTO helpwell_host_kb_feedback (slug, value) VALUES ($1, $2)`, [
    slug,
    value,
  ])
}

export async function recordHelpKbSearch(input: {
  query: string
  resultsCount: number
  filters?: Record<string, unknown>
}): Promise<void> {
  const query = input.query.trim()
  if (!query) return
  await readyHelpKbStore()
  if (!helpKbUsesPostgres()) {
    const store = await readLocalStore()
    store.searchLog.push({
      query,
      resultsCount: input.resultsCount,
      createdAt: new Date().toISOString(),
    })
    store.searchLog = store.searchLog.slice(-500)
    await writeLocalStore(store)
    return
  }
  await getHelpKbPool().query(
    `INSERT INTO helpwell_host_kb_search_log (query, results_count, filters)
     VALUES ($1, $2, $3::jsonb)`,
    [query, input.resultsCount, JSON.stringify(input.filters ?? {})],
  )
}
