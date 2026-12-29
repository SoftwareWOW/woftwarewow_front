import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import SalesJourneyGap from '@/app/[locale]/accelerate/services/sales-process-optimization/_components/SalesJourneyGap'
import SpeakingMediaPresenceHero from '@/app/[locale]/events/_components/SpeakingMediaPresenceHero'
import CustomerServiceUseCaseExperienceSection from '@/app/[locale]/intelligence/use-cases/customer-service/_components/CustomerServiceUseCaseExperienceSection'
import EcommerceWebsitesChallengeSection from '@/app/[locale]/websites/services/ecommerce-websites/_components/EcommerceWebsitesChallengeSection'
import LandingPagesProcessSection from '@/app/[locale]/websites/services/landing-pages/_components/LandingPagesProcessSection'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { CONFERENCES_SUMMITS_PAGE_METADATA, CONTENT } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'events.solutions.conferences-summits' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: CONFERENCES_SUMMITS_PAGE_METADATA.title,
    description: CONFERENCES_SUMMITS_PAGE_METADATA.description,
    openGraph: {
      title: CONFERENCES_SUMMITS_PAGE_METADATA.title,
      description: CONFERENCES_SUMMITS_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/events/solutions/conferences-summits`,
    },
  }
}

async function ConferencesSummitsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, challenge, whatWeCreate, eventImpact, process, cta } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — events SpeakingMediaPresenceHero (EventsHero / HospitalityHero full-bleed) */}
      <SpeakingMediaPresenceHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        primaryCta={hero.primaryCta}
        primaryCtaHref={hero.primaryCtaHref}
        secondaryCta={hero.secondaryCta}
        secondaryCtaHref={hero.secondaryCtaHref}
        image={hero.image}
        headingId="conferences-summits-hero-heading"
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

      {/* 3. What We Create — accelerate SalesJourneyGap (Home-19 ElevateBrandV2) */}
      <SalesJourneyGap
        eyebrow={whatWeCreate.eyebrow}
        title={whatWeCreate.title}
        accentTitle={whatWeCreate.accentTitle}
        body={whatWeCreate.body}
        stages={[...whatWeCreate.stages]}
      />

      {/* 4. The Event Impact — CustomerServiceUseCaseExperienceSection (Home-02 ProcessV2 four columns) */}
      <CustomerServiceUseCaseExperienceSection
        eyebrow={eventImpact.eyebrow}
        title={eventImpact.title}
        description={eventImpact.description}
        pillars={[...eventImpact.pillars]}
      />

      {/* 5. Our Event Process — websites LandingPagesProcessSection (analytics ModernizationPath 4-step timeline) */}
      <LandingPagesProcessSection
        eyebrow={process.eyebrow}
        titleBefore={process.titleBefore}
        titleAccent={process.titleAccent}
        description={process.description}
        steps={[...process.steps]}
      />

      {/* 6. General CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/events/solutions/conferences-summits', pageMetadata)

export default withPageSchema(ConferencesSummitsPage, generateMetadata)
