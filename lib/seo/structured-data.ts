import { divisionIdBySlug, type DivisionSiteSlug } from '@/i18n/division-paths'
import type { PageSeo } from '@/lib/seo/page-seo'
import { isStaticPublicPath } from '@/lib/seo/public-routes'
import { getSiteUrl, localizedUrl } from '@/lib/seo/site-url'

export type SchemaNode = { '@type': string | string[]; '@id'?: string; [key: string]: unknown }

const PHONE = '+1-833-763-8969'

/** Public brand names of the divisions, as shown in the navigation. */
const DIVISION_NAMES: Record<DivisionSiteSlug, string> = {
  software: 'SoftwareWOW!',
  marketing: 'WOW Marketing',
  design: 'WOW Design',
  intelligence: 'WOW Intelligence',
  social: 'WOW Social',
  accelerate: 'WOW Accelerate',
  websites: 'WOW Websites',
  impact: 'WOW Impact',
  host: 'WOW Host',
  hub: 'WOW Hub',
  events: 'WOW Events',
}

const SECTION_NAMES: Record<string, { 'en-US': string; 'fr-CA': string }> = {
  '/': { 'en-US': 'Home', 'fr-CA': 'Accueil' },
  '/about': { 'en-US': 'About', 'fr-CA': 'À propos' },
  '/blog': { 'en-US': 'Blog', 'fr-CA': 'Blogue' },
  '/career': { 'en-US': 'Careers', 'fr-CA': 'Carrières' },
  '/portfolio': { 'en-US': 'Portfolio', 'fr-CA': 'Portfolio' },
  '/team': { 'en-US': 'Team', 'fr-CA': 'Équipe' },
  'case-study': { 'en-US': 'Case studies', 'fr-CA': 'Études de cas' },
}

export const organizationId = () => `${getSiteUrl()}/#organization`
export const websiteId = () => `${getSiteUrl()}/#website`

/** Only facts that are published on the site. Add `sameAs` once the real social profile links are confirmed. */
export function organizationNode(): SchemaNode {
  const site = getSiteUrl()
  return {
    '@type': 'Organization',
    '@id': organizationId(),
    name: 'WOW Superagency',
    url: site,
    logo: { '@type': 'ImageObject', url: `${site}/images/wow/wowlogo.png`, width: 289, height: 35 },
    image: { '@type': 'ImageObject', url: `${site}/images/wow/og-default.jpg`, width: 1200, height: 630 },
    // As published in the footer, on /locations and in the legal pages. The same in every language: it is one company.
    address: {
      '@type': 'PostalAddress',
      streetAddress: '90 Burnhamthorpe Rd W, Suite 1400',
      addressLocality: 'Mississauga',
      addressRegion: 'ON',
      postalCode: 'L5B 3C3',
      addressCountry: 'CA',
    },
    telephone: PHONE,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: PHONE,
      url: 'https://support.wow.onl',
      availableLanguage: ['en', 'fr'],
    },
  }
}

function divisionSlug(path: string): DivisionSiteSlug | null {
  const slug = path.split('/')[1] ?? ''
  return slug in divisionIdBySlug ? (slug as DivisionSiteSlug) : null
}

function divisionBrand(slug: DivisionSiteSlug): SchemaNode {
  return {
    '@type': 'Brand',
    '@id': `${getSiteUrl()}/#brand-${slug}`,
    name: DIVISION_NAMES[slug],
    url: localizedUrl('en-US', `/${slug}`),
  }
}

/** Pages about the company itself: these name all divisions as its brands. */
const COMPANY_PATHS = ['/', '/about']

/** Page title without the brand suffix: "Careers | WOW Superagency" → "Careers". */
function shortName(title: string): string {
  return title.split(/\s+\|\s+/)[0]?.trim() || title
}

function crumbName(path: string, locale: string): string | undefined {
  const key = path.endsWith('/case-study') ? 'case-study' : path
  const section = SECTION_NAMES[key]?.[locale === 'fr-CA' ? 'fr-CA' : 'en-US']
  if (section) return section
  const slug = divisionSlug(path)
  return slug && path === `/${slug}` ? DIVISION_NAMES[slug] : undefined
}

function breadcrumbs(seo: PageSeo): SchemaNode | null {
  if (seo.path === '/') return null
  const parts = seo.path.split('/').filter(Boolean)
  const parents = parts.slice(0, -1).map((_, index) => `/${parts.slice(0, index + 1).join('/')}`)
  const trail = ['/', ...parents.filter(isStaticPublicPath)].flatMap((path) => {
    const name = crumbName(path, seo.locale)
    return name ? [{ name, item: localizedUrl(seo.locale, path) }] : []
  })
  trail.push({ name: crumbName(seo.path, seo.locale) ?? shortName(seo.title), item: seo.url })
  return {
    '@type': 'BreadcrumbList',
    '@id': `${seo.url}#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
  }
}

function webPageType(path: string): string {
  if (path === '/about' || path.startsWith('/about/')) return 'AboutPage'
  if (path === '/contact') return 'ContactPage'
  if (['/blog', '/portfolio', '/portfolio/recent'].includes(path) || path.endsWith('/case-study')) {
    return 'CollectionPage'
  }
  return 'WebPage'
}

function serviceNode(seo: PageSeo): SchemaNode | null {
  const slug = divisionSlug(seo.path)
  const isOffer = /\/(services|solutions|use-cases)\/[^/]+$/.test(seo.path) || seo.path.startsWith('/packages/')
  const isDivision = slug !== null && seo.path === `/${slug}`
  if (!isOffer && !isDivision) return null
  return {
    '@type': 'Service',
    '@id': `${seo.url}#service`,
    name: shortName(seo.title),
    description: seo.description || undefined,
    url: seo.url,
    provider: { '@id': organizationId() },
    ...(slug ? { brand: { '@id': `${getSiteUrl()}/#brand-${slug}` } } : {}),
  }
}

/** Everything a page says about itself: organisation, page, breadcrumb and, where it applies, service. */
export function buildPageGraph(seo: PageSeo, extra: SchemaNode[] = []): SchemaNode[] {
  const slug = divisionSlug(seo.path)
  const trail = breadcrumbs(seo)
  const service = serviceNode(seo)
  const about = service ?? extra[0]
  const isCompany = COMPANY_PATHS.includes(seo.path)
  const brands = (isCompany ? (Object.keys(DIVISION_NAMES) as DivisionSiteSlug[]) : slug ? [slug] : []).map(divisionBrand)
  const nodes: Array<SchemaNode | null> = [
    {
      ...organizationNode(),
      ...(brands.length ? { brand: brands.map((brand) => ({ '@id': brand['@id'] })) } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': websiteId(),
      name: 'WOW Superagency',
      url: getSiteUrl(),
      publisher: { '@id': organizationId() },
      inLanguage: ['en-US', 'fr-CA'],
    },
    {
      '@type': webPageType(seo.path),
      '@id': `${seo.url}#webpage`,
      url: seo.url,
      name: seo.title,
      description: seo.description || undefined,
      inLanguage: seo.locale,
      isPartOf: { '@id': websiteId() },
      ...(seo.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: seo.image } } : {}),
      ...(trail ? { breadcrumb: { '@id': trail['@id'] } } : {}),
      // /locations shows the address and phone number that the organisation node holds.
      ...(isCompany || seo.path === '/locations' ? { about: { '@id': organizationId() } } : {}),
      ...(about?.['@id'] ? { mainEntity: { '@id': about['@id'] } } : {}),
    },
    trail,
    ...brands,
    service,
    ...extra,
  ]
  return nodes.filter((node): node is SchemaNode => node !== null)
}

/** Only pass questions and answers that visitors can read on the same page. */
export function faqNode(url: string, items: Array<{ question: string; answer: string }>): SchemaNode[] {
  const valid = items.filter((item) => item.question?.trim() && item.answer?.trim())
  if (!valid.length) return []
  return [
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: valid.map((item) => ({
        '@type': 'Question',
        name: item.question.trim(),
        acceptedAnswer: { '@type': 'Answer', text: item.answer.trim() },
      })),
    },
  ]
}

export function articleNode(
  seo: PageSeo,
  input: {
    type: 'BlogPosting' | 'Article'
    headline: string
    published?: string | null
    modified?: string | null
    author?: string | null
    section?: string | null
    image?: string | null
  },
): SchemaNode {
  return {
    '@type': input.type,
    '@id': `${seo.url}#article`,
    headline: input.headline,
    description: seo.description || undefined,
    image: input.image ? new URL(input.image, getSiteUrl()).href : seo.image || undefined,
    datePublished: input.published || undefined,
    dateModified: input.modified || input.published || undefined,
    author: input.author ? { '@type': 'Person', name: input.author } : { '@id': organizationId() },
    publisher: { '@id': organizationId() },
    articleSection: input.section || undefined,
    inLanguage: seo.locale,
    mainEntityOfPage: { '@id': `${seo.url}#webpage` },
  }
}

/** `<` is escaped so CMS text can never close the script tag. */
export function serializeJsonLd(nodes: SchemaNode[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')
}
