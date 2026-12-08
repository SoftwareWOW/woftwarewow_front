import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowEvents')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowEvents')
export default createDivisionCaseStudyDetailsPage('wowEvents')
