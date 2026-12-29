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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowHub')

export const generateMetadata = withPageSeo('/hub/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowHub'), caseStudySeo('wowHub'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowHub'), generateMetadata, caseStudyNodes('wowHub'))
