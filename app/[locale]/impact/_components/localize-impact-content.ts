import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  IMPACT_APPROACH,
  IMPACT_CHALLENGE,
  IMPACT_CHANNELS,
  IMPACT_FAQ_HEADER,
  IMPACT_FAQS,
  IMPACT_HERO,
  IMPACT_PACKAGES,
  IMPACT_PROCESS,
  IMPACT_SERVICES,
  IMPACT_WORK,
} from './impact-content'

type ImpactCopy = Dictionary['divisionLandings']['impact']

export function localizeImpactContent(copy: ImpactCopy) {
  return {
    hero: mergeLocalizedCopy(IMPACT_HERO, copy.hero),
    work: mergeLocalizedCopy(IMPACT_WORK, copy.work),
    challenge: mergeLocalizedCopy(IMPACT_CHALLENGE, copy.challenge),
    services: mergeLocalizedCopy(IMPACT_SERVICES, copy.services),
    approach: mergeLocalizedCopy(IMPACT_APPROACH, copy.approach),
    process: mergeLocalizedCopy(IMPACT_PROCESS, copy.process),
    packages: mergeLocalizedCopy(IMPACT_PACKAGES, copy.packages),
    channels: mergeLocalizedCopy(IMPACT_CHANNELS, copy.channels),
    faqHeader: mergeLocalizedCopy(IMPACT_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(IMPACT_FAQS, copy.faqs),
  }
}

export type LocalizedImpactContent = ReturnType<typeof localizeImpactContent>
