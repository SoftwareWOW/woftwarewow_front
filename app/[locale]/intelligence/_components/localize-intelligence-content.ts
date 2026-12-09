import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  INTELLIGENCE_AI_SOLUTIONS,
  INTELLIGENCE_CLIENT_REVIEWS,
  INTELLIGENCE_FLEXIBLE_START,
  INTELLIGENCE_HOW_WE_WORK,
  INTELLIGENCE_PRACTICAL_AI,
  INTELLIGENCE_PROBLEM,
  INTELLIGENCE_SHOWCASE,
  INTELLIGENCE_TESTIMONIALS,
} from './intelligence-content'

type IntelligenceCopy = Dictionary['divisionLandings']['intelligence']

export function localizeIntelligenceContent(copy: IntelligenceCopy) {
  return {
    practicalAi: mergeLocalizedCopy(INTELLIGENCE_PRACTICAL_AI, copy.practicalAi),
    problem: mergeLocalizedCopy(INTELLIGENCE_PROBLEM, copy.problem),
    showcase: mergeLocalizedCopy(INTELLIGENCE_SHOWCASE, copy.showcase),
    aiSolutions: mergeLocalizedCopy(INTELLIGENCE_AI_SOLUTIONS, copy.aiSolutions),
    howWeWork: mergeLocalizedCopy(INTELLIGENCE_HOW_WE_WORK, copy.howWeWork),
    flexibleStart: mergeLocalizedCopy(INTELLIGENCE_FLEXIBLE_START, copy.flexibleStart),
    clientReviews: mergeLocalizedCopy(INTELLIGENCE_CLIENT_REVIEWS, copy.clientReviews),
    testimonials: mergeLocalizedCopy(
      { eyebrow: INTELLIGENCE_TESTIMONIALS.eyebrow, title: INTELLIGENCE_TESTIMONIALS.title },
      { eyebrow: copy.testimonials.eyebrow, title: copy.testimonials.title },
    ),
  }
}

export type LocalizedIntelligenceContent = ReturnType<typeof localizeIntelligenceContent>
