import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'

import WowEcosystem from '@/components/wow/WowEcosystem'

import { getDictionary } from '@/i18n/dictionary'

import type { Locale } from '@/i18n/config'

import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'

import { mergeExploreTopics } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import { landingContentCards } from '@/lib/strapi/mappers/division-landing'

import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'

import { setRequestLocale } from 'next-intl/server'

import HubChallengeSection from './_components/HubChallengeSection'

import HubCommunitySection from './_components/HubCommunitySection'

import HubExploreSection from './_components/HubExploreSection'

import HubFaqSection from './_components/HubFaqSection'

import HubHero from './_components/HubHero'

import HubHowItWorksSection from './_components/HubHowItWorksSection'

import HubLearningOptionsSection from './_components/HubLearningOptionsSection'

import HubLearningPathwaysSection from './_components/HubLearningPathwaysSection'

import HubProgramsSection from './_components/HubProgramsSection'

import { localizeHubContent } from './_components/localize-hub-content'

import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.hub.metadata

  return divisionPageMetadata(locale, '/hub', title, description)
}

async function WowHubPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeHubContent(dictionary.divisionLandings.hub)
  const { imageMap, content } = await loadDivisionLandingBundles('wowHub', typedLocale)
  const exploreTopics = mergeExploreTopics(
    copy.explore.topics,
    landingContentCards(content, 'explore'),
  )
  const exploreFromCms = Boolean(landingContentCards(content, 'explore')?.length)

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
      <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <HubHero content={copy.hero} />

        <HubExploreSection
          section={{ ...copy.explore, topics: exploreTopics }}
          useCmsTopics={exploreFromCms}
        />

        <WowDivisionsMarquee />

        <HubChallengeSection content={copy.challenge} />

        <HubProgramsSection content={copy.programs} />

        <HubLearningPathwaysSection content={copy.learningPathways} />

        <HubHowItWorksSection content={copy.howItWorks} />

        <HubLearningOptionsSection content={copy.learningOptions} />

        <HubCommunitySection content={copy.community} />

        <WowEcosystem ecosystem={dictionary.ecosystem} />

        <HubFaqSection header={copy.faqHeader} faqs={copy.faqs} />

        <div className="mb-3">
          <WowGrowthCta
            leadingText={dictionary.growthCta.hub.leadingText}
            instrumentText={dictionary.growthCta.hub.instrumentText}
            ariaLabel={dictionary.growthCta.hub.ariaLabel}
          />
        </div>
      </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/hub', pageMetadata)

export default withPageSchema(WowHubPage, generateMetadata)
