import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowMarketing')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowMarketing')
export default createDivisionCaseStudyDetailsPage('wowMarketing')
