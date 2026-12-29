import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'

const PAGE_SLUG = 'ai-and-automation' as const

export const revalidate = 60

const DEFAULT_HERO = {
  badgeTitle: 'AI & Automation',
  title: 'Put AI to work in your business.',
  description:
    'Automate repetitive work, improve customer experiences and give your team smarter tools with practical AI solutions built around how your business actually operates.',
}

import LayoutOne from '@/components/shared/LayoutOne'

import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
// 5. Automation in action — Why SMBs TheGap
// 4. AI Capabilities — Home-13 ServicesV12
// 3. Gallery — Home-13 AboutHoverImages
// 1. Hero — Home-12 HeroV12
import AiAutomationHero from './_components/AiAutomationHero'
// 7. AI with a purpose — BuildCommunity numbered columns
// 2. Start with the work — SolutionToChallenges
import StartWithTheWork from './_components/StartWithTheWork'
import { buildSuperagencyPageMetadata, loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'



import AiGallery from './_components/AiGallery'
import AiCapabilities from './_components/AiCapabilities'
import AutomationInAction from './_components/AutomationInAction'
import Marquee from '@/components/wow/LandascapComponets/Marquee'
import AiWithPurpose from './_components/AiWithPurpose'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'AI & Automation' })
}

async function AiAndAutomationPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, DEFAULT_HERO, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        {/* 1. Hero — Home-12 HeroV12 */}
        <AiAutomationHero {...hero} images={hero.images} />
        {/* 2. Start with the work — SolutionToChallenges */}
        <StartWithTheWork {...(sections.startWithTheWork ?? {})} />
        {/* 3. Gallery — Home-13 AboutHoverImages */}
        <AiGallery {...(sections.aiGallery ?? {})} />
        {/* 4. AI Capabilities — Home-13 ServicesV12 */}
        <AiCapabilities {...(sections.aiCapabilities ?? {})} />
        {/* 5. Automation in action — TheGap */}
        <AutomationInAction {...(sections.automationInAction ?? {})} />
        {/* 6. Trusted logos — shared Marquee */}
         <Marquee />
        {/* 7. AI with a purpose — BuildCommunity */}
        <AiWithPurpose {...(sections.aiWithPurpose ?? {})} />
        {/* 8. Ready to automate — WowGrowthCta */}
        <WowGrowthCta
          accentText="Ready to"
          mainText="automate?"
          ariaLabel="Talk to an AI Expert at WOW Superagency"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/for-you/ai-and-automation', pageMetadata)

export default withPageSchema(AiAndAutomationPage, generateMetadata)
