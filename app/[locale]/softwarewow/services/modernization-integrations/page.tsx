import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import LayoutOne from '@/components/shared/LayoutOne'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import Capabilities from './_components/Capabilities'
import ModernizationHero from './_components/ModernizationHero'
import OurProcess from './_components/OurProcess'
import SelectedWork from './_components/SelectedWork'
import TechStack from './_components/TechStack'
import WhatWeDo from './_components/WhatWeDo'
import WhyModernize from './_components/WhyModernize'
import { DivisionNavImageProvider } from '@/lib/strapi/division-nav/DivisionNavImageContext'
import { loadNavImageBundle } from '@/lib/strapi/division-nav/prepare-division-nav'


const NAV_PAGE_ID = 'software.services.modernization-integrations' as const

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params

  return {
    title: 'Integrations & Modernization | SoftwareWOW!',
    description:
      'Modernize outdated applications, connect disconnected platforms, and unlock more value from the systems your business already relies on.',
    keywords: [
      'integrations',
      'legacy modernization',
      'system integrations',
      'API development',
      'cloud modernization',
      'SoftwareWOW',
    ],
    openGraph: {
      title: 'Integrations & Modernization | SoftwareWOW!',
      description:
        'Move forward without rebuilding everything — modernize, connect, and extend the technology your business depends on.',
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/software/services/modernization-integrations`,
    },
  }
}

async function ModernizationIntegrationsServicePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)


  const { fallbackUrls } = await loadNavImageBundle(NAV_PAGE_ID, locale as Locale)
  return (
    <DivisionNavImageProvider fallbackUrls={fallbackUrls}>
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
        {/* 1. Hero — homepage-19/HeroV19 */}
        <ModernizationHero />

        {/* 2. What We Do — homepage-04/ServicesV5 */}
        <WhatWeDo />

        {/* 3. Why Modernize — homepage-14/AwardWinningWork */}
        <WhyModernize />

        {/* 4. Our Process — homepage-19/ProcessV10 */}
        <OurProcess />

        {/* 5. Capabilities — homepage-03/ServicesV3 */}
        <Capabilities />

        {/* 6. Technology — about/TechStack UI, integration categories (local filter) */}
        <TechStack />

        {/* 7. Selected Work — homepage-24/ProjectCaseStudies + Load More */}
        <SelectedWork />

        {/* 8. Ready to Modernize? — shared WowGrowthCta */}
        <WowGrowthCta
          accentText="Ready to"
          mainText="Modernize?"
          ariaLabel="Start a modernization or integration project with SoftwareWOW"
        />
      </div>
    </LayoutOne>

    </DivisionNavImageProvider>
  )
}

export const generateMetadata = withPageSeo('/software/services/modernization-integrations', pageMetadata)

export default withPageSchema(ModernizationIntegrationsServicePage, generateMetadata)
