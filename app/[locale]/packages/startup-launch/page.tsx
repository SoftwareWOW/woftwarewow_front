import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'startup-launch' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'Startup Launch Package',
  title: 'Everything you need to ',
  italicTitle: 'launch.',
  description:
    'Turn your idea into a launch-ready business with the essential brand, digital, marketing, and technology foundations in one package.',
}

import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
// 2. Launch foundations — Home-16 ServicesV14
import LaunchFoundations from './_components/LaunchFoundations'
// 4. Launch journey — Home-20 ProcessV9
// 5. Specialist teams — Home-15 ElevateBrand
// 1. Hero — Home-19 HeroV19
import StartupLaunchHero from './_components/StartupLaunchHero'
// 3. What's included — Home-12 WhyChooseUs
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import WhatsIncluded from './_components/WhatsIncluded'
import LaunchJourney from './_components/LaunchJourney'
import SpecialistTeams from './_components/SpecialistTeams'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'Startup Launch Package' })
}

async function StartupLaunchPackagePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-19 HeroV19 */}
        <StartupLaunchHero {...hero} images={hero.images} />
        {/* 2. Foundations — Home-16 ServicesV14 */}
        <LaunchFoundations {...(sections.launchFoundations ?? {})} />
        {/* 3. What's Included — Home-12 WhyChooseUs */}
        <WhatsIncluded {...(sections.whatsIncluded ?? {})} />
        {/* 4. Launch Journey — Home-20 ProcessV9 */}
        <LaunchJourney {...(sections.launchJourney ?? {})} />
        {/* 5. Specialist Teams — Home-15 ElevateBrand */}
        <SpecialistTeams {...(sections.specialistTeams ?? {})} />
        {/* 6. General CTA */} 
        <WowGrowthCta
          accentText="Ready to bring your idea to"
          mainText="life?"
          ariaLabel="Start your launch with WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/packages/startup-launch', pageMetadata)

export default withPageSchema(StartupLaunchPackagePage, generateMetadata)
