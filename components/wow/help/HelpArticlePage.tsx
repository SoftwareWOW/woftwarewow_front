import ReactMarkdown from 'react-markdown'
import rehypeSlug from 'rehype-slug'

import { HelpArticleActions } from '@/components/wow/help/HelpArticleActions'
import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpArticleToc } from '@/components/wow/help/HelpArticleToc'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import { helpArticleJsonLd } from '@/lib/help-kb/article-html'
import { resolveArticleTypeLabel, resolveCategoryLabel } from '@/lib/help-kb/catalog'
import { extractHelpToc } from '@/lib/help-kb/toc'
import { helpCenterHref } from '@/lib/help-support-urls'
import { helpKbCanonicalUrl } from '@/lib/help-kb/urls'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
} from '@/lib/help-kb/types'

type HelpArticlePageProps = {
  article: HelpKbArticle
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  related: HelpKbArticle[]
}

function bodyWithoutRepeatedTitle(body: string, title: string): string {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return body.replace(new RegExp(`^\\s*#\\s+${escaped}\\s*\\n+`, 'i'), '')
}

function formatDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
}

export function HelpArticlePage({
  article,
  brands,
  categories,
  types,
  related,
}: HelpArticlePageProps) {
  const url = helpKbCanonicalUrl(`/${article.slug}`)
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
    ...new Set([article.updatedAt ? `Updated ${formatDate(article.updatedAt)}` : null, typeLabel, ...categoryLabels]),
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
          }),
        }}
      />
      <article className="help-kb-article">
        <nav className="help-kb-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <a href={helpCenterHref()}>Help Center</a>
            </li>
            {article.category ? (
              <li>
                <a href={`${helpCenterHref('/search')}?category=${encodeURIComponent(article.category)}`}>
                  {resolveCategoryLabel(categories, article.category)}
                </a>
              </li>
            ) : null}
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>

        <header className="help-kb-article-hero">
          <p className="help-kb-article-hero__label">Help Article</p>
          <h1>{article.title}</h1>
          {article.description ? <p className="help-kb-article-hero__lede">{article.description}</p> : null}
          {details.length ? (
            <ul className="help-kb-article-tags" aria-label="Article details">
              {details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className={`help-kb-article__layout${toc.length || relatedBrands.length ? ' has-aside' : ''}`}>
          {toc.length || relatedBrands.length ? (
            <aside className="help-kb-article__aside">
              {toc.length ? <HelpArticleToc items={toc} /> : null}
              {relatedBrands.length ? (
                <div className="help-kb-article-brands">
                  <h2>Brands and divisions</h2>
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
          <div className="help-kb-article__body">
            <ReactMarkdown rehypePlugins={[rehypeSlug]}>{body}</ReactMarkdown>
          </div>
        </div>

        <HelpArticleActions slug={article.slug} canonicalUrl={url} />

        {related.length ? (
          <section className="help-kb-section help-kb-related" aria-labelledby="help-kb-related-title">
            <p className="help-kb-article-hero__label">Articles</p>
            <h2 id="help-kb-related-title">Related Articles</h2>
            <div className="help-kb-cards">
              {related.map((item) => (
                <HelpArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        ) : null}

        <HelpSupportCta headingId="help-kb-article-support" />
      </article>
    </>
  )
}
