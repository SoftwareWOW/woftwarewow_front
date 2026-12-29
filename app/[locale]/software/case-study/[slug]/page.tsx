import { withPageSchema } from '@/components/seo/withPageSchema'
import { caseStudyNodes, caseStudySeo } from '@/lib/seo/cms-seo'
import { withPageSeo } from '@/lib/seo/page-seo'
import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('softwareWow')

export const generateMetadata = withPageSeo('/software/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('softwareWow'), caseStudySeo('softwareWow'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('softwareWow'), generateMetadata, caseStudyNodes('softwareWow'))
