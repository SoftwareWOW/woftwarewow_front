import { defaultLocale, type Locale } from '@/i18n/config'
import { MOVED_PATHS } from '@/lib/seo/moved-paths'
import { isSameText } from '@/lib/seo/translation-status'
import { getBlogPostFeed } from '@/lib/strapi/fetchers/blog'
import { mapStrapiBlogPosts } from '@/lib/strapi/mappers/blog'

type HomeArticle = {
  id: number
  date: string
  title: string
  description: string
  thumbnail: string
  href: string
}

/** Published blog posts as homepage cards, newest first. Posts not translated yet are left out in French. */
export async function loadHomeBlogCards(locale: Locale): Promise<HomeArticle[]> {
  const [feed, english] = await Promise.all([getBlogPostFeed(locale), getBlogPostFeed(defaultLocale)])
  const englishTitles = new Map(english.map((post) => [post.slug, post.title]))
  const posts = feed
    .filter((post) => locale === defaultLocale || !isSameText(post.title, englishTitles.get(post.slug)))
    .sort((a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''))

  return mapStrapiBlogPosts(posts).flatMap((post, index) => {
    const href = `/blog/${post.slug}`
    const thumbnail = post.thumbnail ?? post.featureImage
    if (!thumbnail || href in MOVED_PATHS) return []
    return [{ id: index + 1, date: post.date ?? '', title: post.title, description: post.description ?? '', thumbnail, href }]
  })
}

/**
 * Every card must open the article it shows. A card with its own link in Strapi is kept. One that only points to the
 * blog list gets the post with the same title, or else makes room for the newest post not shown yet.
 */
export function linkGrowthArticles<T extends HomeArticle>(cards: T[] | null, posts: HomeArticle[]): HomeArticle[] | null {
  if (!cards) return posts.length ? posts.slice(0, 6) : null
  const byTitle = (card: HomeArticle) => posts.find((post) => isSameText(post.title, card.title))
  const isSpecific = (card: HomeArticle) => /^\/blog\/.+/.test(card.href) || !card.href.startsWith('/blog')
  const taken = new Set(cards.map((card) => (isSpecific(card) ? card.href : byTitle(card)?.href)))
  const spare = posts.filter((post) => !taken.has(post.href))

  return cards.map((card) => {
    if (isSpecific(card)) return card
    const same = byTitle(card)
    if (same) return { ...card, href: same.href }
    const next = spare.shift()
    return next ? { ...next, id: card.id } : card
  })
}
