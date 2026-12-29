import { SOFTWARE_WOW_MEGA_NAV_SERVICE_ROUTES } from '../data/softwareWowMegaNavRoutes'
import { SOFTWARE_WOW_NAV_SOLUTIONS } from '../data/softwareWowNavSolutions'
import {
  WOW_MARKETING_MEGA_NAV_SERVICE_ROUTES,
  WOW_MARKETING_MEGA_NAV_SOLUTION_ROUTES,
} from '../data/wowMarketingMegaNavRoutes'
import {
  legacyDivisionSlugToCanonical,
  MARKETING_DIVISION_APP_SEGMENT,
  SOFTWARE_DIVISION_APP_SEGMENT,
} from './division-paths'
import { MOVED_PATHS } from '../lib/seo/moved-paths'
import { defaultLocale, locales } from './config'

type Redirect = {
  source: string
  destination: string
  permanent: boolean
}

type Rewrite = {
  source: string
  destination: string
}

const INTERNAL_LEGACY_SEGMENTS = new Set([MARKETING_DIVISION_APP_SEGMENT, SOFTWARE_DIVISION_APP_SEGMENT])

export function getDivisionRedirects(): Redirect[] {
  const rules: Redirect[] = []

  for (const locale of locales) {
    for (const [legacy, canonical] of Object.entries(legacyDivisionSlugToCanonical)) {
      if (INTERNAL_LEGACY_SEGMENTS.has(legacy)) {
        continue
      }

      rules.push({
        source: `/${locale}/${legacy}`,
        destination: `/${locale}/${canonical}`,
        permanent: true,
      })
      rules.push({
        source: `/${locale}/${legacy}/:path*`,
        destination: `/${locale}/${canonical}/:path*`,
        permanent: true,
      })
    }

    for (const internalSegment of INTERNAL_LEGACY_SEGMENTS) {
      const canonical =
        internalSegment === MARKETING_DIVISION_APP_SEGMENT
          ? 'marketing'
          : internalSegment === SOFTWARE_DIVISION_APP_SEGMENT
            ? 'software'
            : internalSegment

      rules.push({
        source: `/${locale}/${internalSegment}`,
        destination: `/${locale}/${canonical}`,
        permanent: true,
      })
      rules.push({
        source: `/${locale}/${internalSegment}/:path*`,
        destination: `/${locale}/${canonical}/:path*`,
        permanent: true,
      })
    }

    for (const solution of SOFTWARE_WOW_NAV_SOLUTIONS) {
      rules.push({
        source: `/${locale}/software/${solution.slug}`,
        destination: `/${locale}/software/solutions/${solution.slug}`,
        permanent: true,
      })
    }

    for (const service of SOFTWARE_WOW_MEGA_NAV_SERVICE_ROUTES) {
      rules.push({
        source: `/${locale}/software/${service.slug}`,
        destination: `/${locale}/software/services/${service.serviceSegment}`,
        permanent: true,
      })
    }

    rules.push({
      source: `/${locale}/software/services/custom-software`,
      destination: `/${locale}/software/services/custom-software-development`,
      permanent: true,
    })
    rules.push({
      source: `/${locale}/software/services/mobile-app-development`,
      destination: `/${locale}/software/services/mobile-applications`,
      permanent: true,
    })
    rules.push({
      source: `/${locale}/software/services/ai-automation`,
      destination: `/${locale}/software/services/business-systems-automation`,
      permanent: true,
    })
    rules.push({
      source: `/${locale}/software/services/saas-development`,
      destination: `/${locale}/software/services/software-support-improvement`,
      permanent: true,
    })
    rules.push({
      source: `/${locale}/software/web-mobile-applications`,
      destination: `/${locale}/software/services/web-applications`,
      permanent: true,
    })
    rules.push({
      source: `/${locale}/software/services/integrations-modernization`,
      destination: `/${locale}/software/services/modernization-integrations`,
      permanent: true,
    })

  }

  return rules
}

export function getPageRedirects(): Redirect[] {
  return Object.entries(MOVED_PATHS).flatMap(([from, to]) => [
    ...locales.map((locale) => ({ source: `/${locale}${from}`, destination: `/${locale}${to}`, permanent: true })),
    // Straight to English: going through the language redirect would make a chain.
    { source: from, destination: `/${defaultLocale}${to}`, permanent: true },
  ])
}

export function getDivisionRewrites(): Rewrite[] {
  const rules: Rewrite[] = []

  for (const locale of locales) {
    rules.push({
      source: `/${locale}/marketing`,
      destination: `/${locale}/${MARKETING_DIVISION_APP_SEGMENT}`,
    })

    rules.push({
      source: `/${locale}/marketing/case-study`,
      destination: `/${locale}/${MARKETING_DIVISION_APP_SEGMENT}/case-study`,
    })

    rules.push({
      source: `/${locale}/marketing/case-study/:slug`,
      destination: `/${locale}/${MARKETING_DIVISION_APP_SEGMENT}/case-study/:slug`,
    })

    for (const route of WOW_MARKETING_MEGA_NAV_SERVICE_ROUTES) {
      rules.push({
        source: `/${locale}/marketing/services/${route.serviceSegment}`,
        destination: `/${locale}/${MARKETING_DIVISION_APP_SEGMENT}/services/${route.serviceSegment}`,
      })
    }

    for (const route of WOW_MARKETING_MEGA_NAV_SOLUTION_ROUTES) {
      rules.push({
        source: `/${locale}/marketing/solutions/${route.solutionSegment}`,
        destination: `/${locale}/${MARKETING_DIVISION_APP_SEGMENT}/solutions/${route.solutionSegment}`,
      })
    }

    // `/software` and `/software/{slug}` are real App Router routes under `app/[locale]/software/`.
  }

  return rules
}
