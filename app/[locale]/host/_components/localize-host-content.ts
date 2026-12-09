import type { Dictionary } from '@/i18n/types'
import { mergeLocalizedCopy } from '@/i18n/merge-localized-copy'
import {
  HOST_ESSENTIALS_SERVICES,
  HOST_FAQ_HEADER,
  HOST_FAQS,
  HOST_HERO,
  HOST_HOSTING_SOLUTIONS,
  HOST_INFRASTRUCTURE,
  HOST_PACKAGES,
  HOST_PROBLEM,
  HOST_PROCESS,
  HOST_TOOLS,
} from './host-content'

type HostCopy = Dictionary['divisionLandings']['host']

export function localizeHostContent(copy: HostCopy) {
  return {
    hero: mergeLocalizedCopy(HOST_HERO, copy.hero),
    hostingSolutions: mergeLocalizedCopy(HOST_HOSTING_SOLUTIONS, copy.hostingSolutions),
    problem: mergeLocalizedCopy(HOST_PROBLEM, copy.problem),
    essentialsServices: mergeLocalizedCopy(HOST_ESSENTIALS_SERVICES, copy.essentialsServices),
    infrastructure: mergeLocalizedCopy(HOST_INFRASTRUCTURE, copy.infrastructure),
    process: mergeLocalizedCopy(HOST_PROCESS, copy.process),
    packages: mergeLocalizedCopy(HOST_PACKAGES, copy.packages),
    tools: mergeLocalizedCopy(HOST_TOOLS, copy.tools),
    faqHeader: mergeLocalizedCopy(HOST_FAQ_HEADER, copy.faqHeader),
    faqs: mergeLocalizedCopy(HOST_FAQS, copy.faqs),
  }
}

export type LocalizedHostContent = ReturnType<typeof localizeHostContent>
