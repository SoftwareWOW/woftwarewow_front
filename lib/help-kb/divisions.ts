import { divisionBrandLogos, navbarBrandLogo } from '@/components/wow/nav/nav-brand-assets'
import { defaultLocale, type Locale } from '@/i18n/config'
import { divisionHrefById, type DivisionId } from '@/i18n/division-paths'
import { siteHomeUrl } from '@/lib/help-support-urls'
import type { HelpKbBrand } from '@/lib/help-kb/types'

export type HelpDivisionId = 'superagency' | DivisionId

export type HelpDivisionConfig = {
  id: HelpDivisionId
  name: string
  slug: string
  href: string
  logoLight: string
  logoDark: string
  order: number
}

const DIVISION_NAMES: Record<DivisionId, string> = {
  softwareWow: 'SoftwareWOW',
  wowMarketing: 'WOW Marketing',
  wowDesign: 'WOW Design',
  wowIntelligence: 'WOW Intelligence',
  wowSocial: 'WOW Social',
  wowAccelerate: 'WOW Accelerate',
  wowWebsites: 'WOW Websites',
  wowImpact: 'WOW Impact',
  wowHost: 'WOW Host',
  wowHub: 'WOW Hub',
  wowEvents: 'WOW Events',
}

const DIVISION_ORDER: DivisionId[] = [
  'softwareWow',
  'wowMarketing',
  'wowSocial',
  'wowAccelerate',
  'wowIntelligence',
  'wowDesign',
  'wowWebsites',
  'wowImpact',
  'wowHost',
  'wowHub',
  'wowEvents',
]

function absoluteDivisionHref(path: string): string {
  if (path === '/') return siteHomeUrl()
  return `${siteHomeUrl()}${path}`
}

/** Static Help Center division list. Names and logos never come from a CMS. */
export const HELP_DIVISIONS: HelpDivisionConfig[] = [
  {
    id: 'superagency',
    name: 'WOW Superagency',
    slug: 'wow-superagency',
    href: absoluteDivisionHref('/'),
    logoLight: navbarBrandLogo.light,
    logoDark: navbarBrandLogo.dark,
    order: 0,
  },
  ...DIVISION_ORDER.map((id, index) => ({
    id,
    name: DIVISION_NAMES[id],
    slug: id
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .toLowerCase()
      .replace(/^wow-/, 'wow-'),
    href: absoluteDivisionHref(divisionHrefById[id]),
    logoLight: divisionBrandLogos.light[id],
    logoDark: divisionBrandLogos.dark[id],
    order: index + 1,
  })),
]

const DIVISION_BY_ID = new Map(HELP_DIVISIONS.map((division) => [division.id, division]))
const DIVISION_BY_SLUG = new Map(HELP_DIVISIONS.map((division) => [division.slug, division]))

/** Names and logos are the same in every language; only the links follow the language. */
export function listHelpDivisions(locale: Locale = defaultLocale): HelpKbBrand[] {
  const home = siteHomeUrl()
  // Always with the language, otherwise every link would go through a redirect.
  return HELP_DIVISIONS.map((division) => ({
    id: division.id,
    name: division.name,
    slug: division.slug,
    href: division.href.replace(home, `${home}/${locale}`),
    logoLight: division.logoLight,
    logoDark: division.logoDark,
    order: division.order,
  }))
}

export function getHelpDivision(idOrSlug: string): HelpDivisionConfig | null {
  const key = idOrSlug.trim()
  if (!key) return null
  return DIVISION_BY_ID.get(key as HelpDivisionId) ?? DIVISION_BY_SLUG.get(key) ?? null
}

export function normalizeHelpDivisionId(value: string): string | null {
  const raw = value.trim()
  if (!raw) return null
  const direct = getHelpDivision(raw)
  if (direct) return direct.id

  const compact = raw.toLowerCase().replace(/[^a-z0-9]+/g, '')
  const match = HELP_DIVISIONS.find((division) => {
    const idCompact = division.id.toLowerCase()
    const slugCompact = division.slug.replace(/-/g, '')
    const nameCompact = division.name.toLowerCase().replace(/[^a-z0-9]+/g, '')
    return compact === idCompact || compact === slugCompact || compact === nameCompact
  })
  return match?.id ?? null
}

export function helpDivisionLabel(id: string): string {
  return getHelpDivision(id)?.name ?? id
}
