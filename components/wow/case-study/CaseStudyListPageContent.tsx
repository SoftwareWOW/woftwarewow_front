import LayoutOne from '@/components/shared/LayoutOne'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import CaseStudyHero from '@/components/wow/case-study/CaseStudyHero'
import Projects from '@/components/wow/case-study/Projects'
import type { Locale } from '@/i18n/config'
import type { DivisionId } from '@/i18n/division-paths'
import { mapFooterResourceHeroForCaseStudy } from '@/lib/strapi/mappers/footer-resource-page'
import { loadFooterResourcePage } from '@/lib/strapi/load-footer-resource-page'
import { loadCaseStudyList } from '@/lib/strapi/load-case-study-list'

const PAGE_KEY = 'case-study' as const

type CaseStudyListPageContentProps = {
  locale: Locale
  /** List/detail base path, e.g. `/case-study` or `/software/case-study`. */
  basePath?: string
  ctaAriaLabel?: string
  /** When set, only projects related to this division are loaded from Strapi. */
  divisionId?: DivisionId
}

export default async function CaseStudyListPageContent({
  locale,
  basePath = '/case-study',
  ctaAriaLabel = 'Contact WOW Superagency',
  divisionId,
}: CaseStudyListPageContentProps) {
  const cms = await loadFooterResourcePage(PAGE_KEY, locale)
  const hero = mapFooterResourceHeroForCaseStudy(cms.raw) ?? {}
  const projects = await loadCaseStudyList(locale, divisionId)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
        <CaseStudyHero {...hero} />
        <Projects
          projects={projects.length ? projects : undefined}
          basePath={basePath}
          locale={locale}
          allowStaticFallback={!divisionId}
        />
        <WowGrowthCta
          accentText="Ready to"
          mainText="Grow?"
          ariaLabel={ctaAriaLabel}
        />
      </div>
    </LayoutOne>
  )
}
