import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import LayoutOne from '@/components/shared/LayoutOne'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import WhiteLabelCapabilities from './_components/WhiteLabelCapabilities'
import WhiteLabelHero from './_components/WhiteLabelHero'
import { buildPageHero } from '@/lib/strapi/resolve-page-hero'
import type { CmsProcessSection } from '@/lib/strapi/mappers/page-sections'


import HowWePartner from './_components/HowWePartner'
import PartnerBenefits from './_components/PartnerBenefits'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import {
  buildSuperagencyPageMetadata,
  loadSuperagencyPage, resolvePageSections,
} from '@/lib/strapi/superagency-page-loader'

const PAGE_SLUG = 'whitelabel' as const

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  return buildSuperagencyPageMetadata(cms, { title: 'White-label' })
}

async function WhiteLabelPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  const cms = await loadSuperagencyPage(PAGE_SLUG, locale as Locale)
  const hero = buildPageHero(PAGE_SLUG, {}, cms.hero)
  const sections = resolvePageSections(cms, PAGE_SLUG)
  const howWePartner = sections.howWePartner as CmsProcessSection | undefined

  return (
    <LayoutOne>
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-24 lg:gap-32 xl:gap-40">
        <WhiteLabelHero {...hero} />
        <WhiteLabelCapabilities {...(sections.capabilities ?? {})} />
        <HowWePartner
          eyebrow={howWePartner?.eyebrow}
          title={howWePartner?.title}
          description={howWePartner?.description}
          steps={howWePartner?.steps}
          image={howWePartner?.image}
        />
        <PartnerBenefits {...(sections.partnerBenefits ?? {})} />
        <WowGrowthCta
          accentText="Ready to Deliver"
          mainText="More Together?"
          ariaLabel="Become a WOW white-label partner"
        />
      </div>
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/whitelabel', pageMetadata)

export default withPageSchema(WhiteLabelPage, generateMetadata)
