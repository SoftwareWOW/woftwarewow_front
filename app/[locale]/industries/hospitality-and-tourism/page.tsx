import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'hospitality-and-tourism' as const

export const revalidate = 60

const DEFAULT_HERO = {
  title: 'Turn Great Experiences Into ',
  italicTitle: 'Growth.',
  description:
    'We help hospitality and tourism brands attract more guests, strengthen their digital presence, and create smoother experiences from discovery to return.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import HospitalityHero from './_components/HospitalityHero'
import HospitalityHeroAbout from './_components/HospitalityHeroAbout'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import WhatMattersMost from './_components/WhatMattersMost'
import Marquess from '@/components/wow/LandascapComponets/Marquee'
import GuestSolutions from './_components/GuestSolutions'
import GuestJourney from './_components/GuestJourney'
import ConnectedExpertise from './_components/ConnectedExpertise'
import RecommendedSolutions from './_components/RecommendedSolutions'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Hospitality & Tourism' })
}

async function HospitalityAndTourismPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <HospitalityHero {...hero} images={hero.images} />
        <HospitalityHeroAbout {...(sections.hospitalityHeroAbout ?? {})} />
        <WhatMattersMost {...(sections.builtAroundGuest ?? {})} />
        <Marquess />
        <GuestSolutions {...(sections.guestSolutions ?? {})} />
        <GuestJourney {...(sections.guestJourney ?? {})} />
        <ConnectedExpertise {...(sections.connectedExpertise ?? {})} />
        <RecommendedSolutions {...(sections.recommendedSolutions ?? {})} />
        <WowGrowthCta
          accentText="Ready to Welcome"
          mainText="More Guests?"
          ariaLabel="Start with WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/industries/hospitality-and-tourism', pageMetadata)

export default withPageSchema(HospitalityAndTourismPage, generateMetadata)
