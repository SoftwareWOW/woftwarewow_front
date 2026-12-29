import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import {
  BRAND_AWARENESS_PAGE_METADATA,
  CONTENT,
} from './_content/page-content'
import BrandingCreativeHero from './_components/BrandingCreativeHero'
import OurCapabilities from './_components/OurCapabilities'
import BrandCapabilities from './_components/BrandCapabilities'
import BrandVisibility from './_components/BrandVisibility'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'marketing.solutions.brand-awareness-visibility' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: BRAND_AWARENESS_PAGE_METADATA.title,
    description: BRAND_AWARENESS_PAGE_METADATA.description,
    openGraph: {
      title: BRAND_AWARENESS_PAGE_METADATA.title,
      description: BRAND_AWARENESS_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/marketing/solutions/brand-awareness-visibility`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const { cta, hero, ...sections } = applyNavPageImages(CONTENT, navImageUrls)
  const {
    primaryCtaLabel,
    secondaryCtaLabel,
    primaryCtaHref,
    secondaryCtaHref,
    ...heroProps
  } = hero

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <BrandingCreativeHero
        {...heroProps}
        primaryCtaLabel={primaryCtaLabel}
        secondaryCtaLabel={secondaryCtaLabel}
        primaryCtaHref={primaryCtaHref}
        secondaryCtaHref={secondaryCtaHref}
      />
      <OurCapabilities {...sections.ourCapabilities} />
      <BrandCapabilities {...sections.brandCapabilities} />
      <BrandVisibility {...sections.brandVisibility} />
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/marketing/solutions/brand-awareness-visibility', pageMetadata)

export default withPageSchema(Page, generateMetadata)
