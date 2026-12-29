import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import LayoutOne from '@/components/shared/LayoutOne'

const PAGE_SLUG = 'partners' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'OUR PARTNERS',
  title: 'Better ',
  italicTitle: 'together.',
  description: 'We collaborate with trusted technology, platform, and industry partners to create stronger solutions for growing businesses.',
}

import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import PartnerNetwork from './_components/PartnerNetwork'
import PartnersHero from './_components/PartnersHero'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import HowWePartner from './_components/HowWePartner'
import WhyPartnerWithWow from './_components/WhyPartnerWithWow'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Partners' })
}

async function PartnersPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-06 HeroV6 / FinanceHero page */}
        <PartnersHero {...hero} images={hero.images} />
        {/* 2. Our Partner Network — Home-21 ClientsV4 categorized grids */}
        <PartnerNetwork {...(sections.partnerNetwork ?? {})} />
        {/* 3. How We Partner — Home-02 ProcessV2 */}
        <HowWePartner {...(sections.howWePartner ?? {})} />
        {/* 4. Why Partner With WOW — Home-12 WhyChooseUs */}
        <WhyPartnerWithWow {...(sections.whyPartnerWithWow ?? {})} />
        <WowGrowthCta
          accentText="Ready to"
          mainText="Partner?"
          ariaLabel="Become a WOW Partner — contact our team"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/partners', pageMetadata)

export default withPageSchema(PartnersPage, generateMetadata)
