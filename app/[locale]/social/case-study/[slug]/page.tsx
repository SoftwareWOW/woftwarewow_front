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

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowSocial')

export const generateMetadata = withPageSeo('/social/case-study/[slug]', createDivisionCaseStudyDetailsMetadata('wowSocial'), caseStudySeo('wowSocial'))

export default withPageSchema(createDivisionCaseStudyDetailsPage('wowSocial'), generateMetadata, caseStudyNodes('wowSocial'))
