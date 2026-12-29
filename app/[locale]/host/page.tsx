import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'

import WowEcosystem from '@/components/wow/WowEcosystem'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import {
  mergeHostingOfferings,
  mergeServiceItemsWithAlt,
} from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import { landingContentCards } from '@/lib/strapi/mappers/division-landing'

import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { buildWowSuperAgencyClientSectionProps } from '@/lib/strapi/mappers/superagency'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { setRequestLocale } from 'next-intl/server'

import HostEssentialsServicesSection from './_components/HostEssentialsServicesSection'

import HostFaqSection from './_components/HostFaqSection'

import HostHero from './_components/HostHero'

import HostHostingSolutionsSection from './_components/HostHostingSolutionsSection'

import HostInfrastructureSection from './_components/HostInfrastructureSection'

import HostPackagesSection from './_components/HostPackagesSection'

import HostProblemSection from './_components/HostProblemSection'

import HostProcessSection from './_components/HostProcessSection'

import HostToolsSection from './_components/HostToolsSection'

import { localizeHostContent } from './_components/localize-host-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.host.metadata

  return divisionPageMetadata(locale, '/host', title, description)
}

async function WowHostPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeHostContent(dictionary.divisionLandings.host)
  const [{ imageMap, content }, homepageCms] = await Promise.all([
    loadDivisionLandingBundles('wowHost', typedLocale),
    getSuperagencyHomepage(typedLocale),
  ])
  const superAgencyClientSection = buildWowSuperAgencyClientSectionProps(
    homepageCms.testimonials,
    dictionary.superAgencyClient,
  )
  const hostingServices = mergeHostingOfferings(
    copy.hostingSolutions.services,
    landingContentCards(content, 'hostingSolutions'),
  )
  const essentialItems = mergeServiceItemsWithAlt(
    copy.essentialsServices.items,
    landingContentCards(content, 'essentials'),
  )

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
      <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <HostHero content={copy.hero} />

        <HostHostingSolutionsSection content={copy.hostingSolutions} services={hostingServices} />

        <WowDivisionsMarquee />

        <HostProblemSection content={copy.problem} />

        <HostEssentialsServicesSection content={copy.essentialsServices} items={essentialItems} />

        <HostInfrastructureSection content={copy.infrastructure} />

        <HostProcessSection content={copy.process} />

        <div className="-mt-10 sm:-mt-12 md:-mt-16 lg:-mt-20">
          <WowSuperAgencyClient {...superAgencyClientSection} />
        </div>

        <HostPackagesSection content={copy.packages} />

        <HostToolsSection content={copy.tools} />

        <WowEcosystem ecosystem={dictionary.ecosystem} />

        <HostFaqSection header={copy.faqHeader} faqs={copy.faqs} />

        <div className="mb-3">
          <WowGrowthCta
            leadingText={dictionary.growthCta.host.leadingText}
            instrumentText={dictionary.growthCta.host.instrumentText}
            ariaLabel={dictionary.growthCta.host.ariaLabel}
          />
        </div>
      </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/host', pageMetadata)

export default withPageSchema(WowHostPage, generateMetadata)
