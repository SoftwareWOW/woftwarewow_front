import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import AuthorityFoundation from '@/app/[locale]/packages/brand-authority/_components/AuthorityFoundation'
import AccelerateFlexibleStartSection from './_components/AccelerateFlexibleStartSection'
import AccelerateFrameworkSection from './_components/AccelerateFrameworkSection'
import AccelerateHero from './_components/AccelerateHero'
import AccelerateServicesGrid from './_components/AccelerateServicesGrid'
import AccelerateHowWeWorkSection from './_components/AccelerateHowWeWorkSection'
import AccelerateProblemSection from './_components/AccelerateProblemSection'
import AccelerateFaqSection from './_components/AccelerateFaqSection'
import AccelerateStatsMarqueeSection from './_components/AccelerateStatsMarqueeSection'
import { localizeAccelerateContent } from './_components/localize-accelerate-content'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import WowSuperAgencyClient from '@/components/wow/sections/WowSuperAgencyClient'
import WowEcosystem from '@/components/wow/WowEcosystem'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/config'
import { DivisionLandingImageProvider } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { getDivisionLandingPage } from '@/lib/strapi/fetchers/division-landing'
import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import { mapDivisionLandingImages } from '@/lib/strapi/mappers/division-landing'
import { buildWowSuperAgencyClientSectionProps } from '@/lib/strapi/mappers/superagency'
import { divisionPageMetadata } from '@/lib/seo/division-page-metadata'
import { setRequestLocale } from 'next-intl/server'
import WowDivisionsMarquee from '@/components/wow/LandascapComponets/WowDivisionsMarquee'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props) {
  const { locale } = await params
  const dictionary = await getDictionary(locale as Locale)
  const { title, description } = dictionary.divisionLandings.accelerate.metadata

  return divisionPageMetadata(locale, '/accelerate', title, description)
}

async function WowAcceleratePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(typedLocale)
  const copy = localizeAccelerateContent(dictionary.divisionLandings.accelerate)
  const [landing, homepageCms] = await Promise.all([
    getDivisionLandingPage('wowAccelerate', typedLocale),
    getSuperagencyHomepage(typedLocale),
  ])
  const imageMap = mapDivisionLandingImages(landing, 'wowAccelerate')
  const superAgencyClientSection = buildWowSuperAgencyClientSectionProps(
    homepageCms.testimonials,
    dictionary.superAgencyClient,
  )

  const solutions = copy.solutions

  return (
    <DivisionLandingImageProvider imageMap={imageMap}>
    <div className="flex w-full min-w-0 flex-col gap-12 overflow-x-clip bg-background transition-colors duration-300 dark:bg-background sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
      <AccelerateHero content={copy.hero} />
      <AccelerateStatsMarqueeSection content={copy.stats} />
      <WowDivisionsMarquee />
      <AccelerateProblemSection content={copy.problem} />
      <AccelerateServicesGrid content={copy.services} />
      <AuthorityFoundation
        sectionId="solutions"
        eyebrow={solutions.eyebrow}
        title={solutions.title}
        accentTitle={solutions.accentTitle}
        description={solutions.description}
        items={[...solutions.items]}
      />
      <AccelerateFrameworkSection content={copy.framework} />
      <AccelerateHowWeWorkSection content={copy.howWeWork} />
      <WowSuperAgencyClient {...superAgencyClientSection} />
      <AccelerateFlexibleStartSection content={copy.flexibleStart} />
      <WowEcosystem ecosystem={dictionary.ecosystem} />
      <AccelerateFaqSection header={copy.faqHeader} faqs={copy.faqs} />
      <div className="mb-3">
        <WowGrowthCta
          leadingText={dictionary.growthCta.accelerate.leadingText}
          instrumentText={dictionary.growthCta.accelerate.instrumentText}
          ariaLabel={dictionary.growthCta.accelerate.ariaLabel}
        />
      </div>
    </div>
    </DivisionLandingImageProvider>
  )
}

export const generateMetadata = withPageSeo('/accelerate', pageMetadata)

export default withPageSchema(WowAcceleratePage, generateMetadata)
