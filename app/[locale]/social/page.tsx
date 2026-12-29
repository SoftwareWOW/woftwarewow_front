import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import SocialGallery from '@/app/[locale]/for-you/social-and-community/_components/SocialGallery'

import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'

import SocialHero from '@/components/wow/wowsocial/SocialHero'

import WowEcosystem from '@/components/wow/WowEcosystem'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import { mergeServiceItemsWithAlt } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles, mergeDivisionPortfolioImages } from '@/lib/strapi/division-landing/prepare-division-landing'

import { getSuperagencyProjectsForPortfolio } from '@/lib/strapi/fetchers/superagency-projects'

import { landingContentCards, landingContentWork } from '@/lib/strapi/mappers/division-landing'

import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { buildWowSuperAgencyClientSectionProps } from '@/lib/strapi/mappers/superagency'
import { loadSuperagencyPage, resolvePageSections } from '@/lib/strapi/superagency-page-loader'

import { setRequestLocale } from 'next-intl/server'

import SocialApproachSection from './_components/SocialApproachSection'

import SocialChallengeSection from './_components/SocialChallengeSection'

import SocialClientResultsSection from './_components/SocialClientResultsSection'

import SocialCreativeToolsSection from './_components/SocialCreativeToolsSection'

import SocialFaqSection from './_components/SocialFaqSection'

import SocialFlexibleStartSection from './_components/SocialFlexibleStartSection'

import SocialPortfolioSection from './_components/SocialPortfolioSection'

import SocialProcessSection from './_components/SocialProcessSection'

import SocialServicesSection from './_components/SocialServicesSection'

import { localizeSocialContent } from './_components/localize-social-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'



export const revalidate = 60



type Props = {

  params: Promise<{ locale: string }>

}



async function pageMetadata({ params }: Props) {

  const { locale } = await params

  const dictionary = await getDictionary(locale as Locale)

  const { title, description } = dictionary.divisionLandings.social.metadata

  return divisionPageMetadata(locale, '/social', title, description)

}



async function WowSocialPage({ params }: Props) {

  const { locale } = await params

  setRequestLocale(locale as Locale)



  const typedLocale = locale as Locale

  const dictionary = await getDictionary(typedLocale)

  const copy = localizeSocialContent(dictionary.divisionLandings.social)

  const [{ imageMap, content }, cmsProjects, socialAndCommunityPage, homepageCms] = await Promise.all([
    loadDivisionLandingBundles('wowSocial', typedLocale),
    getSuperagencyProjectsForPortfolio(typedLocale),
    loadSuperagencyPage('social-and-community', typedLocale),
    getSuperagencyHomepage(typedLocale),
  ])
  const superAgencyClientSection = buildWowSuperAgencyClientSectionProps(
    homepageCms.testimonials,
    dictionary.superAgencyClient,
  )
  const socialAndCommunitySections = resolvePageSections(socialAndCommunityPage, 'social-and-community')

  const workExplorer = landingContentWork(content, 'work')
  const portfolioProjects = workExplorer
    ? undefined
    : mergeDivisionPortfolioImages(copy.portfolio.projects, cmsProjects)
  const serviceItems = mergeServiceItemsWithAlt(
    copy.services.items,
    landingContentCards(content, 'services'),
  )

  return (

    <DivisionLandingImageProvider imageMap={imageMap}>

    <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">

      <SocialHero
        titleBefore={copy.hero.titleBefore}
        titleAccent={copy.hero.titleAccent}
        description={copy.hero.description}
        primaryCta={copy.hero.primaryCta}
        secondaryCta={copy.hero.secondaryCta}
        imageAlt={copy.hero.imageAlt}
      />

      <SocialPortfolioSection content={copy.portfolio} workExplorer={workExplorer} projects={portfolioProjects} />

      <WowDivisionsMarquee />

      <SocialChallengeSection content={copy.challenge} />

      <SocialGallery {...(socialAndCommunitySections.socialGallery ?? {})} />

      <SocialServicesSection content={copy.services} items={serviceItems} />

      <SocialApproachSection content={copy.approach} />

      <SocialProcessSection content={copy.process} />

      <SocialClientResultsSection content={copy.clientResults} />

      <div className="-mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20">

        <WowSuperAgencyClient {...superAgencyClientSection} />

      </div>

      <SocialFlexibleStartSection content={copy.flexibleStart} />

      <SocialCreativeToolsSection content={copy.creativeTools} />

      <WowEcosystem ecosystem={dictionary.ecosystem} />

      <SocialFaqSection header={copy.faqHeader} faqs={copy.faqs} />

      <div className="mb-3">

        <WowGrowthCta
          leadingText={dictionary.growthCta.social.leadingText}
          instrumentText={dictionary.growthCta.social.instrumentText}
          ariaLabel={dictionary.growthCta.social.ariaLabel}
        />

      </div>

    </div>

    </DivisionLandingImageProvider>

  )

}

export const generateMetadata = withPageSeo('/social', pageMetadata)

export default withPageSchema(WowSocialPage, generateMetadata)
