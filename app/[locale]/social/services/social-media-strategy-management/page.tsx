import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import LearningEventsHero from '@/app/[locale]/for-you/learning-and-events/_components/LearningEventsHero'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import ManagementProcessSection from './_components/ManagementProcessSection'
import SocialDifferenceSection from './_components/SocialDifferenceSection'
import SocialGrowthPiecesSection from './_components/SocialGrowthPiecesSection'
import SocialToolkitSection from './_components/SocialToolkitSection'
import SocialWorkSection from './_components/SocialWorkSection'
import { CONTENT, SOCIAL_MEDIA_STRATEGY_MANAGEMENT_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'social.services.social-media-strategy-management' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: SOCIAL_MEDIA_STRATEGY_MANAGEMENT_PAGE_METADATA.title,
    description: SOCIAL_MEDIA_STRATEGY_MANAGEMENT_PAGE_METADATA.description,
    openGraph: {
      title: SOCIAL_MEDIA_STRATEGY_MANAGEMENT_PAGE_METADATA.title,
      description: SOCIAL_MEDIA_STRATEGY_MANAGEMENT_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/social/services/social-media-strategy-management`,
    },
  }
}

async function SocialMediaStrategyManagementPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, growthPieces, theDifference, managementProcess, socialToolkit, ourWork, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — design/services/ui-ux-digital-design §1 (Home-05 HeroV5 + image) */}
      <LearningEventsHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        trustLineHighlight={hero.trustLineHighlight}
        visual={hero.visual}
        images={[...hero.images]}
        headingId={hero.headingId}
      />
      {/* 2. Growth pieces — packages/business-growth §3 (Home-04 ServicesV5) */}
      <SocialGrowthPiecesSection
        eyebrow={growthPieces.eyebrow}
        title={growthPieces.title}
        description={growthPieces.description}
        items={[...growthPieces.items]}
      />
      {/* 3. Difference — /software §4 SoftwareWowProblemSection */}
      <SocialDifferenceSection
        eyebrow={theDifference.eyebrow}
        titleBefore={theDifference.titleBefore}
        titleAccent={theDifference.titleAccent}
        description={theDifference.description}
        problemLabel={theDifference.problemLabel}
        solutionLabel={theDifference.solutionLabel}
        problemSteps={[...theDifference.problemSteps]}
        solutionSteps={[...theDifference.solutionSteps]}
        footerSummary={theDifference.footerSummary}
        ctaLabel={theDifference.ctaLabel}
        ctaHref={theDifference.ctaHref}
      />
      {/* 4. Process — wowmarketing BuildCommunity (WoWProces numbers) */}
      <ManagementProcessSection
        eyebrow={managementProcess.eyebrow}
        titleBefore={managementProcess.titleBefore}
        titleAccent={managementProcess.titleAccent}
        description={managementProcess.description}
        steps={[...managementProcess.steps]}
      />
      {/* 5. Toolkit — accelerate AutomationTools (CreativeToolkit) */}
      <SocialToolkitSection
        eyebrow={socialToolkit.eyebrow}
        headline={socialToolkit.headline}
        description={socialToolkit.description}
        tools={[...socialToolkit.tools]}
      />
      {/* 6. Work — websites WebsitesPortfolioSection */}
      <SocialWorkSection
        eyebrow={ourWork.eyebrow}
        titleBefore={ourWork.titleBefore}
        titleAccent={ourWork.titleAccent}
        description={ourWork.description}
        projects={[...ourWork.projects]}
      />
      {/* 7. CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/social/services/social-media-strategy-management', pageMetadata)

export default withPageSchema(SocialMediaStrategyManagementPage, generateMetadata)
