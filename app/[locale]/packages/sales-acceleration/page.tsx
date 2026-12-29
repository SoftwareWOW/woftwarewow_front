import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'sales-acceleration' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Sales Acceleration Package',
  title: 'Close more,',
  italicTitle: 'faster.',
  description: 'Systems to increase sales velocity and close more deals.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import SalesAccelerationHero from './_components/SalesAccelerationHero'
import SalesGaps from './_components/SalesGaps'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import WhatsIncluded from './_components/WhatsIncluded'
import AccelerationJourney from './_components/AccelerationJourney'
import ConnectedExpertise from './_components/ConnectedExpertise'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Sales Acceleration' })
}

async function SalesAccelerationPackagePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Turn Opportunities Into Revenue — Home-18 HeroV18 */}
        <SalesAccelerationHero {...hero} images={hero.images} />
        {/* 2. Fix the Gaps in Your Sales Engine — AiWithPurpose */}
        <SalesGaps {...(sections.salesGaps ?? {})} />
        {/* 3. What’s Included — SolutionToChallenges */}
        <WhatsIncluded {...(sections.whatsIncludedRfq ?? {})} />
        {/* 4. Your Acceleration Journey — Home-07 ProcessV4 */}
        <AccelerationJourney {...(sections.accelerationJourney ?? {})} />
        {/* 5. One Package. Connected Expertise. — Home-19 ElevateBrandV2 */}
        <ConnectedExpertise {...(sections.connectedExpertise ?? {})} />
        {/* 6. Ready to Accelerate Sales? */}
        <WowGrowthCta
          accentText="Ready to build a stronger"
          mainText="sales engine?"
          ariaLabel="Start the Sales Acceleration Package with WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/packages/sales-acceleration', pageMetadata)

export default withPageSchema(SalesAccelerationPackagePage, generateMetadata)
