import { withPageSchema } from '@/components/seo/withPageSchema'
import { caseStudyListSeo } from '@/lib/seo/cms-seo'
import { withPageSeo } from '@/lib/seo/page-seo'
import {
  createDivisionCaseStudyListMetadata,
  createDivisionCaseStudyListPage,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60

export const generateMetadata = withPageSeo('/host/case-study', createDivisionCaseStudyListMetadata('wowHost'), caseStudyListSeo('wowHost'))

export default withPageSchema(createDivisionCaseStudyListPage('wowHost'), generateMetadata)
