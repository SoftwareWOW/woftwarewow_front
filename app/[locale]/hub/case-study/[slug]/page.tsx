import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowHub')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowHub')
export default createDivisionCaseStudyDetailsPage('wowHub')
