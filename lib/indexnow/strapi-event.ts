import { defaultLocale, type Locale, locales } from '@/i18n/config'
import { type DivisionId, divisionSlugById } from '@/i18n/division-paths'
import { resolveCaseStudySlug } from '@/lib/case-study/slug'
import { localizedUrl } from '@/lib/seo/site-url'
import { strapiCacheTag } from '@/lib/strapi/cache-tag'
import { DIVISION_LANDING_API_SLUG } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { getPageRoute, pageApiId } from '@/lib/strapi/page-registry'

export type StrapiEvent = { event: string; model: string; entry: Record<string, unknown> }

export type StrapiChange = {
  /** Cached Strapi answers to throw away first. */
  tags: string[]
  changed: string[]
  check: string[]
  /** `/blog/` for a blog post: public addresses under it that no longer open have been renamed or removed. */
  siblings?: string
}

const DIVISION_BY_API = new Map(
  (Object.entries(DIVISION_LANDING_API_SLUG) as Array<[DivisionId, string]>).map(([id, api]) => [api, `/${divisionSlugById[id]}`]),
)
const DIVISION_API = [...DIVISION_BY_API.keys()].join('|')
const FOLDER: Record<string, string> = { svc: 'services', sol: 'solutions', uc: 'use-cases' }

/** Types that are not a page of their own: the pages that show them, and the page entries they are read through. */
const SHOWN_ON: Record<string, { pages: string[]; through?: string[] }> = {
  'superagency-faq': { pages: ['/faq', '/'] },
  'superagency-blog-category': { pages: ['/blog'], through: ['superagency-blog-posts', pageApiId('blog')] },
  'superagency-team-member': { pages: ['/team'], through: [pageApiId('team')] },
  'superagency-office-location': { pages: ['/locations'], through: [pageApiId('locations')] },
  'superagency-partner': { pages: ['/partners', '/about/partners'], through: [pageApiId('partners'), pageApiId('about-partners')] },
  'superagency-partner-category': { pages: ['/partners', '/about/partners'], through: [pageApiId('partners'), pageApiId('about-partners')] },
  'superagency-portfolio-category': { pages: ['/portfolio', '/portfolio/recent'], through: [pageApiId('portfolio'), pageApiId('portfolio-recent')] },
  'wow-super-agency-client': { pages: ['/', '/clients'], through: [pageApiId('clients')] },
  'superagency-hero': { pages: ['/'] },
  'superagency-stats': { pages: ['/'] },
  'superagency-solutions': { pages: ['/'] },
  'superagency-solution-category': { pages: ['/'] },
  'superagency-human-touch': { pages: ['/'] },
  'superagency-growth-cta': { pages: ['/'] },
  'superagency-growth-article': { pages: ['/'] },
  'superagency-ecosystem': { pages: ['/'] },
  'superagency-division': { pages: ['/'] },
  'superagency-partner-logo': { pages: ['/'] },
}
const LEGAL: Record<string, string> = { privacy: '/policy', terms: '/terms' }

const EVENTS = ['entry.publish', 'entry.unpublish', 'entry.delete', 'entry.create', 'entry.update']

export function parseStrapiEvent(value: unknown): StrapiEvent | null {
  const body = value as Partial<StrapiEvent> | null
  if (!body || typeof body.event !== 'string' || typeof body.model !== 'string') return null
  if (!body.entry || typeof body.entry !== 'object') return null
  return { event: body.event, model: body.model, entry: body.entry }
}

type Paths = { own: string[]; lists: string[]; through?: string[]; siblings?: string }

function pathsOf(model: string, entry: Record<string, unknown>): Paths | null {
  const text = (key: string) => (typeof entry[key] === 'string' ? (entry[key] as string).trim() : '')
  const slug = encodeURIComponent(text('slug'))

  if (model === 'superagency-blog-post') {
    return { own: slug ? [`/blog/${slug}`] : [], lists: ['/blog'], siblings: '/blog/' }
  }
  if (model === 'superagency-career-job') {
    return { own: slug ? [`/career/${slug}`] : [], lists: ['/career'], siblings: '/career/', through: [pageApiId('career')] }
  }
  const project = new RegExp(`^(${DIVISION_API})-project$`).exec(model)
  if (model === 'wowsuperagencyproject' || project) {
    const base = project ? DIVISION_BY_API.get(project[1])! : ''
    const own = resolveCaseStudySlug({ slug: text('slug'), title: text('title') })
    return {
      own: own ? [`/case-study/${own}`, ...(base ? [`${base}/case-study/${own}`] : [])] : [],
      lists: ['/case-study', '/', '/blog', '/portfolio/recent', ...(base ? [base, `${base}/case-study`] : [])],
      siblings: '/case-study/',
      through: [pageApiId('portfolio'), pageApiId('portfolio-recent')],
    }
  }
  const detail = new RegExp(`^(${DIVISION_API})-(svc|sol|uc)-(.+)-page$`).exec(model)
  if (detail) return { own: [`${DIVISION_BY_API.get(detail[1])}/${FOLDER[detail[2]]}/${detail[3]}`], lists: [] }
  const division = new RegExp(`^(${DIVISION_API})-(.+)$`).exec(model)
  if (division) return { own: division[2] === 'landing-page' ? [DIVISION_BY_API.get(division[1])!] : [], lists: [DIVISION_BY_API.get(division[1])!] }

  if (model === 'superagency-footer-resource-page') return { own: [`/${text('pageKey')}`], lists: [] }
  if (model === 'superagency-legal-page') return { own: LEGAL[text('pageKey')] ? [LEGAL[text('pageKey')]] : [], lists: [] }
  const page = model.startsWith('superagency-page-') ? getPageRoute(model.slice('superagency-page-'.length)) : null
  if (page) return { own: [page], lists: [], ...(model.endsWith('learning-and-events') ? { siblings: '/event/' } : {}) }
  if (SHOWN_ON[model]) return { own: [], lists: SHOWN_ON[model].pages, through: SHOWN_ON[model].through }
  // Header, footer and unknown types: refresh the content, but they are not a reason to send every page.
  return null
}

/** Which cached answers and which public pages one Strapi event concerns. Null when visitors cannot see the change. */
export function changeFromStrapi({ event, model, entry }: StrapiEvent): StrapiChange | null {
  if (!EVENTS.includes(event)) return null
  // Saving a draft also sends create and update events; only the published version has this date.
  if ((event === 'entry.create' || event === 'entry.update') && !entry.publishedAt) return null

  const paths = pathsOf(model, entry)
  const tags = [...new Set([model, ...(paths?.through ?? [])].map(strapiCacheTag))]
  if (!paths) return { tags, changed: [], check: [] }

  const own: Locale = String(entry.locale ?? '').toLowerCase().startsWith('fr') ? 'fr-CA' : defaultLocale
  const others = locales.filter((locale) => locale !== own)
  const urls = (list: string[], languages: readonly Locale[]) => list.flatMap((path) => languages.map((locale) => localizedUrl(locale, path)))
  return {
    tags,
    changed: urls(paths.own, [own]),
    // The other language may show this entry too, when it has no translation of its own.
    check: [...urls(paths.own, others), ...urls(paths.lists, locales)],
    ...(paths.siblings ? { siblings: paths.siblings } : {}),
  }
}
