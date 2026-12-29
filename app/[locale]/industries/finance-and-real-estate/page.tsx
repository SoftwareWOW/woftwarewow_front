import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'finance-and-real-estate' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Finance & Real Estate',
  title: 'Build Trust. ',
  italicTitle: 'Create Opportunity.',
  description:
    'We help finance and real estate businesses strengthen their presence, attract better opportunities, and build smarter systems for sustainable growth.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import FinanceHero from './_components/FinanceHero'
import FinanceHeroAbout from './_components/FinanceHeroAbout'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import ExperiencePillars from './_components/ExperiencePillars'
import SocialGallery from './_components/SocialGallery'
import GuestSolutions from './_components/GuestSolutions'
import ClientJourney from './_components/ClientJourney'
import LeadToCustomer from './_components/LeadToCustomer'
import ExclusiveTravelDeals from './_components/ExclusiveTravelDeals'
import TravelBlogs from './_components/TravelBlogs'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Finance & Real Estate' })
}

async function FinanceAndRealEstatePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
       <div>
         <FinanceHero {...hero} images={hero.images} />
        <FinanceHeroAbout {...(sections.financeHeroAbout ?? {})} />
       </div>
        <ExperiencePillars {...(sections.experiencePillars ?? {})} />
        <SocialGallery {...(sections.socialGallery ?? {})} />
        <GuestSolutions {...(sections.guestSolutions ?? {})} />
        <ClientJourney {...(sections.growthJourney ?? {})} />
        <LeadToCustomer {...(sections.leadToCustomer ?? {})} />
        <ExclusiveTravelDeals {...(sections.wowEcosystem ?? {})} />
        <TravelBlogs {...(sections.recommendedSolutions ?? {})} />
        <WowGrowthCta
          accentText="Ready to Create"
          mainText="More Opportunity?"
          ariaLabel="Start with WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/industries/finance-and-real-estate', pageMetadata)

export default withPageSchema(FinanceAndRealEstatePage, generateMetadata)
