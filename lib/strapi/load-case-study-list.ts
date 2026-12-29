import { matchesCaseStudySlug } from '@/lib/case-study/slug'
import type { Locale } from '@/i18n/config'
import type { DivisionId } from '@/i18n/division-paths'
import { divisionLandingCaseStudySeeds } from '@/lib/strapi/case-study-division'
import { getCaseStudyProjects } from '@/lib/strapi/fetchers/case-study'
import {
  mapStrapiCaseStudyListItems,
  type CaseStudyListItem,
} from '@/lib/strapi/mappers/case-study'
import type { StrapiCaseStudyProject } from '@/lib/strapi/types/case-study'
import getMarkDownData from '@/utils/GetMarkDownData'

/** Projects that are not in Strapi have no page under a division: only a few exist as files on the main list. */
function hrefWithoutCms(slug: string): string {
  const hasFile = getMarkDownData('data/case-study').some((study) => study.slug === slug)
  return hasFile ? `/case-study/${slug}` : '/case-study'
}

function mergeDivisionSeedsWithCms(
  seeds: readonly CaseStudyListItem[],
  cmsProjects: StrapiCaseStudyProject[],
): CaseStudyListItem[] {
  const mappedCms = mapStrapiCaseStudyListItems(cmsProjects)

  return seeds.map((seed) => {
    const cmsIndex = cmsProjects.findIndex((project) =>
      matchesCaseStudySlug(project, seed.slug),
    )
    if (cmsIndex < 0) return { ...seed, href: hrefWithoutCms(seed.slug) }

    const mapped = mappedCms[cmsIndex]
    if (!mapped) return { ...seed, href: hrefWithoutCms(seed.slug) }

    return {
      ...seed,
      title: mapped.title || seed.title,
      year: mapped.year || seed.year,
      // Keep the landing URL slug so links stay stable (davinci-lounge, not da-vinci-lounge).
      slug: seed.slug,
      category: seed.category || mapped.category,
      image: mapped.image || seed.image,
      alt: mapped.alt || seed.alt,
    }
  })
}

export async function loadCaseStudyList(
  locale: Locale,
  divisionId?: DivisionId,
): Promise<CaseStudyListItem[]> {
  const projects = await getCaseStudyProjects(locale, divisionId)

  if (process.env.NODE_ENV === 'development') {
    const scope = divisionId ? `division=${divisionId}` : 'superagency'
    console.info(
      `[Strapi] Case study list (${locale}, ${scope}): ${
        projects.length ?
          `${projects.length} project(s)`
        : 'empty — using landing seeds / static fallback'
      }`,
    )
  }

  if (!divisionId) {
    if (!projects.length) return []
    return mapStrapiCaseStudyListItems(projects)
  }

  const seeds = divisionLandingCaseStudySeeds(divisionId)
  if (seeds.length) {
    return mergeDivisionSeedsWithCms(seeds, projects)
  }

  if (!projects.length) return []
  return mapStrapiCaseStudyListItems(projects)
}
