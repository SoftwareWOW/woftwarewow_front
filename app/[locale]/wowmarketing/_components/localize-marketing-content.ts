import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  MARKETING_APPROACH,
  MARKETING_FAQS,
  MARKETING_FRAMEWORK,
  MARKETING_GROWTH_PARTNER,
  MARKETING_HERO,
  MARKETING_HOLDBACK,
  MARKETING_INDUSTRIES,
  MARKETING_PLATFORMS_INTRO,
  MARKETING_PORTFOLIO,
  MARKETING_PROCESS,
  MARKETING_SERVICES,
} from './marketing-content'

type MarketingCopy = Dictionary['divisionLandings']['marketing']

export function localizeMarketingContent(copy: MarketingCopy) {
  return {
    hero: mergeLocalizedCopy(MARKETING_HERO, copy.hero),
    platformsIntro: mergeLocalizedCopy<string>(MARKETING_PLATFORMS_INTRO, copy.platformsIntro),
    portfolio: mergeLocalizedCopy(MARKETING_PORTFOLIO, copy.portfolio),
    holdback: mergeLocalizedCopy(MARKETING_HOLDBACK, copy.holdback),
    approach: mergeLocalizedCopy(MARKETING_APPROACH, copy.approach),
    services: mergeLocalizedCopy(MARKETING_SERVICES, copy.services),
    framework: mergeLocalizedCopy(MARKETING_FRAMEWORK, copy.framework),
    process: mergeLocalizedCopy(MARKETING_PROCESS, copy.process),
    growthPartner: mergeLocalizedCopy(MARKETING_GROWTH_PARTNER, copy.growthPartner),
    industries: mergeLocalizedCopy(MARKETING_INDUSTRIES, copy.industries),
    faqs: mergeLocalizedCopy(MARKETING_FAQS, copy.faqs),
  }
}

export type LocalizedMarketingContent = ReturnType<typeof localizeMarketingContent>
