import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  SOFTWAREWOW_CHALLENGE,
  SOFTWAREWOW_FAQS,
  SOFTWAREWOW_FRAMEWORK,
  SOFTWAREWOW_HERO,
  SOFTWAREWOW_INDUSTRIES,
  SOFTWAREWOW_OUTCOMES,
  SOFTWAREWOW_PLATFORMS,
  SOFTWAREWOW_PORTFOLIO,
  SOFTWAREWOW_PROCESS,
  SOFTWAREWOW_SERVICES,
  SOFTWAREWOW_SOLUTIONS,
  SOFTWAREWOW_TESTIMONIALS,
  SOFTWAREWOW_WHY,
} from './softwarewow-content'

type SoftwareWowCopy = Dictionary['divisionLandings']['softwareWow']

export function localizeSoftwareWowContent(copy: SoftwareWowCopy) {
  return {
    hero: mergeLocalizedCopy(SOFTWAREWOW_HERO, copy.hero),
    portfolio: mergeLocalizedCopy(SOFTWAREWOW_PORTFOLIO, copy.portfolio),
    challenge: mergeLocalizedCopy(SOFTWAREWOW_CHALLENGE, copy.challenge),
    services: mergeLocalizedCopy(SOFTWAREWOW_SERVICES, copy.services),
    outcomes: mergeLocalizedCopy(SOFTWAREWOW_OUTCOMES, copy.outcomes),
    framework: mergeLocalizedCopy(SOFTWAREWOW_FRAMEWORK, copy.framework),
    process: mergeLocalizedCopy(SOFTWAREWOW_PROCESS, copy.process),
    why: mergeLocalizedCopy(SOFTWAREWOW_WHY, copy.why),
    industries: mergeLocalizedCopy(SOFTWAREWOW_INDUSTRIES, copy.industries),
    testimonials: mergeLocalizedCopy(SOFTWAREWOW_TESTIMONIALS, copy.testimonials),
    platforms: mergeLocalizedCopy(SOFTWAREWOW_PLATFORMS, copy.platforms),
    solutions: mergeLocalizedCopy(SOFTWAREWOW_SOLUTIONS, copy.solutions),
    faqs: mergeLocalizedCopy(SOFTWAREWOW_FAQS, copy.faqs),
  }
}

export type LocalizedSoftwareWowContent = ReturnType<typeof localizeSoftwareWowContent>
