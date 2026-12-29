import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import { CONTENT, LEAD_GENERATION_PAGE_METADATA } from './_content/page-content'
import BusinessGrowthHero from './_components/BusinessGrowthHero'
import BuiltForGrowth from './_components/BuiltForGrowth'
import GrowthPieces from './_components/GrowthPieces'
import ConnectedGrowth from './_components/ConnectedGrowth'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'marketing.services.lead-generation' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: LEAD_GENERATION_PAGE_METADATA.title,
    description: LEAD_GENERATION_PAGE_METADATA.description,
    openGraph: {
      title: LEAD_GENERATION_PAGE_METADATA.title,
      description: LEAD_GENERATION_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/marketing/services/lead-generation`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { hero, builtForGrowth, growthPieces, connectedGrowth, cta } = applyNavPageImages(CONTENT, navImageUrls)
  const {
    primaryCtaLabel,
    secondaryCtaLabel,
    images,
    ...heroProps
  } = hero
  const {
    ctaLabel: growthPiecesCtaLabel,
    showFooterTagline,
    ...growthPiecesProps
  } = growthPieces

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <BusinessGrowthHero
        {...heroProps}
        images={images}
        primaryCtaLabel={primaryCtaLabel}
        secondaryCtaLabel={secondaryCtaLabel}
      />
      <BuiltForGrowth {...builtForGrowth} />
      <GrowthPieces
        {...growthPiecesProps}
        ctaLabel={growthPiecesCtaLabel}
        showFooterTagline={showFooterTagline}
      />
      <ConnectedGrowth {...connectedGrowth} />
      <WowGrowthCta
        accentText={cta.accentText}
        mainText={cta.mainText}
        ariaLabel={cta.ariaLabel}
      />
    </div>
  )
}

export const generateMetadata = withPageSeo('/marketing/services/lead-generation', pageMetadata)

export default withPageSchema(Page, generateMetadata)
