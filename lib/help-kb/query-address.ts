import type { HelpKbCategory, HelpKbQuery } from '@/lib/help-kb/types'

type QueryItem = { slug: string; urlSlug?: string; translations?: HelpKbCategory['translations'] }
export type HelpKbQueryCatalog = { categories: QueryItem[]; types: QueryItem[]; tags: QueryItem[] }

function mapQuery(
  query: HelpKbQuery,
  catalog: HelpKbQueryCatalog,
  map: (value: string, items: QueryItem[]) => string,
): HelpKbQuery {
  return {
    ...query,
    categories: [...new Set(query.categories.map((value) => map(value, catalog.categories)))],
    type: query.type && map(query.type, catalog.types),
    tag: query.tag && map(query.tag, catalog.tags),
  }
}

/** Addresses from a link, in any language, become the permanent IDs articles use. */
export function resolveHelpKbQuery(query: HelpKbQuery, catalog: HelpKbQueryCatalog): HelpKbQuery {
  return mapQuery(query, catalog, (value, items) => {
    const item =
      items.find((entry) => entry.urlSlug === value) ??
      items.find((entry) => entry.slug === value) ??
      items.find((entry) => Object.values(entry.translations ?? {}).some((language) => language?.slug === value))
    return item?.slug ?? value
  })
}

/** The reverse, for links in the language of `catalog`. */
export function addressHelpKbQuery(query: HelpKbQuery, catalog: HelpKbQueryCatalog): HelpKbQuery {
  return mapQuery(query, catalog, (value, items) => items.find((entry) => entry.slug === value)?.urlSlug ?? value)
}
