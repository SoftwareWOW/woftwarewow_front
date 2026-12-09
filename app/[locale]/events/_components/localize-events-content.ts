import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  EVENTS_APPROACH,
  EVENTS_CHALLENGE,
  EVENTS_CLIENT_REVIEWS,
  EVENTS_FAQ_HEADER,
  EVENTS_FAQS,
  EVENTS_HERO,
  EVENTS_PACKAGES,
  EVENTS_PROCESS,
  EVENTS_SERVICES,
  EVENTS_TOOLS,
  EVENTS_WORK,
} from './events-content'

type EventsCopy = Dictionary['divisionLandings']['events']

export function localizeEventsContent(copy: EventsCopy) {
  return {
    hero: mergeLocalizedCopy(EVENTS_HERO, copy.hero),
    work: mergeLocalizedCopy(EVENTS_WORK, copy.work),
    challenge: mergeLocalizedCopy(EVENTS_CHALLENGE, copy.challenge),
    services: mergeLocalizedCopy(EVENTS_SERVICES, copy.services),
    approach: mergeLocalizedCopy(EVENTS_APPROACH, copy.approach),
    process: mergeLocalizedCopy(EVENTS_PROCESS, copy.process),
    clientReviews: mergeLocalizedCopy(EVENTS_CLIENT_REVIEWS, copy.clientReviews),
    packages: mergeLocalizedCopy(EVENTS_PACKAGES, copy.packages),
    tools: mergeLocalizedCopy(EVENTS_TOOLS, copy.tools),
    faqHeader: mergeLocalizedCopy(EVENTS_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(EVENTS_FAQS, copy.faqs),
  }
}

export type LocalizedEventsContent = ReturnType<typeof localizeEventsContent>
