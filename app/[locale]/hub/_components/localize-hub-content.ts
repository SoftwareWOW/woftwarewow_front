import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  HUB_CHALLENGE,
  HUB_COMMUNITY,
  HUB_EXPLORE,
  HUB_FAQ_HEADER,
  HUB_FAQS,
  HUB_HERO,
  HUB_HOW_IT_WORKS,
  HUB_LEARNING_OPTIONS,
  HUB_LEARNING_PATHWAYS,
  HUB_PROGRAMS,
} from './hub-content'

type HubCopy = Dictionary['divisionLandings']['hub']

export function localizeHubContent(copy: HubCopy) {
  return {
    hero: mergeLocalizedCopy(HUB_HERO, copy.hero),
    explore: mergeLocalizedCopy(HUB_EXPLORE, copy.explore),
    challenge: mergeLocalizedCopy(HUB_CHALLENGE, copy.challenge),
    programs: mergeLocalizedCopy(HUB_PROGRAMS, copy.programs),
    learningPathways: mergeLocalizedCopy(HUB_LEARNING_PATHWAYS, copy.learningPathways),
    howItWorks: mergeLocalizedCopy(HUB_HOW_IT_WORKS, copy.howItWorks),
    learningOptions: mergeLocalizedCopy(HUB_LEARNING_OPTIONS, copy.learningOptions),
    community: mergeLocalizedCopy(HUB_COMMUNITY, copy.community),
    faqHeader: mergeLocalizedCopy(HUB_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(HUB_FAQS, copy.faqs),
  }
}

export type LocalizedHubContent = ReturnType<typeof localizeHubContent>
