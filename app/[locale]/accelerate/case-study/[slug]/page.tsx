import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowAccelerate')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowAccelerate')
export default createDivisionCaseStudyDetailsPage('wowAccelerate')
