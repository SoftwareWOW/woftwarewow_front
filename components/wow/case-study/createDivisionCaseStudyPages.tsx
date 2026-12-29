import CaseStudyDetailsPageContent from '@/components/wow/case-study/CaseStudyDetailsPageContent'
import CaseStudyListPageContent from '@/components/wow/case-study/CaseStudyListPageContent'
import {
  buildCaseStudyDetailsMetadata,
  buildCaseStudyListMetadata,
  generateCaseStudyStaticParams,
  getDivisionCaseStudyBasePath,
} from '@/components/wow/case-study/caseStudyPageHelpers'
import { divisionSiteConfigs } from '@/components/wow/divisions/division-site-config'
import type { Locale } from '@/i18n/config'
import type { DivisionId } from '@/i18n/division-paths'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

type ListParams = { params: Promise<{ locale: string }> }
type DetailParams = { params: Promise<{ locale: string; slug: string }> }

function ctaLabelForDivision(divisionId: DivisionId) {
  return `Contact ${divisionSiteConfigs[divisionId].name}`
}

export function createDivisionCaseStudyListPage(divisionId: DivisionId) {
  const basePath = getDivisionCaseStudyBasePath(divisionId)
  const ctaAriaLabel = ctaLabelForDivision(divisionId)

  return async function DivisionCaseStudyListPage({ params }: ListParams) {
    const { locale } = await params
    setRequestLocale(locale as Locale)
    return (
      <CaseStudyListPageContent
        locale={locale as Locale}
        basePath={basePath}
        ctaAriaLabel={ctaAriaLabel}
        divisionId={divisionId}
      />
    )
  }
}

export function createDivisionCaseStudyListMetadata(divisionId: DivisionId) {
  return async function generateMetadata({ params }: ListParams): Promise<Metadata> {
    const { locale } = await params
    return buildCaseStudyListMetadata(locale as Locale, divisionId)
  }
}

export function createDivisionCaseStudyDetailsPage(divisionId: DivisionId) {
  const ctaAriaLabel = ctaLabelForDivision(divisionId)

  return async function DivisionCaseStudyDetailsPage({ params }: DetailParams) {
    const { locale, slug } = await params
    setRequestLocale(locale as Locale)
    return (
      <CaseStudyDetailsPageContent
        locale={locale as Locale}
        slug={slug}
        ctaAriaLabel={ctaAriaLabel}
        divisionId={divisionId}
      />
    )
  }
}

export function createDivisionCaseStudyDetailsMetadata(divisionId: DivisionId) {
  return async function generateMetadata({ params }: DetailParams): Promise<Metadata> {
    const { locale, slug } = await params
    return buildCaseStudyDetailsMetadata(slug, locale as Locale, divisionId)
  }
}

export function createDivisionCaseStudyStaticParams(divisionId: DivisionId) {
  return async function generateStaticParams() {
    return generateCaseStudyStaticParams(divisionId)
  }
}

export { generateCaseStudyStaticParams }
