import type { Locale } from '@/i18n/config'
import type { CaseStudyItem } from '@/lib/case-study/types'
import { getCaseStudySlugs } from '@/lib/strapi/fetchers/case-study'
import { loadCaseStudyBySlug } from '@/lib/strapi/load-case-study'
import {
  buildFooterResourceMetadata,
} from '@/lib/strapi/load-footer-resource-page'
import getMarkDownData from '@/utils/GetMarkDownData'
import type { Metadata } from 'next'
import { normalizeCaseStudyData } from '@/lib/case-study/normalizeCaseStudyData'
import getMarkDownContent from '@/utils/GetMarkDownContent'
import { divisionSlugById, type DivisionId } from '@/i18n/division-paths'

const PAGE_KEY = 'case-study' as const

export function getDivisionCaseStudyBasePath(divisionId: DivisionId): string {
  return `/${divisionSlugById[divisionId]}/case-study`
}

export async function buildCaseStudyListMetadata(locale: Locale): Promise<Metadata> {
  return buildFooterResourceMetadata(PAGE_KEY, locale, { title: 'Case Study' })
}

export async function generateCaseStudyStaticParams(divisionId?: DivisionId) {
  const slugSet = new Set<string>()

  if (!divisionId) {
    const studies = getMarkDownData('data/case-study') as CaseStudyItem[]
    studies.forEach((study) => {
      if (study.slug) slugSet.add(study.slug)
    })
  }

  try {
    const cmsSlugs = await getCaseStudySlugs('en-US', divisionId)
    cmsSlugs.forEach((slug) => slugSet.add(slug))
  } catch {
    // Strapi unavailable at build time — markdown/superagency slugs only
  }

  return Array.from(slugSet, (slug) => ({ slug }))
}

export async function buildCaseStudyDetailsMetadata(
  slug: string,
  locale: Locale,
  divisionId?: DivisionId,
): Promise<Metadata> {
  const cms = await loadCaseStudyBySlug(slug, locale, divisionId)

  if (cms?.seo?.title || cms?.seo?.description) {
    return {
      title: cms.seo.title,
      description: cms.seo.description,
    }
  }

  if (!divisionId) {
    try {
      const studyFile = getMarkDownContent('data/case-study/', slug)
      const markdown = normalizeCaseStudyData(studyFile.data as Record<string, unknown>, slug)
      if (markdown?.title) {
        return { title: `${markdown.title} | Case Study` }
      }
    } catch {
      // fall through
    }
  }

  return { title: 'Case Study' }
}
