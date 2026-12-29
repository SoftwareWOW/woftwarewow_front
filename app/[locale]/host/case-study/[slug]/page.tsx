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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowHost')

export const generateMetadata = withPageSeo('/host/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowHost'), caseStudySeo('wowHost'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowHost'), generateMetadata, caseStudyNodes('wowHost'))
