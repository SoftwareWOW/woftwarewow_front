import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowSocial')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowSocial')
export default createDivisionCaseStudyDetailsPage('wowSocial')
