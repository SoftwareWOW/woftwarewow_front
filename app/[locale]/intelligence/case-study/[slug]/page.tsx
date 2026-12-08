import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  createDivisionCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export const generateStaticParams = createDivisionCaseStudyStaticParams('wowIntelligence')
export const generateMetadata = createDivisionCaseStudyDetailsMetadata('wowIntelligence')
export default createDivisionCaseStudyDetailsPage('wowIntelligence')
