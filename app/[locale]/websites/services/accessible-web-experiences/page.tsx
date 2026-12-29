import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import AccessibleWebHero from './_components/AccessibleWebHero'
import AccessibleWebAdvantageSection from './_components/AccessibleWebAdvantageSection'
import { CONTENT, ACCESSIBLE_WEB_EXPERIENCES_PAGE_METADATA } from './_content/page-content'
import OperationsUseCasePoweredSection from '@/app/[locale]/intelligence/use-cases/operations/_components/OperationsUseCasePoweredSection'
import BusinessWebsitesChallengeSection from '@/app/[locale]/websites/services/business-websites/_components/BusinessWebsitesChallengeSection'
import MarketingUseCaseApproachSection from '@/app/[locale]/intelligence/use-cases/marketing/_components/MarketingUseCaseApproachSection'
import AiAssistantsSolutionRowsSection from '@/app/[locale]/intelligence/services/ai-assistants-chatbots/_components/AiAssistantsSolutionRowsSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'websites.services.accessible-web-experiences' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: ACCESSIBLE_WEB_EXPERIENCES_PAGE_METADATA.title,
    description: ACCESSIBLE_WEB_EXPERIENCES_PAGE_METADATA.description,
    openGraph: {
      title: ACCESSIBLE_WEB_EXPERIENCES_PAGE_METADATA.title,
      description: ACCESSIBLE_WEB_EXPERIENCES_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/websites/services/accessible-web-experiences`,
    },
  }
}

async function AccessibleWebExperiencesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, challenge, whatWeImprove, advantage, process, approach, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — for-you/sales-and-revenue SalesRevenueHero (Home-25 HeroV25) */}
      <AccessibleWebHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        images={[...hero.images]}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        headingId={hero.headingId}
      />
      {/* 2. Challenge — business-websites §2 BusinessWebsitesChallengeSection */}
      <BusinessWebsitesChallengeSection
        eyebrow={challenge.eyebrow}
        titleBefore={challenge.titleBefore}
        titleAccent={challenge.titleAccent}
        titleSuffix={challenge.titleSuffix}
        description={challenge.description}
        capabilityCards={[...challenge.capabilityCards]}
      />
      {/* 3. What we improve — ecommerce §3 OperationsUseCasePoweredSection */}
      <OperationsUseCasePoweredSection
        eyebrow={whatWeImprove.eyebrow}
        titleBefore={whatWeImprove.titleBefore}
        titleAccent={whatWeImprove.titleAccent}
        description={whatWeImprove.description}
        steps={[...whatWeImprove.steps]}
        image={whatWeImprove.image}
        sectionId={whatWeImprove.sectionId}
      />
      {/* 4. Advantage — AiAssistantsInActionSection (Home-19 OurExpertiseV2) */}
      <AccessibleWebAdvantageSection
        eyebrow={advantage.eyebrow}
        title={advantage.title}
        description={advantage.description}
        items={[...advantage.items]}
      />
      {/* 5. Process — business-websites MarketingUseCaseApproachSection (STEP pills) */}
      <MarketingUseCaseApproachSection
        eyebrow={process.eyebrow}
        titleBefore={process.titleBefore}
        titleAccent={process.titleAccent}
        description={process.description}
        steps={[...process.steps]}
      />
      {/* 6. Approach — ai-assistants AiAssistantsSolutionRowsSection (SocialApproach) */}
      <AiAssistantsSolutionRowsSection
        eyebrow={approach.eyebrow}
        title={approach.title}
        steps={[...approach.steps]}
      />
      {/* 7. CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/websites/services/accessible-web-experiences', pageMetadata)

export default withPageSchema(AccessibleWebExperiencesPage, generateMetadata)
