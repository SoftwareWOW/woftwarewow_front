import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'social-and-community' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Social & Community',
  title: 'Turn content into',
  italicTitle: 'community.',
  description:
    'Build social strategies, content, and campaigns that grow visibility, engagement, and business outcomes.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
// 5. Build Community — SoftwareWOW WoWProces
// 4. Platform Presence — Home-14 / WowProcess tab pattern
// 3. Social Capabilities — Home-13 ServicesV12
// 1. Hero — Home-24 HeroV24
import SocialCommunityHero from './_components/SocialCommunityHero'
// 6. Gallery — Home-11 InstagramGallery
// 2. Process — Home-07 ProcessV4
import SocialProcess from './_components/SocialProcess'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import SocialCapabilities from './_components/SocialCapabilities'
import PlatformPresence from './_components/PlatformPresence'
import BuildCommunity from './_components/BuildCommunity'
import SocialGallery from './_components/SocialGallery'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Social & Community' })
}

async function SocialAndCommunityPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)
  const platformImageSection = sections.platformImage as { images?: { src: string; alt?: string }[] } | undefined
  const platformImage = platformImageSection?.images?.[0]

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-24 HeroV24 */}
        <SocialCommunityHero {...hero} images={hero.images} />
        {/* 2. Process — Home-07 ProcessV4 */}
        <SocialProcess {...(sections.socialProcess ?? {})} />
        {/* 3. Social Capabilities — Home-13 ServicesV12 */}
        <SocialCapabilities {...(sections.socialCapabilities ?? {})} />
        {/* 4. Platform Presence — interactive platforms */}
        <PlatformPresence image={platformImage} {...(sections.platformPresence ?? {})} />
        {/* 5. Build Community — SoftwareWOW WoWProces */}
        <BuildCommunity {...(sections.buildCommunity ?? {})} />
        {/* 6. Gallery — Home-11 InstagramGallery */}
        <SocialGallery {...(sections.socialGallery ?? {})} />
        {/* 7. Ready to grow community — WowGrowthCta */}
        <WowGrowthCta
          accentText="Ready to grow your"
          mainText="community?"
          ariaLabel="Talk to a Social Expert at WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/for-you/social-and-community', pageMetadata)

export default withPageSchema(SocialAndCommunityPage, generateMetadata)
