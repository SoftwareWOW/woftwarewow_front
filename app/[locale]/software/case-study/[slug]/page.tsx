import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('softwareWow')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('softwareWow')
export default createDivisionCaseStudyDetailsPage('softwareWow')
