import { withPageSchema } from '@/components/seo/withPageSchema'
import { linkGrowthArticles, loadHomeBlogCards } from '@/lib/blog/home-articles'
import { withPageSeo } from '@/lib/seo/page-seo'
import LandingScrollResizeGuard from '@/components/wow/sections/LandingScrollResizeGuard'
import WowHero from '@/components/wow/sections/WowHero'
import WowHeroServerHeadline from '@/components/wow/sections/WowHeroServerHeadline'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { getSuperagencyHomepage } from '@/lib/strapi/fetchers/superagency'
import {
  mapStrapiDivisions,
  mapStrapiEcosystem,
  mapStrapiFaqs,
  mapStrapiGrowthArticles,
  mapStrapiGrowthCta,
  mapStrapiHeroCopy,
  mapStrapiHumanTouch,
  mapStrapiPartnerLogos,
  mapStrapiProjects,
  mapStrapiSolutionCategories,
  mapStrapiSolutionsSection,
  mapStrapiStats,
  mapStrapiTestimonialExtras,
  mapStrapiTestimonials,
} from '@/lib/strapi/mappers/superagency'

function SectionFallback({ minHeight = '320px' }: { minHeight?: string }) {
  return <div aria-hidden className="w-full" style={{ minHeight }} />
}

const WowEcosystem = dynamic(() => import('@/components/wow/WowEcosystem'), {
  loading: () => <SectionFallback minHeight="520px" />,
})
const WowSuperAgencyClient = dynamic(
  () => import('@/components/wow/sections/WowSuperAgencyClient'),
  { loading: () => <SectionFallback minHeight="480px" /> },
)
const Stats = dynamic(() => import('@/components/wow/LandascapComponets/Stats'), {
  loading: () => <SectionFallback minHeight="360px" />,
})
const DevisionOverview = dynamic(
  () => import('@/components/wow/LandascapComponets/DevisionOverview'),
  { loading: () => <SectionFallback minHeight="100svh" /> },
)
const SolutionToChallenges = dynamic(
  () => import('@/components/wow/LandascapComponets/SolutionToChallench'),
  { loading: () => <SectionFallback minHeight="640px" /> },
)
const Marquess = dynamic(() => import('@/components/wow/LandascapComponets/Marquee'))
const Marquee = dynamic(() => import('@/components/wow/shared/Marquee'))
const HumanTuch = dynamic(() => import('@/components/wow/LandascapComponets/HumanTuch'))
const Faq = dynamic(() => import('@/components/wow/LandascapComponets/Faq'))
const WowProjects = dynamic(() => import('@/components/wow/LandascapComponets/WowProjects'))
const GrowthStrategies = dynamic(() => import('@/components/wow/LandascapComponets/GrowthStrategies'))
const WowGrowthCta = dynamic(() => import('@/components/wow/LandascapComponets/WowGrowthCta'))

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const dictionary = await getDictionary(locale)
  return { title: dictionary.metadata.title, description: dictionary.metadata.description }
}

const Home = async ({ params }: Props) => {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale as Locale)

  const typedLocale = locale as Locale
  const dictionary = await getDictionary(locale)
  const [cms, blogCards] = await Promise.all([getSuperagencyHomepage(typedLocale), loadHomeBlogCards(typedLocale)])

  const heroCopy = mapStrapiHeroCopy(cms.hero)
  const ecosystem = mapStrapiEcosystem(cms.ecosystem, dictionary.ecosystem)
  const superAgencyClient = mapStrapiTestimonials(cms.testimonials, dictionary.superAgencyClient)
  const testimonialExtras = mapStrapiTestimonialExtras(cms.testimonials)
  const stats = mapStrapiStats(cms.stats)
  const divisions = mapStrapiDivisions(cms.divisions)
  const solutions = mapStrapiSolutionsSection(cms.solutions)
  const solutionCategories = mapStrapiSolutionCategories(cms.solutionCategories)
  const faqs = mapStrapiFaqs(cms.faqs)
  const projects = mapStrapiProjects(cms.projects)
  const growthArticles = linkGrowthArticles(mapStrapiGrowthArticles(cms.growthArticles), blogCards)
  const partnerLogos = mapStrapiPartnerLogos(cms.partnerLogos)
  const humanTouch = mapStrapiHumanTouch(cms.humanTouch)
  const growthCta = mapStrapiGrowthCta(cms.growthCta)

  return (
    <>
      {typedLocale === 'en-US' ? <LandingScrollResizeGuard /> : null}
      <WowHeroServerHeadline headline={heroCopy?.headline} lead={heroCopy?.lead} />
      <WowHero
        hero={dictionary.hero}
        copy={heroCopy ?? undefined}
        stabilizeProgressOnViewportChange={typedLocale === 'en-US'}
        serverHeadline
      />
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40 2xl:gap-[200px]">
        <div className="flex flex-col gap-0 lg:contents">
          <WowSuperAgencyClient
            superAgencyClient={superAgencyClient}
            clientImages={
              Object.keys(testimonialExtras.clientImages).length
                ? testimonialExtras.clientImages
                : undefined
            }
            reviewCaseStudies={
              Object.keys(testimonialExtras.reviewCaseStudies).length
                ? testimonialExtras.reviewCaseStudies
                : undefined
            }
          />
          <WowEcosystem ecosystem={ecosystem} />
        </div>
        <Stats intro={stats?.intro} stats={stats?.stats} />
        <DevisionOverview divisions={divisions ?? undefined} />
        <SolutionToChallenges
          sectionLabel={solutions?.sectionLabel}
          heading={solutions?.heading}
          description={solutions?.description}
          initialVisibleCount={solutions?.initialVisibleCount}
          viewAllLabel={solutions?.viewAllLabel}
          contactLabel={solutions?.contactLabel}
          categories={solutionCategories ?? undefined}
        />
        <Marquess />
        <Marquee logos={partnerLogos ?? undefined} />
        <HumanTuch
          sectionLabel={humanTouch?.sectionLabel}
          title={humanTouch?.title}
          founder={humanTouch?.founder}
          galleryItems={humanTouch?.galleryItems}
        />
        <Faq faqs={faqs ?? undefined} />
        <WowProjects projects={projects ?? undefined} />
        <GrowthStrategies articles={growthArticles ?? undefined} />
        <div className="mb-3">
          <WowGrowthCta
            leadingText={dictionary.growthCta.superagency.leadingText}
            instrumentText={dictionary.growthCta.superagency.instrumentText}
            ariaLabel={
              growthCta?.ariaLabel ?? dictionary.growthCta.superagency.ariaLabel
            }
          />
        </div>
      </div>
    </>
  )
}

export const generateMetadata = withPageSeo('/', pageMetadata)

export default withPageSchema(Home, generateMetadata)
