import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowDesign')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowDesign')
export default createDivisionCaseStudyDetailsPage('wowDesign')
