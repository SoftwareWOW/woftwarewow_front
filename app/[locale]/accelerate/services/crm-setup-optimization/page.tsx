import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import { CONTENT, CRM_SETUP_OPTIMIZATION_PAGE_METADATA } from './_content/page-content'
import DigitalTransformationHero from './_components/DigitalTransformationHero'
import TheGap from './_components/TheGap'
import TransformationPlan from './_components/TransformationPlan'
import BeforeAfterGap from './_components/BeforeAfterGap'
import TransformationPriorities from './_components/TransformationPriorities'
import ModernizationPath from './_components/ModernizationPath'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'accelerate.services.crm-setup-optimization' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: CRM_SETUP_OPTIMIZATION_PAGE_METADATA.title,
    description: CRM_SETUP_OPTIMIZATION_PAGE_METADATA.description,
    openGraph: {
      title: CRM_SETUP_OPTIMIZATION_PAGE_METADATA.title,
      description: CRM_SETUP_OPTIMIZATION_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/accelerate/services/crm-setup-optimization`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, theGap, transformationPlan, beforeAfterGap, transformationPriorities, modernizationPath, cta } = applyNavPageImages(CONTENT, navImageUrls)
  const { primaryCtaLabel, secondaryCtaLabel, images, ...heroProps } = hero

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <DigitalTransformationHero
        {...heroProps}
        images={images}
        primaryCtaLabel={primaryCtaLabel}
        secondaryCtaLabel={secondaryCtaLabel}
      />
      <TheGap {...theGap} />
      <TransformationPlan {...transformationPlan} />
      <BeforeAfterGap {...beforeAfterGap} />
      <TransformationPriorities {...transformationPriorities} />
      <ModernizationPath {...modernizationPath} />
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/accelerate/services/crm-setup-optimization', pageMetadata)

export default withPageSchema(Page, generateMetadata)
