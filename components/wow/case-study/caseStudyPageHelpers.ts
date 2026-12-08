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

export async function generateCaseStudyStaticParams() {
  const studies = getMarkDownData('data/case-study') as CaseStudyItem[]
  const slugSet = new Set(studies.map((study) => study.slug))

  try {
    const cmsSlugs = await getCaseStudySlugs('en-US')
    cmsSlugs.forEach((slug) => slugSet.add(slug))
  } catch {
    // Strapi unavailable at build time — markdown slugs only
  }

  return Array.from(slugSet, (slug) => ({ slug }))
}

export async function buildCaseStudyDetailsMetadata(
  slug: string,
  locale: Locale,
): Promise<Metadata> {
  const cms = await loadCaseStudyBySlug(slug, locale)

  if (cms?.seo?.title || cms?.seo?.description) {
    return {
      title: cms.seo.title,
      description: cms.seo.description,
    }
  }

  try {
    const studyFile = getMarkDownContent('data/case-study/', slug)
    const markdown = normalizeCaseStudyData(studyFile.data as Record<string, unknown>, slug)
    if (markdown?.title) {
      return { title: `${markdown.title} | Case Study` }
    }
  } catch {
    // fall through
  }

  return { title: 'Case Study' }
}
