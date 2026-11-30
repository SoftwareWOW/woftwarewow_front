import CreativeProcessSection from '@/app/[locale]/design/services/brand-identity-strategy/_components/CreativeProcessSection'
import BrandingCreativeHero from '@/app/[locale]/for-you/branding-and-creative/_components/BrandingCreativeHero'
import HubExploreSection from '@/app/[locale]/hub/_components/HubExploreSection'
import MarketingUseCaseAdvantageSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseAdvantageSection'
import EcommerceWebsitesChallengeSection from '@/app/[locale]/websites/services/ecommerce-websites/_components/EcommerceWebsitesChallengeSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { CONTENT, DESIGN_CREATIVITY_PAGE_METADATA } from './_content/page-content'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: DESIGN_CREATIVITY_PAGE_METADATA.title,
    description: DESIGN_CREATIVITY_PAGE_METADATA.description,
    openGraph: {
      title: DESIGN_CREATIVITY_PAGE_METADATA.title,
      description: DESIGN_CREATIVITY_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/hub/services/design-creativity`,
    },
  }
}

export default async function HubDesignCreativityPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const { hero, challenge, whatYoullLearn, advantage, howItWorks, cta } = CONTENT

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero from for-you/branding-and-creative (Home-04 HeroV11 floating images) */}
      <BrandingCreativeHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        images={[...hero.images]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        headingId="hub-design-creativity-hero-heading"
      />

      {/* 2. The Creative Challenge from websites/ecommerce-websites (IntelligentAutomation 2×2 flip cards) */}
      <EcommerceWebsitesChallengeSection
        eyebrow={challenge.eyebrow}
        titleBefore={challenge.titleBefore}
        titleAccent={challenge.titleAccent}
        titleSuffix={challenge.titleSuffix}
        description={challenge.description}
        capabilityCards={[...challenge.capabilityCards]}
      />

      {/* 3. What You'll Learn from hub HubExploreSection (image + title topic grid) */}
      <HubExploreSection section={whatYoullLearn} useCmsTopics centeredHeader />

      {/* 4. Your Creative Advantage from intelligence MarketingUseCaseAdvantageSection (Home-02 ProcessV2) */}
      <MarketingUseCaseAdvantageSection
        eyebrow={advantage.eyebrow}
        title={advantage.title}
        titleAccent={advantage.titleAccent}
        description={advantage.description}
        pillars={[...advantage.pillars]}
        centerCards
      />

      {/* 5. How It Works from design CreativeProcessSection (watermark numbered process) */}
      <CreativeProcessSection
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        description={howItWorks.description}
        steps={[...howItWorks.steps]}
      />

      {/* 6. General CTA from WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}
