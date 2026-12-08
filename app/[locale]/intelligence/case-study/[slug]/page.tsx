import {
  createDivisionCaseStudyDetailsMetadata,
  createDivisionCaseStudyDetailsPage,
  generateCaseStudyStaticParams,
} from '@/components/wow/case-study/createDivisionCaseStudyPages'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  return generateCaseStudyStaticParams()
}

export const generateMetadata = createDivisionCaseStudyDetailsMetadata()
export default createDivisionCaseStudyDetailsPage('wowIntelligence')
