/**
 * Old or commonly typed addresses → the page that really holds this content (public paths, without the language).
 * next.config.ts turns these into permanent redirects; links and the sitemap use the new address directly.
 */
export const MOVED_PATHS: Record<string, string> = {
  '/case-studies': '/case-study',
  '/rfq': '/quotation',
  // The same article was published twice, once with a typing error in its address.
  '/blog/the-changing-aace-of-digital-advertising': '/blog/the-changing-face-of-digital-advertising',
}
