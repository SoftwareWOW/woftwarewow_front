import type { DivisionId } from '@/i18n/division-paths'
import { DIVISION_LANDING_API_SLUG } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import type { CaseStudyListItem } from '@/lib/strapi/mappers/case-study'

/** Per-division Strapi collection, e.g. `softwarewow-projects`. */
export function divisionProjectsCollection(divisionId: DivisionId): string {
  return `${DIVISION_LANDING_API_SLUG[divisionId]}-projects`
}

/**
 * Same projects shown on each division landing OUR WORK / PORTFOLIO section.
 * Used so `/{division}/case-study` lists match the landing cards even when
 * Strapi is missing a row or uses a slightly different slug.
 */
export const DIVISION_LANDING_CASE_STUDY_SEEDS: Partial<
  Record<DivisionId, readonly CaseStudyListItem[]>
> = {
  softwareWow: [
    {
      slug: 'ccg-breakthrough',
      category: 'CONSULTING & PROFESSIONAL SERVICES',
      title: 'CCG Breakthrough',
      year: 2020,
      image: '/images/wow/Hero/project/case-study/ccg.png',
      alt: 'CCG Breakthrough case study',
    },
    {
      slug: 'smartek',
      category: 'TECHNOLOGY & SYSTEMS',
      title: 'Smartek Systems Canada',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/smartek.png',
      alt: 'Smartek Systems Canada case study',
    },
    {
      slug: 'inity-inc',
      category: 'PRODUCT & INNOVATION',
      title: 'Inity Inc',
      year: 2024,
      image: '/images/wow/Hero/project/case-study/InityInc.png',
      alt: 'Inity Inc case study',
    },
    {
      slug: 'davinci-lounge',
      category: 'HOSPITALITY & EXPERIENCE',
      title: 'DaVinci Lounge',
      year: 2023,
      image: '/images/wow/Hero/project/case-study/davinci.png',
      alt: 'DaVinci Lounge case study',
    },
  ],
  wowDesign: [
    {
      slug: 'inity-inc',
      category: 'Case Study',
      title: 'Inity Inc',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/InityInc.png',
      alt: 'Inity Inc case study',
    },
    {
      slug: 'ccg-breakthrough',
      category: 'Featured Case Study',
      title: 'CCG Breakthrough',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/ccg.png',
      alt: 'CCG Breakthrough case study',
    },
    {
      slug: 'yo-doner',
      category: 'Project',
      title: 'YoDoner',
      year: 2024,
      image: '/images/wow/Hero/project/case-study/yodoner.png',
      alt: 'Yo Doner project',
    },
  ],
  wowMarketing: [
    {
      slug: 'ccg-breakthrough',
      category: 'CONSULTING & PROFESSIONAL SERVICES',
      title: 'CCG Breakthrough',
      year: 2026,
      image: '/images/wow/Hero/project/case-study/ccg.png',
      alt: 'CCG Breakthrough case study',
    },
    {
      slug: 'davinci-lounge',
      category: 'RESTAURANT & HOSPITALITY',
      title: 'DaVinci Lounge',
      year: 2020,
      image: '/images/wow/Hero/project/case-study/davinci.png',
      alt: 'DaVinci Lounge project',
    },
    {
      slug: 'sonic-group-inc',
      category: 'BUSINESS & PROFESSIONAL SERVICES',
      title: 'Sonic Group Inc.',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/smartek.png',
      alt: 'Sonic Group Inc. case study',
    },
  ],
  wowSocial: [
    {
      slug: 'ccg-breakthrough',
      category: 'Case Study',
      title: 'CCG Breakthrough',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/ccg.png',
      alt: 'CCG Breakthrough case study',
    },
    {
      slug: 'yo-doner',
      category: 'Project',
      title: 'Yo Doner',
      year: 2024,
      image: '/images/wow/Hero/project/case-study/yodoner.png',
      alt: 'Yo Doner project',
    },
    {
      slug: 'inity-inc',
      category: 'Case Study',
      title: 'Inity Inc',
      year: 2025,
      image: '/images/wow/Hero/project/case-study/InityInc.png',
      alt: 'Inity Inc case study',
    },
  ],
}

/** Fallback category label on wowsuperagencyprojects when a division has no landing seed list. */
export const DIVISION_CASE_STUDY_CATEGORY: Partial<Record<DivisionId, string>> = {
  wowWebsites: 'Websites',
  wowIntelligence: 'AI & Automation',
}

export function divisionLandingCaseStudySlugs(divisionId: DivisionId): readonly string[] {
  return (DIVISION_LANDING_CASE_STUDY_SEEDS[divisionId] ?? []).map((item) => item.slug)
}

export function divisionLandingCaseStudySeeds(
  divisionId: DivisionId,
): readonly CaseStudyListItem[] {
  return DIVISION_LANDING_CASE_STUDY_SEEDS[divisionId] ?? []
}

export function divisionCaseStudyCategory(divisionId: DivisionId): string | undefined {
  return DIVISION_CASE_STUDY_CATEGORY[divisionId]
}
