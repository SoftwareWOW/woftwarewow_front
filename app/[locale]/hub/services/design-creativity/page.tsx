import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import CreativeProcessSection from '@/app/[locale]/design/services/brand-identity-strategy/_components/CreativeProcessSection'
import DesignHero from '@/app/[locale]/design/_components/DesignHero'
import MarketingUseCaseAdvantageSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseAdvantageSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import DesignCreativityChallengeSection from './_components/DesignCreativityChallengeSection'
import { CONTENT, DESIGN_CREATIVITY_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'hub.services.design-creativity' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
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

async function HubDesignCreativityPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, whatYoullLearn, advantage, howItWorks, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero from design DesignHero (hover image gallery) */}
      <DesignHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        images={hero.images}
        headingId="hub-design-creativity-hero-heading"
        useStaticImages
      />

      {/* 2. What You'll Learn — homepage-03 PortfolioV3 2-col grid */}
      <DesignCreativityChallengeSection
        eyebrow={whatYoullLearn.eyebrow}
        titleBefore={whatYoullLearn.titleBefore}
        titleAccent={whatYoullLearn.titleAccent}
        description={whatYoullLearn.description}
        items={[...whatYoullLearn.items]}
      />

      {/* 3. Your Creative Advantage from intelligence MarketingUseCaseAdvantageSection (Home-02 ProcessV2) */}
      <MarketingUseCaseAdvantageSection
        eyebrow={advantage.eyebrow}
        title={advantage.title}
        titleAccent={advantage.titleAccent}
        description={advantage.description}
        pillars={[...advantage.pillars]}
        centerCards
      />

      {/* 4. How It Works from design CreativeProcessSection (watermark numbered process) */}
      <CreativeProcessSection
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        description={howItWorks.description}
        steps={[...howItWorks.steps]}
      />

      {/* 5. General CTA from WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/hub/services/design-creativity', pageMetadata)

export default withPageSchema(HubDesignCreativityPage, generateMetadata)
