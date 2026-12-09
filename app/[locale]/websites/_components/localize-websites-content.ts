import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  WEBSITES_FAQS,
  WEBSITES_FRAMEWORK,
  WEBSITES_HERO,
  WEBSITES_OUTCOMES,
  WEBSITES_PLATFORMS,
  WEBSITES_PORTFOLIO,
  WEBSITES_PROBLEM,
  WEBSITES_PROCESS,
  WEBSITES_SOLUTIONS,
  WEBSITES_WHAT_WE_BUILD,
  WEBSITES_WHY_WOW,
} from './websites-content'

type WebsitesCopy = Dictionary['divisionLandings']['websites']

export function localizeWebsitesContent(copy: WebsitesCopy) {
  return {
    hero: mergeLocalizedCopy(WEBSITES_HERO, copy.hero),
    portfolio: mergeLocalizedCopy(WEBSITES_PORTFOLIO, copy.portfolio),
    problem: mergeLocalizedCopy(WEBSITES_PROBLEM, copy.problem),
    outcomes: mergeLocalizedCopy(WEBSITES_OUTCOMES, copy.outcomes),
    whatWeBuild: mergeLocalizedCopy(WEBSITES_WHAT_WE_BUILD, copy.whatWeBuild),
    framework: mergeLocalizedCopy(WEBSITES_FRAMEWORK, copy.framework),
    process: mergeLocalizedCopy(WEBSITES_PROCESS, copy.process),
    whyWow: mergeLocalizedCopy(WEBSITES_WHY_WOW, copy.whyWow),
    platforms: mergeLocalizedCopy(WEBSITES_PLATFORMS, copy.platforms),
    solutions: mergeLocalizedCopy(WEBSITES_SOLUTIONS, copy.solutions),
    faqs: mergeLocalizedCopy(WEBSITES_FAQS, copy.faqs),
  }
}

export type LocalizedWebsitesContent = ReturnType<typeof localizeWebsitesContent>
