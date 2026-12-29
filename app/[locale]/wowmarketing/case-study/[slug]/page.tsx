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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowMarketing')

export const generateMetadata = withPageSeo('/marketing/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowMarketing'), caseStudySeo('wowMarketing'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowMarketing'), generateMetadata, caseStudyNodes('wowMarketing'))
