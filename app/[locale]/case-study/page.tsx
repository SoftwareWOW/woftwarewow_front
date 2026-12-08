import CaseStudyListPageContent from '@/components/wow/case-study/CaseStudyListPageContent'
import { buildCaseStudyListMetadata } from '@/components/wow/case-study/caseStudyPageHelpers'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

export const revalidate = 60

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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

export default CaseStudyPage
