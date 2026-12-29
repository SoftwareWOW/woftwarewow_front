import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import TestimonialV2 from '@/components/shared/TestimonialV2'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import WowEcosystem from '@/components/wow/WowEcosystem'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/config'
import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { mergeServiceItemsWithAlt } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import { landingContentCards, landingContentWork } from '@/lib/strapi/mappers/division-landing'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'
import { setRequestLocale } from 'next-intl/server'
import EventsApproachSection from './_components/EventsApproachSection'
import EventsChallengeSection from './_components/EventsChallengeSection'
import EventsFaqSection from './_components/EventsFaqSection'
import EventsHero from './_components/EventsHero'
import EventsPackagesSection from './_components/EventsPackagesSection'
import EventsProcessSection from './_components/EventsProcessSection'
import EventsServicesSection from './_components/EventsServicesSection'
import EventsToolsSection from './_components/EventsToolsSection'
import EventsWorkSection from './_components/EventsWorkSection'
import { localizeEventsContent } from './_components/localize-events-content'
import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.events.metadata

  return divisionPageMetadata(locale, '/events', title, description)
}

async function WowEventsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeEventsContent(dictionary.divisionLandings.events)
  const { imageMap, content } = await loadDivisionLandingBundles('wowEvents', typedLocale)
  const workExplorer = landingContentWork(content, 'work')
  const serviceItems = mergeServiceItemsWithAlt(
    copy.services.items,
    landingContentCards(content, 'services'),
  )

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
    <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
      <EventsHero content={copy.hero} />
      <EventsWorkSection content={copy.work} workExplorer={workExplorer} />
      <WowDivisionsMarquee />
      <EventsChallengeSection content={copy.challenge} />
      <EventsServicesSection content={copy.services} items={serviceItems} />
      <EventsApproachSection content={copy.approach} />
      <EventsProcessSection content={copy.process} />
      <TestimonialV2 reviews={[...copy.clientReviews]} />
      <EventsPackagesSection content={copy.packages} />
      <EventsToolsSection content={copy.tools} />
      <WowEcosystem ecosystem={dictionary.ecosystem} />
      <EventsFaqSection header={copy.faqHeader} faqs={copy.faqs} />
      <div className="mb-3">
        <WowGrowthCta
          leadingText={dictionary.growthCta.events.leadingText}
          instrumentText={dictionary.growthCta.events.instrumentText}
          ariaLabel={dictionary.growthCta.events.ariaLabel}
        />
      </div>
    </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/events', pageMetadata)

export default withPageSchema(WowEventsPage, generateMetadata)
