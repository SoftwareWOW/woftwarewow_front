import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'hosting-and-infrastructure' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Hosting & Infrastructure',
  title: 'Reliable',
  italicTitle: 'foundations.',
  description:
    'Hosting, domains, security, and cloud infrastructure that keep your business online, protected, and ready to scale.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
// 4. Built for Business — ElevateBrandV2 / SalesJourneyGap
// 2. Digital Foundations — BrandCapabilities / WhyChooseUs
import DigitalFoundations from './_components/DigitalFoundations'
// 1. Hero — Home-19 HeroV19
import HostingInfraHero from './_components/HostingInfraHero'
// 6. Hosting That Fits — PricingV4
// 3. Infrastructure Solutions — RevenueCapabilities flip cards
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import InfrastructureSolutions from './_components/InfrastructureSolutions'
import BuiltForBusiness from './_components/BuiltForBusiness'
import Marquee from '@/components/wow/LandascapComponets/Marquee'
import HostingThatFits from './_components/HostingThatFits'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Hosting & Infrastructure' })
}

async function HostingAndInfrastructurePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-19 HeroV19 */}
        <HostingInfraHero {...hero} images={hero.images} />
        {/* 2. Digital Foundations — BrandCapabilities */}
        <DigitalFoundations {...(sections.digitalFoundations ?? {})} />
        {/* 3. Infrastructure Solutions — RevenueCapabilities */}
        <InfrastructureSolutions {...(sections.infrastructureSolutions ?? {})} />
        {/* 4. Built for Business — ElevateBrandV2 */}
        <BuiltForBusiness {...(sections.builtForBusiness ?? {})} />
        {/* 5. Trusted logos — shared Marquee */}
        <Marquee />
        {/* 6. Hosting That Fits — PricingV4 */}
        <HostingThatFits {...(sections.hostingThatFits ?? {})} />
        {/* 7. Ready to secure — WowGrowthCta */}
        <WowGrowthCta
          accentText="Ready to secure your"
          mainText="infrastructure?"
          ariaLabel="Talk to a Hosting Expert at WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/for-you/hosting-and-infrastructure', pageMetadata)

export default withPageSchema(HostingAndInfrastructurePage, generateMetadata)
