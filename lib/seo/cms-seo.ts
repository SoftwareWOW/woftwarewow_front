import { defaultLocale, type Locale, locales } from '@/i18n/config'
import { type DivisionId, divisionSlugById } from '@/i18n/division-paths'
import { loadLearningEventBySlug } from '@/lib/events/load-event-detail'
import { getStaticEventBySlug } from '@/lib/events/static-events'
import type { PageParams, PageProps, PageSeo } from '@/lib/seo/page-seo'
import { articleNode, organizationId, type SchemaNode } from '@/lib/seo/structured-data'
import { isSameText } from '@/lib/seo/translation-status'
import { loadBlogPostBySlug } from '@/lib/strapi/load-blog-post'
import { loadCareerPostBySlug } from '@/lib/strapi/load-career-post'
import { loadCaseStudyList } from '@/lib/strapi/load-case-study-list'
import { loadCaseStudyBySlug } from '@/lib/strapi/load-case-study'

type SlugParams = PageParams & { slug: string }

/** Strapi answers with the English entry when French is missing, and some French entries still hold English text. */
async function localesWithText(
  load: (locale: Locale) => Promise<string | null | undefined>,
): Promise<readonly Locale[]> {
  const texts = await Promise.all(locales.map(load))
  const english = texts[locales.indexOf(defaultLocale)]
  const available = locales.filter(
    (locale, index) => Boolean(texts[index]?.trim()) && (locale === defaultLocale || !isSameText(english, texts[index])),
  )
  return available.length ? available : [defaultLocale]
}

export function blogPostLocales({ slug }: { slug: string }): Promise<readonly Locale[]> {
  return localesWithText(async (locale) => {
    const loaded = await loadBlogPostBySlug(slug, locale)
    return loaded && (loaded.post.content || loaded.post.description)
  })
}

export function caseStudyLocales({ slug }: { slug: string }, divisionId?: DivisionId): Promise<readonly Locale[]> {
  return localesWithText(async (locale) => {
    const study = (await loadCaseStudyBySlug(slug, locale, divisionId))?.study
    return study && [study.tagline, study.subtitle, ...(study.aboutClient ?? [])].join(' ')
  })
}

export function careerLocales({ slug }: { slug: string }): Promise<readonly Locale[]> {
  return localesWithText(async (locale) => {
    const post = (await loadCareerPostBySlug(slug, locale))?.post
    return post && (post.content || post.description)
  })
}

export function eventLocales({ slug }: { slug: string }): Promise<readonly Locale[]> {
  return localesWithText(async (locale) => (await loadLearningEventBySlug(slug, locale))?.description)
}

/**
 * One address per case study. The same project opens under its division, and under spelling variants of its slug
 * (`davinci-lounge` / `da-vinci-lounge`), so all of them name this one as the original.
 */
export async function caseStudyPath({ slug }: { slug: string }, divisionId?: DivisionId): Promise<string> {
  const main = await loadCaseStudyBySlug(slug, defaultLocale)
  if (main?.study.slug) return `/case-study/${main.study.slug}`
  return divisionId ? `/${divisionSlugById[divisionId]}/case-study/${slug}` : `/case-study/${slug}`
}

export const blogPostSeo = { availableLocales: blogPostLocales, openGraphType: 'article' as const }

export function caseStudySeo(divisionId?: DivisionId) {
  return {
    availableLocales: (params: { slug: string }) => caseStudyLocales(params, divisionId),
    resolvePath: (params: { slug: string }) => caseStudyPath(params, divisionId),
    openGraphType: 'article' as const,
  }
}

/** A division without projects shows an empty list, which is nothing to find in search. */
export function caseStudyListSeo(divisionId: DivisionId) {
  return { index: async () => (await loadCaseStudyList(defaultLocale, divisionId)).length > 0 }
}

/** `superagency-career-job` is what Strapi fills in when an entry was saved without a real slug: a test entry. */
export function isRealCareerSlug(slug: string): boolean {
  return slug !== 'superagency-career-job'
}

export const careerSeo = {
  availableLocales: careerLocales,
  index: async ({ slug }: { slug: string }) => isRealCareerSlug(slug),
}

/** The sample event that ships with the site is not a real one. */
export const eventSeo = {
  availableLocales: eventLocales,
  index: async ({ slug }: { slug: string }) => !getStaticEventBySlug(slug),
}

/** ISO date, or nothing when the CMS holds free text such as "May, 2020". */
function isoDate(value?: string | null): string | null {
  const text = value?.trim()
  return text && /^\d{4}-\d{2}-\d{2}/.test(text) ? text : null
}

export async function blogPostNodes({ params }: PageProps<SlugParams>, seo: PageSeo): Promise<SchemaNode[]> {
  const { slug, locale } = await params
  const loaded = await loadBlogPostBySlug(slug, locale as Locale)
  if (!loaded) return []
  return [
    articleNode(seo, {
      type: 'BlogPosting',
      headline: loaded.post.title,
      published: isoDate(loaded.cms.releaseDate) ?? isoDate(loaded.cms.displayDate),
      modified: isoDate(loaded.cms.updatedAt),
      author: loaded.post.author?.name,
      section: loaded.post.categoryLabel,
      image: loaded.post.featureImage ?? loaded.post.thumbnail,
    }),
  ]
}

export function caseStudyNodes(divisionId?: DivisionId) {
  return async ({ params }: PageProps<SlugParams>, seo: PageSeo): Promise<SchemaNode[]> => {
    const { slug, locale } = await params
    const loaded = await loadCaseStudyBySlug(slug, locale as Locale, divisionId)
    if (!loaded) return []
    return [
      articleNode(seo, {
        type: 'Article',
        headline: loaded.study.title,
        image: loaded.study.image,
        modified: isoDate(loaded.updatedAt),
      }),
    ]
  }
}

/** Only for events entered in Strapi with a real start time. The built-in sample event is never described as an event. */
export async function eventNodes({ params }: PageProps<SlugParams>, seo: PageSeo): Promise<SchemaNode[]> {
  const { slug, locale } = await params
  if (getStaticEventBySlug(slug)) return []
  const event = await loadLearningEventBySlug(slug, locale as Locale)
  if (!event?.startsAt || !event.location) return []
  const online = /online|en ligne|virtual|virtuel/i.test(event.location)
  return [
    {
      '@type': 'Event',
      '@id': `${seo.url}#event`,
      name: event.title,
      description: event.description,
      startDate: event.startsAt,
      eventAttendanceMode: `https://schema.org/${online ? 'OnlineEventAttendanceMode' : 'OfflineEventAttendanceMode'}`,
      location: online ? { '@type': 'VirtualLocation', url: seo.url } : { '@type': 'Place', name: event.location },
      organizer: { '@id': organizationId() },
      url: seo.url,
    },
  ]
}
