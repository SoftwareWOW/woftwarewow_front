import { withPageSchema } from '@/components/seo/withPageSchema'
import { caseStudyListSeo } from '@/lib/seo/cms-seo'
import { withPageSeo } from '@/lib/seo/page-seo'
import {
  createDivisionCaseStudyListMetadata,
  createDivisionCaseStudyListPage,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60

export const generateMetadata = withPageSeo('/intelligence/case-study', createDivisionCaseStudyListMetadata('wowIntelligence'), caseStudyListSeo('wowIntelligence'))

export default withPageSchema(createDivisionCaseStudyListPage('wowIntelligence'), generateMetadata)
