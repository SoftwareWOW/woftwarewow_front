import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import FAQ from '@/components/shared/FAQ'
import LayoutOne from '@/components/shared/LayoutOne'
import WowGrowthCta from '@/components/wow/LandascapComponets/WowGrowthCta'
import type { Locale } from '@/i18n/config'
import { loadFaqItems } from '@/lib/faq-page'
import { faqNode } from '@/lib/seo/structured-data'
import { buildFooterResourceMetadata } from '@/lib/strapi/load-footer-resource-page'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

export const revalidate = 60

const PAGE_KEY = 'faq' as const

const FAQ_HEADING: Record<Locale, { before: string; accent: string }> = {
  'en-US': { before: 'Frequently Asked', accent: 'Questions' },
  'fr-CA': { before: 'Foire aux', accent: 'questions' },
}

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return buildFooterResourceMetadata(PAGE_KEY, locale as Locale, { title: 'Faq' })
}

const FAQPage = async ({ params }: Props) => {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  const faqItems = await loadFaqItems(locale as Locale)

  return (
    <LayoutOne>
      <FAQ bigTitleWithBadge={true} items={faqItems} heading={FAQ_HEADING[locale as Locale]} />
      <WowGrowthCta
        accentText="Ready to"
        mainText="Grow?"
        ariaLabel="Contact WOW Superagency"
      />
    </LayoutOne>
  )
}

export const generateMetadata = withPageSeo('/faq', pageMetadata)

export default withPageSchema(FAQPage, generateMetadata, async ({ params }, seo) =>
  faqNode(seo.url, await loadFaqItems((await params).locale as Locale)),
)
