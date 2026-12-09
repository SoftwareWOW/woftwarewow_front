import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  ACCELERATE_FAQ_HEADER,
  ACCELERATE_FAQS,
  ACCELERATE_FLEXIBLE_START,
  ACCELERATE_FRAMEWORK,
  ACCELERATE_HERO,
  ACCELERATE_HOW_WE_WORK,
  ACCELERATE_PROBLEM,
  ACCELERATE_SERVICES,
  ACCELERATE_SOLUTIONS,
  ACCELERATE_STATS,
} from './accelerate-content'

type AccelerateCopy = Dictionary['divisionLandings']['accelerate']

export function localizeAccelerateContent(copy: AccelerateCopy) {
  return {
    hero: mergeLocalizedCopy(ACCELERATE_HERO, copy.hero),
    stats: mergeLocalizedCopy(ACCELERATE_STATS, copy.stats),
    problem: mergeLocalizedCopy(ACCELERATE_PROBLEM, copy.problem),
    services: mergeLocalizedCopy(ACCELERATE_SERVICES, copy.services),
    solutions: mergeLocalizedCopy(ACCELERATE_SOLUTIONS, copy.solutions),
    framework: mergeLocalizedCopy(ACCELERATE_FRAMEWORK, copy.framework),
    howWeWork: mergeLocalizedCopy(ACCELERATE_HOW_WE_WORK, copy.howWeWork),
    flexibleStart: mergeLocalizedCopy(ACCELERATE_FLEXIBLE_START, copy.flexibleStart),
    faqHeader: mergeLocalizedCopy(ACCELERATE_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(ACCELERATE_FAQS, copy.faqs),
  }
}

export type LocalizedAccelerateContent = ReturnType<typeof localizeAccelerateContent>
