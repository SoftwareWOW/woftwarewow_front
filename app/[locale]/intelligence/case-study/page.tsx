import {
  createDivisionCaseStudyListMetadata,
  createDivisionCaseStudyListPage,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60

export const generateMetadata = createDivisionCaseStudyListMetadata()
export default createDivisionCaseStudyListPage('wowIntelligence')
