import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import CreativeProcessSection from '@/app/[locale]/design/services/brand-identity-strategy/_components/CreativeProcessSection'
import AiCapabilities from '@/app/[locale]/for-you/ai-and-automation/_components/AiCapabilities'
import IntelligentAutomationHero from '@/app/[locale]/intelligence/services/intelligent-automation/_components/IntelligentAutomationHero'
import MarketingUseCaseAdvantageSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseAdvantageSection'
import SalesJourneyGap from '@/app/[locale]/accelerate/services/lead-generation/_components/SalesJourneyGap'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { CONTENT, MARKETING_GROWTH_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'hub.services.marketing-growth' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: MARKETING_GROWTH_PAGE_METADATA.title,
    description: MARKETING_GROWTH_PAGE_METADATA.description,
    openGraph: {
      title: MARKETING_GROWTH_PAGE_METADATA.title,
      description: MARKETING_GROWTH_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/hub/services/marketing-growth`,
    },
  }
}

async function HubMarketingGrowthPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, challenge, whatYoullLearn, advantage, howItWorks, cta } = applyNavPageImages(CONTENT, navImageUrls)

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
        headingId="hub-marketing-growth-hero-heading"
        breakBeforeItalic={false}
      />

      {/* 2. The Learning Challenge — accelerate SalesJourneyGap (Home-19 ElevateBrandV2 numbered rows) */}
      <SalesJourneyGap
        eyebrow={challenge.eyebrow}
        title={challenge.title}
        body={challenge.body}
        stages={[...challenge.stages]}
      />

      {/* 3. What You'll Learn — for-you AiCapabilities (Home-13 ServicesV12 6 hover-flip cards) */}
      <AiCapabilities
        eyebrow={whatYoullLearn.eyebrow}
        title={whatYoullLearn.title}
        items={[...whatYoullLearn.items]}
        showLearnMore={false}
      />

      {/* 4. Your Growth Advantage — intelligence MarketingUseCaseAdvantageSection (Home-02 ProcessV2 hover columns) */}
      <MarketingUseCaseAdvantageSection
        eyebrow={advantage.eyebrow}
        title={advantage.title}
        description={advantage.description}
        pillars={[...advantage.pillars]}
        centerCards
      />

      {/* 5. How It Works — design CreativeProcessSection (watermark numbered process) */}
      <CreativeProcessSection
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        description={howItWorks.description}
        steps={[...howItWorks.steps]}
      />

      {/* 6. General CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/hub/services/marketing-growth', pageMetadata)

export default withPageSchema(HubMarketingGrowthPage, generateMetadata)
