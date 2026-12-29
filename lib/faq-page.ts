import { CORE_FAQS, type CoreFaq } from '@/data/coreFaqs'
import type { Locale } from '@/i18n/config'
import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { loadFooterResourcePage } from '@/lib/strapi/load-footer-resource-page'
import { mapFooterResourceFaqItems } from '@/lib/strapi/mappers/footer-resource-page'
import { cache } from 'react'

const key = (question: string) => question.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

/** Questions on /faq: the page's own list in Strapi, or else the shared FAQ list, after the basic questions. */
export const loadFaqItems = cache(async (locale: Locale): Promise<CoreFaq[]> => {
  const page = await loadFooterResourcePage('faq', locale)
  const own = mapFooterResourceFaqItems(page.raw)
  const cms = own ?? (await getSuperagencyHomepage(locale)).faqs
  const items = [...CORE_FAQS[locale], ...cms.map(({ question, answer }) => ({ question: question.trim(), answer: answer.trim() }))]
  return [...new Map(items.map((item) => [key(item.question), item])).values()]
})
