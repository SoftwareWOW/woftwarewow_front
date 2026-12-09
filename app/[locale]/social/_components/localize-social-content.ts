import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  SOCIAL_APPROACH,
  SOCIAL_CHALLENGE,
  SOCIAL_CLIENT_RESULTS,
  SOCIAL_CREATIVE_TOOLS,
  SOCIAL_FAQ_HEADER,
  SOCIAL_FAQS,
  SOCIAL_FLEXIBLE_START,
  SOCIAL_HERO,
  SOCIAL_PORTFOLIO,
  SOCIAL_PROCESS,
  SOCIAL_SERVICES,
} from './social-content'

type SocialCopy = Dictionary['divisionLandings']['social']

export function localizeSocialContent(copy: SocialCopy) {
  return {
    hero: mergeLocalizedCopy(SOCIAL_HERO, copy.hero),
    portfolio: mergeLocalizedCopy(SOCIAL_PORTFOLIO, copy.portfolio),
    challenge: mergeLocalizedCopy(SOCIAL_CHALLENGE, copy.challenge),
    services: mergeLocalizedCopy(SOCIAL_SERVICES, copy.services),
    approach: mergeLocalizedCopy(SOCIAL_APPROACH, copy.approach),
    process: mergeLocalizedCopy(SOCIAL_PROCESS, copy.process),
    clientResults: mergeLocalizedCopy(SOCIAL_CLIENT_RESULTS, copy.clientResults),
    flexibleStart: mergeLocalizedCopy(SOCIAL_FLEXIBLE_START, copy.flexibleStart),
    creativeTools: mergeLocalizedCopy(SOCIAL_CREATIVE_TOOLS, copy.creativeTools),
    faqHeader: mergeLocalizedCopy(SOCIAL_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(SOCIAL_FAQS, copy.faqs),
  }
}

export type LocalizedSocialContent = ReturnType<typeof localizeSocialContent>
