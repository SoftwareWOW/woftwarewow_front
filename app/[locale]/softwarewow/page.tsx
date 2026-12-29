import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'


import SoftwareWowHero from '@/components/wow/softwarewow/SoftwareWowHero'

import WowEcosystem from '@/components/wow/WowEcosystem'

import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import { mergeDivisionPortfolioImages } from '@/lib/strapi/division-landing/prepare-division-landing'

import { getSuperagencyProjectsForPortfolio } from '@/lib/strapi/fetchers/superagency-projects'

import {
  mergeIndustrySlides,
  mergeServiceItemsWithAlt,
} from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import {
  landingContentCards,
} from '@/lib/strapi/mappers/division-landing'

import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { setRequestLocale } from 'next-intl/server'

import SoftwareWowFrameworkSection from './_components/SoftwareWowFrameworkSection'

import SoftwareWowIndustriesCarousel from './_components/SoftwareWowIndustriesCarousel'

import SoftwareWowOutcomesSection from './_components/SoftwareWowOutcomesSection'

import SoftwareWowPlatformsIntro from './_components/SoftwareWowPlatformsIntro'

import SoftwareWowPortfolioSection from './_components/SoftwareWowPortfolioSection'

import SoftwareWowProblemSection from './_components/SoftwareWowProblemSection'

import SoftwareWowProcessSection from './_components/SoftwareWowProcessSection'

import SoftwareWowServicesSection from './_components/SoftwareWowServicesSection'

import SoftwareWowSolutionsSection from './_components/SoftwareWowSolutionsSection'

import SoftwareWowTestimonialsSection from './_components/SoftwareWowTestimonialsSection'

import SoftwareWowWhySection from './_components/SoftwareWowWhySection'

import { localizeSoftwareWowContent } from './_components/localize-softwarewow-content'

import SoftwareRfq from '@/components/wow/softwarewow/SoftwareRfq'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'



export const revalidate = 60



type Props = {

  params: Promise<{ locale: string }>

}



async function pageMetadata({ params }: Props) {

  const { locale } = await params

  const dictionary = await getDictionary(locale as Locale)

  const { title, description } = dictionary.divisionLandings.softwareWow.metadata

  return divisionPageMetadata(locale, '/software', title, description)

}



async function SoftwareWowPage({ params }: Props) {

  const { locale } = await params

  setRequestLocale(locale as Locale)



  const typedLocale = locale as Locale

  const dictionary = await getDictionary(typedLocale)

  const copy = localizeSoftwareWowContent(dictionary.divisionLandings.softwareWow)

  const [{ imageMap, content }, cmsProjects] = await Promise.all([
    loadDivisionLandingBundles('softwareWow', typedLocale),
    getSuperagencyProjectsForPortfolio(typedLocale),
  ])

  const portfolioProjects = mergeDivisionPortfolioImages(copy.portfolio.projects, cmsProjects)
  const serviceItems = mergeServiceItemsWithAlt(
    copy.services.items,
    landingContentCards(content, 'services'),
  )
  const industrySlides = mergeIndustrySlides(
    copy.industries.slides,
    landingContentCards(content, 'industries'),
  )



  return (

    <DivisionLandingImageProvider imageMap={imageMap}>

    <div className="flex flex-col gap-12 bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">

      <SoftwareWowHero content={copy.hero} />

      <SoftwareWowPortfolioSection content={copy.portfolio} projects={portfolioProjects} />

      <WowDivisionsMarquee />

      <SoftwareWowProblemSection content={copy.challenge} />

      <SoftwareWowServicesSection content={copy.services} items={serviceItems} />

      <SoftwareWowOutcomesSection content={copy.outcomes} />

      <SoftwareWowFrameworkSection content={copy.framework} />

      <SoftwareWowProcessSection content={copy.process} />

      <SoftwareWowWhySection content={copy.why} />

      <SoftwareWowIndustriesCarousel content={copy.industries} slides={industrySlides} />

      <SoftwareWowTestimonialsSection content={copy.testimonials} superAgencyClient={dictionary.superAgencyClient} />

      <SoftwareWowPlatformsIntro content={copy.platforms} />

      <SoftwareWowSolutionsSection content={copy.solutions} />

      <WowEcosystem ecosystem={dictionary.ecosystem} />

       <SoftwareRfq faqs={copy.faqs} />

      <div className="mb-3">

        <WowGrowthCta
          leadingText={dictionary.growthCta.softwareWow.leadingText}
          instrumentText={dictionary.growthCta.softwareWow.instrumentText}
          ariaLabel={dictionary.growthCta.softwareWow.ariaLabel}
        />

      </div>

    </div>

    </DivisionLandingImageProvider>

  )

}

export const generateMetadata = withPageSeo('/software', pageMetadata)

export default withPageSchema(SoftwareWowPage, generateMetadata)
