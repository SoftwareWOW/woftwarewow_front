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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowIntelligence')

export const generateMetadata = withPageSeo('/intelligence/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowIntelligence'), caseStudySeo('wowIntelligence'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowIntelligence'), generateMetadata, caseStudyNodes('wowIntelligence'))
