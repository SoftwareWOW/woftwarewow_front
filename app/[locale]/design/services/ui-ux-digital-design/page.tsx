import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import LearningEventsHero from '@/app/[locale]/for-you/learning-and-events/_components/LearningEventsHero'
import PlatformPresence from '@/app/[locale]/for-you/social-and-community/_components/PlatformPresence'
import BuiltAroundPeople from '@/app/[locale]/softwarewow/services/product-design-prototyping/_components/BuiltAroundPeople'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import BrandIdentityWorkSection from '../brand-identity-strategy/_components/BrandIdentityWorkSection'
import CreativeProcessSection from '../brand-identity-strategy/_components/CreativeProcessSection'
import CreativeToolkit from '../brand-identity-strategy/_components/CreativeToolkit'
import { CONTENT, UI_UX_DIGITAL_DESIGN_PAGE_METADATA } from './_content/page-content'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'design.services.ui-ux-digital-design' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: UI_UX_DIGITAL_DESIGN_PAGE_METADATA.title,
    description: UI_UX_DIGITAL_DESIGN_PAGE_METADATA.description,
    openGraph: {
      title: UI_UX_DIGITAL_DESIGN_PAGE_METADATA.title,
      description: UI_UX_DIGITAL_DESIGN_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/design/services/ui-ux-digital-design`,
    },
  }
}

async function UiUxDigitalDesignPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const {
    hero,
    platformPresence,
    designedAroundPeople,
    creativeProcess,
    creativeToolkit,
    ourWork,
    cta,
  } = applyNavPageImages(CONTENT, navImageUrls)

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      {/* 1. Hero — Home-05 HeroV5 */}
      <LearningEventsHero
        badgeTitle={hero.badgeTitle}
        title={hero.title}
        italicTitle={hero.italicTitle}
        description={hero.description}
        trustLineHighlight={hero.trustLineHighlight}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        visual={hero.visual}
        images={[...hero.images]}
        headingId={hero.headingId}
      />
      {/* 2. What we design — for-you/social-and-community §4 PlatformPresence (Home-14 ServicesV13) */}
      <PlatformPresence
        eyebrow={platformPresence.eyebrow}
        title={platformPresence.title}
        accentTitle={platformPresence.accentTitle}
        titleSuffix={platformPresence.titleSuffix}
        description={platformPresence.description}
        image={platformPresence.image}
        items={[...platformPresence.items]}
      />
      {/* 3. Designed around people — Home-13 AboutHoverImages + WhyChooseUs borders */}
      <BuiltAroundPeople
        eyebrow={designedAroundPeople.eyebrow}
        titleBefore={designedAroundPeople.titleBefore}
        titleAccent={designedAroundPeople.titleAccent}
        description={designedAroundPeople.description}
        benefits={[...designedAroundPeople.benefits]}
        collageImage={designedAroundPeople.collageImage}
        showStageGallery={designedAroundPeople.showStageGallery}
        headerLayout={designedAroundPeople.headerLayout}
      />
      {/* 4. Process — wowmarketing MarketingProcessSection */}
      <CreativeProcessSection {...creativeProcess} steps={[...creativeProcess.steps]} />
      {/* 5. Toolkit — accelerate AutomationTools (CreativeToolkit) */}
      <CreativeToolkit {...creativeToolkit} tools={[...creativeToolkit.tools]} />
      {/* 6. Work — wowmarketing MarketingPortfolioSection */}
      <BrandIdentityWorkSection
        {...ourWork}
        title={ourWork.title}
        titleAccent={ourWork.titleAccent}
        projects={[...ourWork.projects]}
      />
      {/* 7. CTA — WowGrowthCta */}
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/design/services/ui-ux-digital-design', pageMetadata)

export default withPageSchema(UiUxDigitalDesignPage, generateMetadata)
