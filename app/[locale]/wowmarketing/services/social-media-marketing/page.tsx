import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import { CONTENT, SOCIAL_PAGE_METADATA } from './_content/page-content'
import SocialCommunityHero from './_components/SocialCommunityHero'
import SocialProcess from './_components/SocialProcess'
import SocialCapabilities from './_components/SocialCapabilities'
import PlatformPresence from './_components/PlatformPresence'
import BuildCommunity from './_components/BuildCommunity'
import SocialGallery from './_components/SocialGallery'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { applyNavPageImages } from '@/lib/strapi/division-nav/apply-nav-page-images'
import { loadNavFallbackUrlMap } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'marketing.services.social-media-marketing' as const

type Props = { params: Promise<{ locale: string }> }

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: SOCIAL_PAGE_METADATA.title,
    description: SOCIAL_PAGE_METADATA.description,
    openGraph: {
      title: SOCIAL_PAGE_METADATA.title,
      description: SOCIAL_PAGE_METADATA.description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/marketing/services/social-media-marketing`,
    },
  }
}

async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const navImageUrls = await loadNavFallbackUrlMap(NAV_PAGE_ID, locale as Locale)
  const {
    hero,
    socialProcess,
    socialCapabilities,
    platformPresence,
    buildCommunity,
    socialGallery,
    startupPackageImage,
    cta,
  } = applyNavPageImages(CONTENT, navImageUrls)

  const { primaryCtaLabel, ...heroProps } = hero

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <SocialCommunityHero {...heroProps} primaryCtaLabel={primaryCtaLabel} />
      <SocialProcess {...socialProcess} />
      <SocialCapabilities {...socialCapabilities} />
      <PlatformPresence image={startupPackageImage} {...platformPresence} />
      <BuildCommunity {...buildCommunity} />
      <SocialGallery {...socialGallery} />
      <WowGrowthCta accentText={cta.accentText} mainText={cta.mainText} ariaLabel={cta.ariaLabel} />
    </div>
  )
}

export const generateMetadata = withPageSeo('/marketing/services/social-media-marketing', pageMetadata)

export default withPageSchema(Page, generateMetadata)
