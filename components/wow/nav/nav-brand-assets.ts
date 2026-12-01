import {
  DIVISION_SITE_SLUGS,
  divisionHrefById,
  divisionIdBySlug,
  type DivisionId,
  type DivisionSiteSlug,
} from '@/i18n/division-paths'

export type { DivisionId }

/** Brand SVG logos from public/images/logo (Standard = light UI, White = dark UI) */

const logoBase = '/images/logo'

function logoPath(filename: string) {
  return `${logoBase}/${encodeURIComponent(filename)}`
}

export const navbarBrandLogo = {
  light: logoPath('Superagency Standard.svg'),
  dark: logoPath('Superagency White.svg'),
} as const

/** Brand spec ~269×34px at desktop; fixed caps so the mark never scales up on wide viewports. */
export const navbarSuperagencyLogoClass =
  'h-5 w-auto max-h-8 max-w-[min(100%,11.25rem)] shrink-0 object-contain object-left sm:h-6 sm:max-w-[12.5rem] md:h-7 md:max-h-8 md:max-w-[14rem] lg:h-8 lg:max-h-[34px] lg:max-w-[16.8125rem] xl:h-[34px] xl:max-w-[16.8125rem] 2xl:h-[34px] 2xl:max-w-[16.8125rem]'

/** Standard on light backgrounds, White on dark backgrounds (brand guideline) */
export const divisionBrandLogos = {
  light: {
    softwareWow: logoPath('SoftwareWOW Standard.svg'),
    wowMarketing: logoPath('Marketing Standard.svg'),
    wowDesign: logoPath('Design Standard.svg'),
    wowIntelligence: logoPath('Intelligence Standard.svg'),
    wowSocial: logoPath('Social Standard.svg'),
    wowAccelerate: logoPath('Accelerate Standard.svg'),
    wowWebsites: logoPath('Websites Standard.svg'),
    wowImpact: logoPath('Impact Standard.svg'),
    wowHost: logoPath('Host Standard.svg'),
    wowHub: logoPath('Hub Standard.svg'),
    wowEvents: logoPath('Events Standard.svg'),
  },
  dark: {
    softwareWow: logoPath('SoftwareWOW White.svg'),
    wowMarketing: logoPath('Marketing White.svg'),
    wowDesign: logoPath('Design White.svg'),
    wowIntelligence: logoPath('Intelligence White.svg'),
    wowSocial: logoPath('Social White.svg'),
    wowAccelerate: logoPath('Accelerate White.svg'),
    wowWebsites: logoPath('Websites White.svg'),
    wowImpact: logoPath('Impact White.svg'),
    wowHost: logoPath('Host White.svg'),
    wowHub: logoPath('Hub White.svg'),
    wowEvents: logoPath('Events White.svg'),
  },
} as const

/** Brand division wordmarks — shared SVG height; gradient WOW starts at different X in each file. */
export const DIVISION_LOGO_VIEWBOX_HEIGHT = 59.91

/** Reference X for WOW column (Marketing Standard.svg, first cls-1 path). */
export const DIVISION_WOW_ALIGN_REF_X = 4.11

/**
 * SVG user-space X where the gradient “WOW” starts (L coordinate on first cls-1 path).
 * Omitted entries: align full logo left edge only (e.g. SoftwareWOW).
 */
export const divisionWowMarkOriginX: Partial<Record<DivisionId, number>> = {
  wowMarketing: 4.11,
  wowDesign: 14.86,
  wowIntelligence: 14.06,
  wowSocial: 10.63,
  wowAccelerate: 7.21,
  wowWebsites: 19.94,
  wowImpact: 8.22,
  wowHost: 14.9,
  wowHub: 10.2,
  wowEvents: 7.33,
}

/** Canonical division routes — domain/name only, no /divisions prefix */
export const divisionHrefs: Record<DivisionId, string> = divisionHrefById

const divisionHrefSet = new Set(Object.values(divisionHrefs))

export function isDivisionHref(href: string) {
  const path = href.split('#')[0]
  return divisionHrefSet.has(path)
}

const navBase = '/images/wow/nav'

function assetPath(...segments: string[]) {
  return `${navBase}/${segments.map((segment) => encodeURIComponent(segment)).join('/')}`
}

export const divisionProfilePictures = {
  light: {
    softwareWow: assetPath('Profile Picture', 'Light', 'SoftwareWOW PFP Light.png'),
    wowMarketing: assetPath('Profile Picture', 'Light', 'Marketing PFP Light.png'),
    wowDesign: assetPath('Profile Picture', 'Light', 'Design PFP Light.png'),
    wowIntelligence: assetPath('Profile Picture', 'Light', 'Intelligence PFP Light.png'),
    wowSocial: assetPath('Profile Picture', 'Light', 'Social PFP Light.png'),
    wowAccelerate: assetPath('Profile Picture', 'Light', 'Accelerate PFP Light.png'),
    wowWebsites: assetPath('Profile Picture', 'Light', 'Websites PFP Light.png'),
    wowImpact: assetPath('Profile Picture', 'Light', 'Impact PFP Light.png'),
    wowHost: assetPath('Profile Picture', 'Light', 'Host PFP Light.png'),
    wowHub: assetPath('Profile Picture', 'Light', 'Hub PFP Light.png'),
    wowEvents: assetPath('Profile Picture', 'Light', 'Events PFP Light.png'),
  },
  dark: {
    softwareWow: assetPath('Profile Picture', 'Dark', 'SoftwareWOW PFP dark.png'),
    wowMarketing: assetPath('Profile Picture', 'Dark', 'Marketing PFP dark.png'),
    wowDesign: assetPath('Profile Picture', 'Dark', 'Design PFP dark.png'),
    wowIntelligence: assetPath('Profile Picture', 'Dark', 'Intelligence PFP dark.png'),
    wowSocial: assetPath('Profile Picture', 'Dark', 'Social PFP dark.png'),
    wowAccelerate: assetPath('Profile Picture', 'Dark', 'Accelerate PFP dark.png'),
    wowWebsites: assetPath('Profile Picture', 'Dark', 'Websites PFP dark.png'),
    wowImpact: assetPath('Profile Picture', 'Dark', 'Impact PFP dark.png'),
    wowHost: assetPath('Profile Picture', 'Dark', 'Host PFP dark.png'),
    wowHub: assetPath('Profile Picture', 'Dark', 'Hub PFP dark.png'),
    wowEvents: assetPath('Profile Picture', 'Dark', 'Events PFP dark.png'),
  },
} as const

export const divisionIds = new Set(Object.keys(divisionBrandLogos.light))

export { DIVISION_SITE_SLUGS, divisionIdBySlug, type DivisionSiteSlug }

export function getDivisionSlugFromPathname(pathname: string): DivisionSiteSlug | null {
  const segments = pathname.split('/').filter(Boolean)
  const candidate = segments.find((segment) =>
    (DIVISION_SITE_SLUGS as readonly string[]).includes(segment),
  )
  return (candidate as DivisionSiteSlug | undefined) ?? null
}

export function isDivisionSitePathname(pathname: string): boolean {
  return getDivisionSlugFromPathname(pathname) !== null
}
