import LayoutOne from '@/components/shared/LayoutOne'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import CaseStudyAboutClient from '@/components/wow/case-study/CaseStudyAboutClient'
import CaseStudyApproach from '@/components/wow/case-study/CaseStudyApproach'
import CaseStudyBusinessGoals from '@/components/wow/case-study/CaseStudyBusinessGoals'
import CaseStudyChallenge from '@/components/wow/case-study/CaseStudyChallenge'
import CaseStudyDetailsHero from '@/components/wow/case-study/CaseStudyDetailsHero'
import CaseStudyHighlights from '@/components/wow/case-study/CaseStudyHighlights'
import CaseStudySuccessMetrics from '@/components/wow/case-study/CaseStudySuccessMetrics'
import CaseStudyTargetAudience from '@/components/wow/case-study/CaseStudyTargetAudience'
import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'
import type { Locale } from '@/i18n/config'
import type { DivisionId } from '@/i18n/division-paths'
import { getDictionary } from '@/i18n/dictionary'
import { normalizeCaseStudyData } from '@/lib/case-study/normalizeCaseStudyData'
import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { loadCaseStudyBySlug } from '@/lib/strapi/load-case-study'
import {
  mapStrapiTestimonialExtras,
  mapStrapiTestimonials,
} from '@/lib/strapi/mappers/superagency'
import getMarkDownContent from '@/utils/GetMarkDownContent'
import { notFound } from 'next/navigation'

type CaseStudyDetailsPageContentProps = {
  locale: Locale
  slug: string
  ctaAriaLabel?: string
  /** When set, only load a project that belongs to this division. */
  divisionId?: DivisionId
}

function loadMarkdownCaseStudy(slug: string) {
  try {
    const studyFile = getMarkDownContent('data/case-study/', slug)
    return normalizeCaseStudyData(studyFile.data as Record<string, unknown>, slug)
  } catch {
    return null
  }
}

export default async function CaseStudyDetailsPageContent({
  locale,
  slug,
  ctaAriaLabel = 'Contact WOW Superagency',
  divisionId,
}: CaseStudyDetailsPageContentProps) {
  const dictionary = await getDictionary(locale)
  const [cms, homepageCms] = await Promise.all([
    loadCaseStudyBySlug(slug, locale, divisionId),
    getSuperagencyHomepage(locale),
  ])
  // Markdown fallback is Superagency-only — division pages stay Strapi-scoped.
  const study = cms?.study ?? (divisionId ? null : loadMarkdownCaseStudy(slug))

  if (!study) {
    notFound()
  }

  const superAgencyClient = mapStrapiTestimonials(
    homepageCms.testimonials,
    dictionary.superAgencyClient,
  )
  const testimonialExtras = mapStrapiTestimonialExtras(homepageCms.testimonials)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
        <CaseStudyDetailsHero study={study} />
        <CaseStudyAboutClient
          paragraphs={study.aboutClient}
          image={study.clientImage}
        />
        <CaseStudyChallenge
          paragraphs={study.challengeParagraphs}
          beforeImage={study.challengeBeforeImage}
          afterImage={study.challengeAfterImage}
        />
        <CaseStudyApproach
          intro={study.approachIntro}
          callout={study.approachCallout}
          paragraphs={study.approachParagraphs}
        />
        <CaseStudyBusinessGoals
          goals={study.businessGoals}
          image={study.businessGoalsImage}
        />
        <CaseStudyTargetAudience audiences={study.targetAudience} />
        <CaseStudyHighlights
          testimonial={study.testimonial}
          highlights={study.highlights}
        />
        <CaseStudySuccessMetrics metrics={study.successMetrics} />
        <WowSuperAgencyClient
          superAgencyClient={superAgencyClient}
          clientImages={
            Object.keys(testimonialExtras.clientImages).length
              ? testimonialExtras.clientImages
              : undefined
          }
          reviewCaseStudies={
            Object.keys(testimonialExtras.reviewCaseStudies).length
              ? testimonialExtras.reviewCaseStudies
              : undefined
          }
        />
        <div className="mb-3">
          <WowGrowthCta
            accentText="Ready to"
            mainText="Grow?"
            ariaLabel={ctaAriaLabel}
          />
        </div>
      </div>
    </LayoutOne>
  )
}

export { loadMarkdownCaseStudy }
