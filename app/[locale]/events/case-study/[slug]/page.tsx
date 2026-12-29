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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowEvents')

export const generateMetadata = withPageSeo('/events/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowEvents'), caseStudySeo('wowEvents'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowEvents'), generateMetadata, caseStudyNodes('wowEvents'))
