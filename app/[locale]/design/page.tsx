import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import DesignApproachSection from './_components/DesignApproachSection'

import DesignChallengeSection from './_components/DesignChallengeSection'

import DesignCreativeToolsSection from './_components/DesignCreativeToolsSection'

import DesignFaqSection from './_components/DesignFaqSection'

import DesignFlexibleStartSection from './_components/DesignFlexibleStartSection'

import DesignHero from './_components/DesignHero'

import DesignHowWeWorkSection from './_components/DesignHowWeWorkSection'

import DesignPortfolioSection from './_components/DesignPortfolioSection'

import DesignServicesSection from './_components/DesignServicesSection'

import { localizeDesignContent } from './_components/localize-design-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'

import WowEcosystem from '@/components/wow/WowEcosystem'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import { mergeServiceItemsWithAlt } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles, mergeDivisionPortfolioImages } from '@/lib/strapi/division-landing/prepare-division-landing'

import { getSuperagencyProjectsForPortfolio } from '@/lib/strapi/fetchers/superagency-projects'

import { landingContentCards } from '@/lib/strapi/mappers/division-landing'

import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { setRequestLocale } from 'next-intl/server'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.design.metadata

  return divisionPageMetadata(locale, '/design', title, description)
}

async function WowDesignPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeDesignContent(dictionary.divisionLandings.design)
  const [{ imageMap, content }, cmsProjects] = await Promise.all([
    loadDivisionLandingBundles('wowDesign', typedLocale),
    getSuperagencyProjectsForPortfolio(typedLocale),
  ])

  const portfolioProjects = mergeDivisionPortfolioImages(copy.portfolio.projects, cmsProjects)
  const serviceItems = mergeServiceItemsWithAlt(
    copy.services.items,
    landingContentCards(content, 'services'),
  )

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
      <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <DesignHero content={copy.hero} />
        <DesignPortfolioSection content={copy.portfolio} projects={portfolioProjects} />
        <WowDivisionsMarquee />
        <DesignChallengeSection content={copy.challenge} />
        <DesignServicesSection content={copy.services} items={serviceItems} />
        <DesignApproachSection content={copy.approach} />
        <DesignHowWeWorkSection content={copy.howWeWork} />
        <div className="-mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20">
          <WowSuperAgencyClient superAgencyClient={dictionary.superAgencyClient} />
        </div>
        <DesignFlexibleStartSection content={copy.flexibleStart} />
        <DesignCreativeToolsSection content={copy.creativeTools} />
        <WowEcosystem ecosystem={dictionary.ecosystem} />
        <DesignFaqSection header={copy.faqHeader} faqs={copy.faqs} />
        <div className="mb-3">
          <WowGrowthCta
            leadingText={dictionary.growthCta.design.leadingText}
            instrumentText={dictionary.growthCta.design.instrumentText}
            ariaLabel={dictionary.growthCta.design.ariaLabel}
          />
        </div>
      </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/design', pageMetadata)

export default withPageSchema(WowDesignPage, generateMetadata)
