import type { Locale } from '@/i18n/config'
import { listHelpDivisions } from '@/lib/help-kb/divisions'
import {
  listHelpKbArticleTypes,
  listHelpKbCategories,
  listHelpKbTags,
} from '@/lib/help-kb/store'
import type { HelpKbArticleType, HelpKbBrand, HelpKbCategory, HelpKbTag } from '@/lib/help-kb/types'

export async function loadHelpKbBrands(locale?: Locale): Promise<HelpKbBrand[]> {
  return listHelpDivisions(locale)
}

export async function loadHelpKbCategories(options?: {
  includeInactive?: boolean
}): Promise<HelpKbCategory[]> {
  return listHelpKbCategories(options)
}

export async function loadHelpKbTags(options?: {
  includeInactive?: boolean
}): Promise<HelpKbTag[]> {
  return listHelpKbTags(options)
}

export async function loadHelpKbArticleTypes(options?: {
  includeInactive?: boolean
}): Promise<HelpKbArticleType[]> {
  return listHelpKbArticleTypes(options)
}

type Localizable = Pick<HelpKbCategory, 'slug' | 'name' | 'translations' | 'urlSlug'> & { description?: string }

/** Names, descriptions and addresses in one language. Anything not translated stays in English. */
export function localizeHelpKbItems<T extends Localizable>(items: T[], locale: Locale): T[] {
  return items.map((item) => {
    const own = item.translations?.[locale]
    const localized = { ...item, name: own?.name || item.name, urlSlug: own?.slug || item.slug }
    if (own?.description) localized.description = own.description
    return localized
  })
}

/** Everything that describes articles, ready to show in one language. */
export async function loadHelpKbCatalog(locale: Locale) {
  const [brands, categories, types, tags] = await Promise.all([
    loadHelpKbBrands(locale),
    listHelpKbCategories(),
    listHelpKbArticleTypes(),
    listHelpKbTags(),
  ])
  return {
    brands,
    categories: localizeHelpKbItems(categories, locale),
    types: localizeHelpKbItems(types, locale),
    tags: localizeHelpKbItems(tags, locale),
  }
}

export function resolveBrandLabel(brands: HelpKbBrand[], id: string): string {
  return brands.find((brand) => brand.id === id || brand.slug === id)?.name ?? id
}

export function resolveCategoryLabel(categories: HelpKbCategory[], slug: string | null): string | null {
  if (!slug) return null
  return categories.find((category) => category.slug === slug)?.name ?? slug
}

export function resolveArticleTypeLabel(
  types: HelpKbArticleType[],
  slug: string | null,
): string | null {
  if (!slug) return null
  return types.find((item) => item.slug === slug)?.name ?? slug
}
