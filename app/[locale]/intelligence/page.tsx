import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import BusinessProblems from '@/components/wow/wowintelligence/BusinessProblems'
import IntelligenceClients from '@/components/wow/wowintelligence/IntelligenceClients'
import IntelligenceRfq from '@/components/wow/wowintelligence/IntelligenceRfq'
import Marquess from '@/components/wow/LandascapComponets/Marquee'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/config'
import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { mergeClientReviews } from '@/lib/strapi/division-landing/merge-landing-content'
import { loadDivisionLandingBundles } from '@/lib/strapi/division-landing/prepare-division-landing'
import { landingContentClients } from '@/lib/strapi/mappers/division-landing'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'
import { setRequestLocale } from 'next-intl/server'
import IntelligenceAiSolutionsSection from './_components/IntelligenceAiSolutionsSection'
import IntelligenceFlexibleStartSection from './_components/IntelligenceFlexibleStartSection'
import IntelligenceHowWeWorkSection from './_components/IntelligenceHowWeWorkSection'
import IntelligencePracticalAiHeroSection from './_components/IntelligencePracticalAiHeroSection'
import IntelligenceProblemSection from './_components/IntelligenceProblemSection'
import IntelligenceShowcaseSection from './_components/IntelligenceShowcaseSection'
import { localizeIntelligenceContent } from './_components/localize-intelligence-content'
import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.intelligence.metadata

  return divisionPageMetadata(locale, '/intelligence', title, description)
}

async function WowIntelligencePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeIntelligenceContent(dictionary.divisionLandings.intelligence)
  const { imageMap, content } = await loadDivisionLandingBundles('wowIntelligence', typedLocale)
  const clientReviews = mergeClientReviews(
    copy.clientReviews,
    landingContentClients(content, 'clients'),
  )

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
    <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      <IntelligencePracticalAiHeroSection content={copy.practicalAi} />
      <IntelligenceProblemSection content={copy.problem} />
      <WowDivisionsMarquee />
      <IntelligenceShowcaseSection content={copy.showcase} />
      <IntelligenceAiSolutionsSection content={copy.aiSolutions} />
      <BusinessProblems />
      <IntelligenceHowWeWorkSection content={copy.howWeWork} />
      <IntelligenceClients
        eyebrow={copy.testimonials.eyebrow}
        title={copy.testimonials.title}
        clients={[...clientReviews]}
      />
      <IntelligenceFlexibleStartSection content={copy.flexibleStart} />
      <IntelligenceRfq />
      <WowGrowthCta
        leadingText={dictionary.growthCta.intelligence.leadingText}
        instrumentText={dictionary.growthCta.intelligence.instrumentText}
        ariaLabel={dictionary.growthCta.intelligence.ariaLabel}
      />
    </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/intelligence', pageMetadata)

export default withPageSchema(WowIntelligencePage, generateMetadata)
