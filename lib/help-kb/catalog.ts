import { listHelpDivisions } from '@/lib/help-kb/divisions'
import {
  listHelpKbArticleTypes,
  listHelpKbCategories,
  listHelpKbTags,
} from '@/lib/help-kb/store'
import type { HelpKbArticleType, HelpKbBrand, HelpKbCategory, HelpKbTag } from '@/lib/help-kb/types'

export async function loadHelpKbBrands(): Promise<HelpKbBrand[]> {
  return listHelpDivisions()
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
