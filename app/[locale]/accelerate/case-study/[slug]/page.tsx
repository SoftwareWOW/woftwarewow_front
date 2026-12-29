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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowAccelerate')

export const generateMetadata = withPageSeo('/accelerate/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowAccelerate'), caseStudySeo('wowAccelerate'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowAccelerate'), generateMetadata, caseStudyNodes('wowAccelerate'))
