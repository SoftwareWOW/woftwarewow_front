/**
 * Which `/{locale}/…` addresses must stay out of search engines.
 * Relative imports only: next.config.ts reads this file too.
 */

/** Pages that came with the purchased theme. They are reachable but are not WOW content. */
const THEME_DEMO_PATHS = [
  ...Array.from({ length: 24 }, (_, index) => `/home-${String(index + 2).padStart(2, '0')}`),
  '/about-02',
  '/agency-projects',
  '/ai-solutions',
  '/app-development',
  '/business-solutions',
  '/career-02',
  '/communication-agency',
  '/copy-write-agency',
  '/creative-agency',
  '/design-agency',
  '/digital-agency',
  '/event-planner',
  '/flim-making',
  '/insurance-agency',
  '/law-firm-agency',
  '/management-consulting',
  '/marketing/blog',
  '/marketing/project',
  '/personal-projects',
  '/photography-studio',
  '/portfolio-agency',
  '/seo-agency',
  '/seo-blog',
  '/service-agency',
  '/social-media-marketing',
  '/startup-agency',
  '/strategic-branding',
  '/travel-agency',
  '/video-photography',
]

/** Private or unfinished pages. */
const PRIVATE_PATHS = ['/changelog', '/clientportal', '/password']

/** Still shows the theme's sample text and prices. Remove from here once real pricing is published. */
const PLACEHOLDER_PATHS = ['/pricing']

/** `/services` is a real page, but `/services/{slug}` renders theme demo articles. */
const DEMO_CHILDREN_ONLY = ['/services']

const NOINDEX_PATHS = [...THEME_DEMO_PATHS, ...PRIVATE_PATHS, ...PLACEHOLDER_PATHS]

export const NOINDEX_VALUE = 'noindex, nofollow'

export function isIndexablePath(path: string): boolean {
  const under = (base: string) => path === base || path.startsWith(`${base}/`)
  if (NOINDEX_PATHS.some(under)) return false
  return !DEMO_CHILDREN_ONLY.some((base) => path.startsWith(`${base}/`))
}

/** `X-Robots-Tag` rules for next.config.ts, so the theme files themselves stay untouched. */
export function getNoindexHeaders() {
  const headers = [{ key: 'X-Robots-Tag', value: NOINDEX_VALUE }]
  return [
    ...NOINDEX_PATHS.map((path) => ({ source: `/:locale(en-US|fr-CA)${path}/:rest*`, headers })),
    ...DEMO_CHILDREN_ONLY.map((path) => ({ source: `/:locale(en-US|fr-CA)${path}/:rest+`, headers })),
    { source: '/admin/:rest*', headers },
    { source: '/helpdesk/:rest*', headers },
    { source: '/api/:rest*', headers },
  ]
}
