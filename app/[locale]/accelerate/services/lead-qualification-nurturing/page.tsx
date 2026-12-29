import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import { CONTENT, LEAD_QUALIFICATION_NURTURING_PAGE_METADATA } from './_content/page-content'
import MarketingGrowthHero from './_components/MarketingGrowthHero'
import GrowthChallenges from './_components/GrowthChallenges'
import EverythingToGrow from './_components/EverythingToGrow'
import ConnectedGrowthSystem from './_components/ConnectedGrowthSystem'
import BuiltAroundGoals from './_components/BuiltAroundGoals'
import SpecialistTeams from './_components/SpecialistTeams'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'accelerate.services.lead-qualification-nurturing' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: LEAD_QUALIFICATION_NURTURING_PAGE_METADATA.title,
    description: LEAD_QUALIFICATION_NURTURING_PAGE_METADATA.description,
    openGraph: {
      title: LEAD_QUALIFICATION_NURTURING_PAGE_METADATA.title,
      description: LEAD_QUALIFICATION_NURTURING_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/accelerate/services/lead-qualification-nurturing`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, growthChallenges, everythingToGrow, connectedGrowthSystem, builtAroundGoals, specialistTeams, cta } = applyNavPageImages(CONTENT, navImageUrls)

  const { primaryCta, ...heroProps } = hero

  const { frameworkStages, footerTagline, ctaLabel: frameworkCtaLabel, ...frameworkHeader } = connectedGrowthSystem

  const { variant, ...specialistTeamsProps } = specialistTeams

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <MarketingGrowthHero {...heroProps} primaryCta={primaryCta} />
      <GrowthChallenges {...growthChallenges} />
      <EverythingToGrow {...everythingToGrow} />
      <ConnectedGrowthSystem
        {...frameworkHeader}
        frameworkStages={frameworkStages}
        footerTagline={footerTagline}
        ctaLabel={frameworkCtaLabel}
      />
      <BuiltAroundGoals {...builtAroundGoals} />
      <SpecialistTeams variant={variant} {...specialistTeamsProps} />
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/accelerate/services/lead-qualification-nurturing', pageMetadata)

export default withPageSchema(Page, generateMetadata)
