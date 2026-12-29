import { withPageSchema } from '@/components/seo/withPageSchema'
import { withPageSeo } from '@/lib/seo/page-seo'
import CaseStudyListPageContent from '@/components/wow/case-study/CaseStudyListPageContent'
import { buildCaseStudyListMetadata } from '@/components/wow/case-study/caseStudyPageHelpers'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return buildCaseStudyListMetadata(locale as Locale)
}

const CaseStudyPage = async ({ params }: Props) => {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  return (
    <CaseStudyListPageContent
      locale={locale as Locale}
      basePath="/case-study"
      ctaAriaLabel="Contact WOW Superagency"
    />
  )
}

export const generateMetadata = withPageSeo('/case-study', pageMetadata)

export default withPageSchema(CaseStudyPage, generateMetadata)
