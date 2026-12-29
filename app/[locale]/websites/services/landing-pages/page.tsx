import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import BiPredictiveHero from '@/app/[locale]/intelligence/services/business-intelligence-predictive-insights/_components/BiPredictiveHero'
import LandingPagesProcessSection from './_components/LandingPagesProcessSection'
import LandingPagesWhatWeBuildSection from './_components/LandingPagesWhatWeBuildSection'
import EcommerceWebsitesChallengeSection from '@/app/[locale]/websites/services/ecommerce-websites/_components/EcommerceWebsitesChallengeSection'
import BusinessWebsitesTechnologiesSection from '@/app/[locale]/websites/services/business-websites/_components/BusinessWebsitesTechnologiesSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import LandingPagesAdvantageSection from './_components/LandingPagesAdvantageSection'
import { CONTENT, LANDING_PAGES_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'websites.services.landing-pages' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: LANDING_PAGES_PAGE_METADATA.title,
    description: LANDING_PAGES_PAGE_METADATA.description,
    openGraph: {
      title: LANDING_PAGES_PAGE_METADATA.title,
      description: LANDING_PAGES_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/websites/services/landing-pages`,
    },
  }
}

async function LandingPagesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, challenge, whatWeBuild, advantage, process, technologies, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — design/DesignHero (BiPredictiveHero) */}
      <BiPredictiveHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        media={hero.media}
        headingId={hero.headingId}
      />
      {/* 2. Challenge — ecommerce-websites §2 (EcommerceWebsitesChallengeSection) */}
      <EcommerceWebsitesChallengeSection
        eyebrow={challenge.eyebrow}
        titleBefore={challenge.titleBefore}
        titleAccent={challenge.titleAccent}
        titleSuffix={challenge.titleSuffix}
        description={challenge.description}
        capabilityCards={[...challenge.capabilityCards]}
      />
      {/* 3. What we build — BiPredictiveIntelligenceSection grid, static cards (no icons / hover) */}
      <LandingPagesWhatWeBuildSection
        eyebrow={whatWeBuild.eyebrow}
        titleBefore={whatWeBuild.titleBefore}
        titleAccent={whatWeBuild.titleAccent}
        description={whatWeBuild.description}
        capabilityCards={[...whatWeBuild.capabilityCards]}
        sectionId={whatWeBuild.sectionId}
      />
      {/* 4. Advantage — BuiltAroundPeople (mockup left) */}
      <LandingPagesAdvantageSection
        eyebrow={advantage.eyebrow}
        title={advantage.title}
        description={advantage.description}
        benefits={[...advantage.benefits]}
        image={advantage.image}
        sectionId={advantage.sectionId}
      />
      {/* 5. Process — analytics ModernizationPath (LaunchPath / ServiceProces) */}
      <LandingPagesProcessSection
        eyebrow={process.eyebrow}
        title={process.title}
        description={process.description}
        steps={[...process.steps]}
      />
      {/* 6. Technologies — business-websites BusinessWebsitesTechnologiesSection */}
      <BusinessWebsitesTechnologiesSection
        eyebrow={technologies.eyebrow}
        headlineBefore={technologies.headlineBefore}
        headlineAccent={technologies.headlineAccent}
        description={technologies.description}
        tools={[...technologies.tools]}
      />
      {/* 7. CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/websites/services/landing-pages', pageMetadata)

export default withPageSchema(LandingPagesPage, generateMetadata)
