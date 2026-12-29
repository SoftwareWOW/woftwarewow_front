import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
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

import { localizeImpactContent } from './_components/localize-impact-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.impact.metadata

  return divisionPageMetadata(locale, '/impact', title, description)
}

async function WowImpactPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeImpactContent(dictionary.divisionLandings.impact)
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
    copy.services.items,
    landingContentCards(content, 'services'),
  )

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
      <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <ImpactHero content={copy.hero} />

        <ImpactWorkSection content={copy.work} workExplorer={workExplorer} />

        <WowDivisionsMarquee />

        <ImpactChallengeSection content={copy.challenge} />

        <ImpactServicesSection content={copy.services} items={serviceItems} />

        <ImpactApproachSection content={copy.approach} />

        <ImpactProcessSection content={copy.process} />

        <div className="-mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20">
          <WowSuperAgencyClient {...superAgencyClientSection} />
        </div>

        <ImpactPackagesSection content={copy.packages} />

        <ImpactChannelsSection content={copy.channels} />

        <WowEcosystem ecosystem={dictionary.ecosystem} />

        <ImpactFaqSection header={copy.faqHeader} faqs={copy.faqs} />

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

export const generateMetadata = withPageSeo('/impact', pageMetadata)

export default withPageSchema(WowImpactPage, generateMetadata)
