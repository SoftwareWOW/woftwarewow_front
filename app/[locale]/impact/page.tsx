import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'

import WowEcosystem from '@/components/wow/WowEcosystem'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import { mergeServiceItemsWithAlt } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import { landingContentCards, landingContentWork } from '@/lib/strapi/mappers/division-landing'

import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { buildWowSuperAgencyClientSectionProps } from '@/lib/strapi/mappers/superagency'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { setRequestLocale } from 'next-intl/server'

import ImpactApproachSection from './_components/ImpactApproachSection'

import ImpactChallengeSection from './_components/ImpactChallengeSection'

import ImpactChannelsSection from './_components/ImpactChannelsSection'

import ImpactFaqSection from './_components/ImpactFaqSection'

import ImpactHero from './_components/ImpactHero'

import ImpactPackagesSection from './_components/ImpactPackagesSection'

import ImpactProcessSection from './_components/ImpactProcessSection'

import ImpactServicesSection from './_components/ImpactServicesSection'

import ImpactWorkSection from './_components/ImpactWorkSection'

import { IMPACT_SERVICES } from './_components/impact-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'



export const revalidate = 60



type Props = {

  params: Promise<{ locale: string }>

}



export async function generateMetadata({ params }: Props) {

  const { locale } = await params

  return divisionPageMetadata(

    locale,

    '/impact',

    'WOW Impact | WOW Superagency',

    'Build your personal brand, thought leadership, and professional presence with WOW Impact.',

  )

}



export default async function WowImpactPage({ params }: Props) {

  const { locale } = await params

  setRequestLocale(locale as Locale)



  const typedLocale = locale as Locale

  const dictionary = await getDictionary(typedLocale)

  const [{ imageMap, content }, homepageCms] = await Promise.all([
    loadDivisionLandingBundles('wowImpact', typedLocale),
    getSuperagencyHomepage(typedLocale),
  ])
  const superAgencyClientSection = buildWowSuperAgencyClientSectionProps(
    homepageCms.testimonials,
    dictionary.superAgencyClient,
  )
  const workExplorer = landingContentWork(content, 'work')
  const serviceItems = mergeServiceItemsWithAlt(
    IMPACT_SERVICES.items,
    landingContentCards(content, 'services'),
  )



  return (

    <DivisionLandingImageProvider imageMap={imageMap}>

    <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">

      <ImpactHero />

      <ImpactWorkSection workExplorer={workExplorer} />

       <WowDivisionsMarquee />

      <ImpactChallengeSection />

      <ImpactServicesSection items={serviceItems} />

      <ImpactApproachSection />

      <ImpactProcessSection />

      <div className="-mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20">

        <WowSuperAgencyClient {...superAgencyClientSection} />

      </div>

      <ImpactPackagesSection />

      <ImpactChannelsSection />

      <WowEcosystem ecosystem={dictionary.ecosystem} />

      <ImpactFaqSection />

   <div className="-mb-5 sm:-mb-10 md:-mb-15 lg:-mb-20">

        <WowGrowthCta
          leadingText={dictionary.growthCta.impact.leadingText}
          instrumentText={dictionary.growthCta.impact.instrumentText}
          ariaLabel={dictionary.growthCta.impact.ariaLabel}
        />

      </div>

    </div>

    </DivisionLandingImageProvider>

  )

}
