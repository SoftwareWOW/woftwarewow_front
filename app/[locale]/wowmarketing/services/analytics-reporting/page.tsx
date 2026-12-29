import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import {
  ANALYTICS_REPORTING_PAGE_METADATA,
  CONTENT,
} from './_content/page-content'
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


const NAV_PAGE_ID = 'marketing.services.analytics-reporting' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: ANALYTICS_REPORTING_PAGE_METADATA.title,
    description: ANALYTICS_REPORTING_PAGE_METADATA.description,
    openGraph: {
      title: ANALYTICS_REPORTING_PAGE_METADATA.title,
      description: ANALYTICS_REPORTING_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/marketing/services/analytics-reporting`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, theGap, transformationPlan, beforeAfterGap, transformationPriorities, modernizationPath, cta } = applyNavPageImages(CONTENT, navImageUrls)
  const {
    primaryCtaLabel,
    secondaryCtaLabel,
    images,
    ...heroProps
  } = hero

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

export const generateMetadata = withPageSeo('/marketing/services/analytics-reporting', pageMetadata)

export default withPageSchema(Page, generateMetadata)
