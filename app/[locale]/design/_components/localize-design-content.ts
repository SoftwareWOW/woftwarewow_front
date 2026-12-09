import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  DESIGN_APPROACH,
  DESIGN_CHALLENGE,
  DESIGN_CREATIVE_TOOLS,
  DESIGN_FAQ_HEADER,
  DESIGN_FAQS,
  DESIGN_FLEXIBLE_START,
  DESIGN_HERO,
  DESIGN_HOW_WE_WORK,
  DESIGN_PORTFOLIO,
  DESIGN_SERVICES,
} from './design-content'

type DesignCopy = Dictionary['divisionLandings']['design']

export function localizeDesignContent(copy: DesignCopy) {
  return {
    hero: mergeLocalizedCopy(DESIGN_HERO, copy.hero),
    portfolio: mergeLocalizedCopy(DESIGN_PORTFOLIO, copy.portfolio),
    challenge: mergeLocalizedCopy(DESIGN_CHALLENGE, copy.challenge),
    services: mergeLocalizedCopy(DESIGN_SERVICES, copy.services),
    approach: mergeLocalizedCopy(DESIGN_APPROACH, copy.approach),
    howWeWork: mergeLocalizedCopy(DESIGN_HOW_WE_WORK, copy.howWeWork),
    flexibleStart: mergeLocalizedCopy(DESIGN_FLEXIBLE_START, copy.flexibleStart),
    creativeTools: mergeLocalizedCopy(DESIGN_CREATIVE_TOOLS, copy.creativeTools),
    faqHeader: mergeLocalizedCopy(DESIGN_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(DESIGN_FAQS, copy.faqs),
  }
}

export type LocalizedDesignContent = ReturnType<typeof localizeDesignContent>
