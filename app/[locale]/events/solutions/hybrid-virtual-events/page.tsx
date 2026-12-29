import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import IntelligentAutomationHero from '@/app/[locale]/intelligence/services/intelligent-automation/_components/IntelligentAutomationHero'
import MarketingUseCaseAdvantageSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseAdvantageSection'
import MarketingUseCaseApproachSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseApproachSection'
import OperationsUseCasePoweredSection from '@/app/[locale]/intelligence/use-cases/operations/_components/OperationsUseCasePoweredSection'
import EcommerceWebsitesChallengeSection from '@/app/[locale]/websites/services/ecommerce-websites/_components/EcommerceWebsitesChallengeSection'
import EcommerceWebsitesTechnologiesSection from '@/app/[locale]/websites/services/ecommerce-websites/_components/EcommerceWebsitesTechnologiesSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { CONTENT, HYBRID_VIRTUAL_EVENTS_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'events.solutions.hybrid-virtual-events' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: HYBRID_VIRTUAL_EVENTS_PAGE_METADATA.title,
    description: HYBRID_VIRTUAL_EVENTS_PAGE_METADATA.description,
    openGraph: {
      title: HYBRID_VIRTUAL_EVENTS_PAGE_METADATA.title,
      description: HYBRID_VIRTUAL_EVENTS_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/events/solutions/hybrid-virtual-events`,
    },
  }
}

async function HybridVirtualEventsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, challenge, whatWeCreate, connectedAdvantage, process, technology, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — intelligence IntelligentAutomationHero (Home-19 HeroV19 single media) */}
      <IntelligentAutomationHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        images={[...hero.images]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        headingId="hybrid-virtual-events-hero-heading"
        breakBeforeItalic={false}
      />

      {/* 2. The Challenge — ecommerce EcommerceWebsitesChallengeSection (IntelligentAutomation 2×2 flip cards) */}
      <EcommerceWebsitesChallengeSection
        eyebrow={challenge.eyebrow}
        titleBefore={challenge.titleBefore}
        titleAccent={challenge.titleAccent}
        titleSuffix={challenge.titleSuffix}
        description={challenge.description}
        capabilityCards={[...challenge.capabilityCards]}
      />

      {/* 3. What We Create — operations OperationsUseCasePoweredSection (image + vertical numbered steps) */}
      <OperationsUseCasePoweredSection
        eyebrow={whatWeCreate.eyebrow}
        titleBefore={whatWeCreate.titleBefore}
        titleAccent={whatWeCreate.titleAccent}
        description={whatWeCreate.description}
        steps={[...whatWeCreate.steps]}
        image={whatWeCreate.image}
        sectionId={whatWeCreate.sectionId}
      />

      {/* 4. The Connected Advantage — intelligence MarketingUseCaseAdvantageSection (Home-02 ProcessV2 four hover columns) */}
      <MarketingUseCaseAdvantageSection
        eyebrow={connectedAdvantage.eyebrow}
        title={connectedAdvantage.title}
        description={connectedAdvantage.description}
        pillars={[...connectedAdvantage.pillars]}
      />

      {/* 5. Our Event Process — marketing MarketingUseCaseApproachSection (Home-19 ProcessV10 STEP pill cards) */}
      <MarketingUseCaseApproachSection
        eyebrow={process.eyebrow}
        titleBefore={process.titleBefore}
        titleAccent={process.titleAccent}
        description={process.description}
        steps={[...process.steps]}
      />

      {/* 6. Event Technologies — ecommerce EcommerceWebsitesTechnologiesSection (logos row) */}
      <EcommerceWebsitesTechnologiesSection
        eyebrow={technology.eyebrow}
        headlineBefore={technology.headlineBefore}
        headlineAccent={technology.headlineAccent}
        description={technology.description}
        tools={[...technology.tools]}
      />

      {/* 7. General CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/events/solutions/hybrid-virtual-events', pageMetadata)

export default withPageSchema(HybridVirtualEventsPage, generateMetadata)
