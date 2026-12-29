import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'sales-and-revenue' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Sales & Revenue',
  title: 'Turn interest into',
  italicTitle: 'revenue.',
  description:
    'Build funnels, CRM systems, and sales enablement that convert leads and scale revenue predictably.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
// 4. From Lead to Customer — Home-19 ProcessV10
// 3. Revenue Capabilities — Home-24 ServicesV16 bento
// 1. Hero — Home-25 HeroV25
import SalesRevenueHero from './_components/SalesRevenueHero'
// 5. Sales Visibility — Home-15 BrandingProcess
// 2. Find the Gap — Home-19 ElevateBrandV2
import SalesJourneyGap from './_components/SalesJourneyGap'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import RevenueCapabilities from './_components/RevenueCapabilities'
import LeadToCustomer from './_components/LeadToCustomer'
import SalesVisibility from './_components/SalesVisibility'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Sales & Revenue' })
}

async function SalesAndRevenuePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-25 HeroV25 */}
        <SalesRevenueHero {...hero} images={hero.images} />
        {/* 2. Find the Gap — Home-19 ElevateBrandV2 */}
        <SalesJourneyGap {...(sections.salesJourneyGap ?? {})} />
        {/* 3. Revenue Capabilities — Home-24 bento */}
        <RevenueCapabilities {...(sections.revenueCapabilities ?? {})} />
        {/* 4. From Lead to Customer — Home-19 ProcessV10 */}
        <LeadToCustomer {...(sections.leadToCustomer ?? {})} />
        {/* 5. Sales Visibility — Home-15 BrandingProcess */}
        <SalesVisibility {...(sections.salesVisibility ?? {})} />
        {/* 6. Ready to accelerate sales — WowGrowthCta */}
        <WowGrowthCta
          accentText="Ready to accelerate"
          mainText="sales?"
          ariaLabel="Accelerate your sales at WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/for-you/sales-and-revenue', pageMetadata)

export default withPageSchema(SalesAndRevenuePage, generateMetadata)
