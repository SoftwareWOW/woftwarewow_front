import { withPageSchema } from '@/components/seo/withPageSchema'
import { caseStudyNodes, caseStudySeo } from '@/lib/seo/cms-seo'
import { withPageSeo } from '@/lib/seo/page-seo'
import CaseStudyDetailsPageContent from '@/components/wow/case-study/CaseStudyDetailsPageContent'
import {
  buildCaseStudyDetailsMetadata,
  generateCaseStudyStaticParams,
} from '@/components/wow/case-study/caseStudyPageHelpers'
import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

export const revalidate = 60
export const dynamicParams = true

type PageProps = {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateStaticParams() {
  return generateCaseStudyStaticParams()
}

async function pageMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params
  return buildCaseStudyDetailsMetadata(slug, locale as Locale)
}

const CaseStudyDetailsPage = async ({ params }: PageProps) => {
  const { slug, locale } = await params
  setRequestLocale(locale as Locale)

  return (
    <CaseStudyDetailsPageContent
      locale={locale as Locale}
      slug={slug}
      ctaAriaLabel="Contact WOW Superagency"
    />
  )
}

export const generateMetadata = withPageSeo('/case-study/[slug]', pageMetadata, caseStudySeo())

export default withPageSchema(CaseStudyDetailsPage, generateMetadata, caseStudyNodes())
