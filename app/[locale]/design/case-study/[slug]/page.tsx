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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowDesign')

export const generateMetadata = withPageSeo('/design/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowDesign'), caseStudySeo('wowDesign'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowDesign'), generateMetadata, caseStudyNodes('wowDesign'))
