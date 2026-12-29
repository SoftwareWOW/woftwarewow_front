import { defaultLocale, type Locale, locales } from '@/i18n/config'
import { divisionIdBySlug, type DivisionSiteSlug } from '@/i18n/division-paths'
import { loadLearningEventSlugs } from '@/lib/events/load-event-detail'
import { getStaticEventBySlug } from '@/lib/events/static-events'
import {
  blogPostLocales,
  careerLocales,
  caseStudyListSeo,
  caseStudyLocales,
  caseStudyPath,
  eventLocales,
  isRealCareerSlug,
} from '@/lib/seo/cms-seo'
import { MOVED_PATHS } from '@/lib/seo/moved-paths'
import { isIndexablePath } from '@/lib/seo/page-policy'
import { STATIC_PUBLIC_PATHS } from '@/lib/seo/public-routes'
import { staticPageLocales } from '@/lib/seo/translation-status'
import { generateCaseStudyStaticParams } from '@/components/wow/case-study/caseStudyPageHelpers'
import { getBlogPostFeed } from '@/lib/strapi/fetchers/blog'
import { getCaseStudyProjects } from '@/lib/strapi/fetchers/case-study'
import { loadCareerPostSlugs } from '@/lib/strapi/load-career-post'
import { resolveCaseStudySlug } from '@/lib/case-study/slug'

export type SitemapPage = {
  path: string
  locales: readonly Locale[]
  /** Real modification date. Left out when it is not known rather than claiming "today". */
  lastModified?: string
}

/** One failing collection must not empty the whole sitemap. */
async function safely(label: string, load: () => Promise<SitemapPage[]>): Promise<SitemapPage[]> {
  try {
    return await load()
  } catch (error) {
    console.error(`[sitemap] ${label} left out:`, error)
    return []
  }
}

async function blogPages(): Promise<SitemapPage[]> {
  const posts = await getBlogPostFeed(defaultLocale)
  return Promise.all(
    posts.map(async (post) => ({
      path: `/blog/${post.slug}`,
      locales: await blogPostLocales(post),
      lastModified: post.updatedAt ?? post.releaseDate ?? undefined,
    })),
  )
}

async function caseStudyPages(): Promise<SitemapPage[]> {
  const [params, projects] = await Promise.all([generateCaseStudyStaticParams(), getCaseStudyProjects(defaultLocale)])
  const dates = new Map(projects.map((project) => [resolveCaseStudySlug(project), project.updatedAt]))
  return Promise.all(
    params.map(async ({ slug }) => {
      const path = await caseStudyPath({ slug })
      return {
        path,
        locales: await caseStudyLocales({ slug }),
        lastModified: dates.get(path.split('/').pop()!) ?? undefined,
      }
    }),
  )
}

async function careerPages(): Promise<SitemapPage[]> {
  const slugs = (await loadCareerPostSlugs(defaultLocale)).filter(isRealCareerSlug)
  return Promise.all(
    slugs.map(async (slug) => ({ path: `/career/${slug}`, locales: await careerLocales({ slug }) })),
  )
}

async function eventPages(): Promise<SitemapPage[]> {
  // French events can have their own address, so both lists count.
  const all = await Promise.all(locales.map(loadLearningEventSlugs))
  const slugs = [...new Set(all.flat())].filter((slug) => !getStaticEventBySlug(slug))
  return Promise.all(
    slugs.map(async (slug) => ({ path: `/event/${slug}`, locales: await eventLocales({ slug }) })),
  )
}

async function staticPages(): Promise<SitemapPage[]> {
  const pages = await Promise.all(
    STATIC_PUBLIC_PATHS.map(async (path) => {
      const division = path.match(/^\/([a-z]+)\/case-study$/)?.[1] as DivisionSiteSlug | undefined
      const listed = division ? await caseStudyListSeo(divisionIdBySlug[division]).index() : true
      return listed ? [{ path, locales: staticPageLocales(path) }] : []
    }),
  )
  return pages.flat()
}

/** Every public, indexable page of the main site, once per real address. */
export async function getSitemapPages(): Promise<SitemapPage[]> {
  const pages = await Promise.all([
    safely('static pages', staticPages),
    safely('blog', blogPages),
    safely('case studies', caseStudyPages),
    safely('careers', careerPages),
    safely('events', eventPages),
  ])
  const unique = new Map(pages.flat().map((page) => [page.path, page]))
  return [...unique.values()].filter((page) => isIndexablePath(page.path) && !(page.path in MOVED_PATHS))
}
