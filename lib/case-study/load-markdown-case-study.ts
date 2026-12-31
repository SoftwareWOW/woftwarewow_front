import { normalizeCaseStudyData } from '@/lib/case-study/normalizeCaseStudyData'
import getMarkDownContent from '@/utils/GetMarkDownContent'

/** Projects that are not in Strapi: written in English in data/case-study. */
export function loadMarkdownCaseStudy(slug: string) {
  try {
    const studyFile = getMarkDownContent('data/case-study/', slug)
    return normalizeCaseStudyData(studyFile.data as Record<string, unknown>, slug)
  } catch {
    return null
  }
}
