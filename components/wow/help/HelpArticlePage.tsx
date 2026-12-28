import ReactMarkdown from 'react-markdown'
import rehypeSlug from 'rehype-slug'

import { HelpArticleActions } from '@/components/wow/help/HelpArticleActions'
import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpArticleToc } from '@/components/wow/help/HelpArticleToc'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { helpArticleJsonLd } from '@/lib/help-kb/article-html'
import { resolveArticleTypeLabel, resolveCategoryLabel } from '@/lib/help-kb/catalog'
import { fillCopy, helpLocaleHref } from '@/lib/help-kb/locale'
import { extractHelpToc } from '@/lib/help-kb/toc'
import { helpKbCanonicalUrl, helpKbSearchHref } from '@/lib/help-kb/urls'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbTag,
} from '@/lib/help-kb/types'

type HelpArticlePageProps = {
  article: HelpKbArticle
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  tags: HelpKbTag[]
  related: HelpKbArticle[]
  locale: Locale
  copy: HelpCenterCopy
}

function bodyWithoutRepeatedTitle(body: string, title: string): string {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return body.replace(new RegExp(`^\\s*#\\s+${escaped}\\s*\\n+`, 'i'), '')
}

function formatDate(value: string, locale: Locale): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' })
}

export function HelpArticlePage({
  article,
  brands,
  categories,
  types,
  tags,
  related,
  locale,
  copy,
}: HelpArticlePageProps) {
  const url = helpKbCanonicalUrl(`/${article.urlSlug}`, locale)
  /** English shown because this language is not published yet. */
  const standsIn = article.contentLocale !== locale
  const textLang = standsIn ? article.contentLocale : undefined
  const mainCategory = categories.find((category) => category.slug === article.category)
  const body = bodyWithoutRepeatedTitle(article.body, article.title)
  const toc = extractHelpToc(body)
  const typeLabel = resolveArticleTypeLabel(types, article.articleType)
  const relatedBrands = article.brands
    .map((id) => brands.find((brand) => brand.id === id))
    .filter((item): item is HelpKbBrand => Boolean(item))
  const categoryLabels = article.categories
    .map((slug) => resolveCategoryLabel(categories, slug))
    .filter((item): item is string => Boolean(item))
  const details = [
    ...new Set([article.updatedAt ? fillCopy(copy.updated, { date: formatDate(article.updatedAt, locale) }) : null, typeLabel, ...categoryLabels]),
  ].filter((item): item is string => Boolean(item))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: helpArticleJsonLd({
            article,
            url,
            brands,
            categories,
            locale,
            homeLabel: copy.helpCenter,
            tagNames: article.tags.map((slug) => tags.find((tag) => tag.slug === slug)?.name ?? slug),
          }),
        }}
      />
      <article className="help-kb-article">
        <nav className="help-kb-breadcrumb" aria-label={copy.breadcrumb}>
          <ol>
            <li>
              <a href={helpLocaleHref(locale)}>{copy.helpCenter}</a>
            </li>
            {article.category ? (
              <li>
                <a href={helpKbSearchHref({ categories: [mainCategory?.urlSlug ?? article.category] }, locale)}>
                  {resolveCategoryLabel(categories, article.category)}
                </a>
              </li>
            ) : null}
            <li aria-current="page" lang={textLang}>{article.title}</li>
          </ol>
        </nav>

        <header className="help-kb-article-hero">
          <p className="help-kb-article-hero__label">{copy.articleLabel}</p>
          <h1 lang={textLang}>{article.title}</h1>
          {article.description ? (
            <p className="help-kb-article-hero__lede" lang={textLang}>
              {article.description}
            </p>
          ) : null}
          {standsIn ? (
            <p className="help-kb-article-notice" role="note">
              {copy.notTranslated}
            </p>
          ) : null}
          {details.length ? (
            <ul className="help-kb-article-tags" aria-label={copy.articleDetails}>
              {details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className={`help-kb-article__layout${toc.length || relatedBrands.length ? ' has-aside' : ''}`}>
          {toc.length || relatedBrands.length ? (
            <aside className="help-kb-article__aside">
              {toc.length ? <HelpArticleToc items={toc} title={copy.tableOfContents} /> : null}
              {relatedBrands.length ? (
                <div className="help-kb-article-brands">
                  <h2>{copy.brandsAndDivisions}</h2>
                  <ul>
                    {relatedBrands.map((brand) => (
                      <li key={brand.id}>
                        <a href={brand.href}>{brand.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          ) : null}
          <div className="help-kb-article__body" lang={textLang}>
            <ReactMarkdown rehypePlugins={[rehypeSlug]}>{body}</ReactMarkdown>
          </div>
        </div>

        <HelpArticleActions slug={article.slug} canonicalUrl={url} locale={locale} copy={copy} />

        {related.length ? (
          <section className="help-kb-section help-kb-related" aria-labelledby="help-kb-related-title">
            <p className="help-kb-article-hero__label">{copy.articles}</p>
            <h2 id="help-kb-related-title">{copy.relatedArticles}</h2>
            <div className="help-kb-cards">
              {related.map((item) => (
                <HelpArticleCard key={item.slug} article={item} locale={locale} copy={copy} />
              ))}
            </div>
          </section>
        ) : null}

        <HelpSupportCta copy={copy} headingId="help-kb-article-support" />
      </article>
    </>
  )
}
