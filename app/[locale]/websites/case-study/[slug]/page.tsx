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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowWebsites')

export const generateMetadata = withPageSeo('/websites/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowWebsites'), caseStudySeo('wowWebsites'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowWebsites'), generateMetadata, caseStudyNodes('wowWebsites'))
