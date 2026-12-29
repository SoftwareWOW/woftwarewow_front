import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import { SOFTWAREWOW_INDUSTRIES } from '@/app/[locale]/softwarewow/_components/softwarewow-content'
import SoftwareWowIndustriesCarousel from '@/app/[locale]/softwarewow/_components/SoftwareWowIndustriesCarousel'
import Faq from '@/components/wow/LandascapComponets/Faq'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import WowEcosystem from '@/components/wow/WowEcosystem'
import { data as defaultLogoData } from '@/data/logo/logo'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/config'
import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { mergeIndustrySlides } from '@/lib/strapi/division-landing/merge-landing-content'
import {
  loadDivisionLandingBundles,
  mergeDivisionPortfolioImages,
} from '@/lib/strapi/division-landing/prepare-division-landing'
import { getSuperagencyProjectsForPortfolio } from '@/lib/strapi/fetchers/superagency-projects'
import { landingContentCards } from '@/lib/strapi/mappers/division-landing'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'
import { setRequestLocale } from 'next-intl/server'
import WebsitesBuiltToPerformSection from './_components/WebsitesBuiltToPerformSection'
import WebsitesFrameworkSection from './_components/WebsitesFrameworkSection'
import WebsitesHero from './_components/WebsitesHero'
import WebsitesPlatformsIntro from './_components/WebsitesPlatformsIntro'
import WebsitesPortfolioSection from './_components/WebsitesPortfolioSection'
import WebsitesProblemSection from './_components/WebsitesProblemSection'
import WebsitesProcessSection from './_components/WebsitesProcessSection'
import WebsitesSolutionsSection from './_components/WebsitesSolutionsSection'
import WebsitesWhatWeBuildSection from './_components/WebsitesWhatWeBuildSection'
import WebsitesWhyWowSection from './_components/WebsitesWhyWowSection'
import { localizeWebsitesContent } from './_components/localize-websites-content'

export const revalidate = 60
import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.websites.metadata

  return divisionPageMetadata(locale, '/websites', title, description)
}

async function WowWebsitesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeWebsitesContent(dictionary.divisionLandings.websites)
  const [{ imageMap }, softwareWowLanding, cmsProjects] = await Promise.all([
    loadDivisionLandingBundles('wowWebsites', typedLocale),
    loadDivisionLandingBundles('softwareWow', typedLocale),
    getSuperagencyProjectsForPortfolio(typedLocale),
  ])
  const industrySlides = mergeIndustrySlides(
    SOFTWAREWOW_INDUSTRIES.slides,
    landingContentCards(softwareWowLanding.content, 'industries'),
  )
  const portfolioProjects = mergeDivisionPortfolioImages(copy.portfolio.projects, cmsProjects)

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
    <div className="flex flex-col gap-12 bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      <WebsitesHero content={copy.hero} />
       <WebsitesPortfolioSection content={copy.portfolio} projects={portfolioProjects} />
       <WowDivisionsMarquee />
      <WebsitesProblemSection content={copy.problem} />
      <WebsitesBuiltToPerformSection content={copy.outcomes} />
      <WebsitesWhatWeBuildSection content={copy.whatWeBuild} />
      <WebsitesFrameworkSection content={copy.framework} />
      <WebsitesProcessSection content={copy.process} />
      <WebsitesWhyWowSection content={copy.whyWow} />
      <SoftwareWowIndustriesCarousel slides={industrySlides} />
      <WebsitesPlatformsIntro logos={defaultLogoData} content={copy.platforms} />
      <WebsitesSolutionsSection content={copy.solutions} />
      <WowEcosystem ecosystem={dictionary.ecosystem} />
      <Faq faqs={[...copy.faqs]} />
      <div className="mb-3">
        <WowGrowthCta
          leadingText={dictionary.growthCta.websites.leadingText}
          instrumentText={dictionary.growthCta.websites.instrumentText}
          ariaLabel={dictionary.growthCta.websites.ariaLabel}
        />
      </div>
    </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/websites', pageMetadata)

export default withPageSchema(WowWebsitesPage, generateMetadata)
