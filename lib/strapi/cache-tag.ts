/**
 * Cache tag of one Strapi content type. Strapi names a type `superagency-blog-post` in webhooks and
 * `superagency-blog-posts` in addresses; both give the same tag.
 */
export function strapiCacheTag(typeOrPath: string): string {
  const name = typeOrPath.split(/[/?]/)[0]
  return `strapi:${name.replace(/ies$/, 'y').replace(/s$/, '')}`
}
