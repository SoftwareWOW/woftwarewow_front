import ReactMarkdown from 'react-markdown'
import rehypeSlug from 'rehype-slug'

import { HelpArticleActions } from '@/components/wow/help/HelpArticleActions'
import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import { helpArticleJsonLd } from '@/lib/help-kb/article-html'
import {
  resolveArticleTypeLabel,
  resolveBrandLabel,
  resolveCategoryLabel,
} from '@/lib/help-kb/catalog'
import { extractHelpToc, shouldShowHelpToc } from '@/lib/help-kb/toc'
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
  const showToc = shouldShowHelpToc(body, toc)
  const typeLabel = resolveArticleTypeLabel(types, article.articleType)
  const relatedBrands = article.brands
    .map((id) => brands.find((brand) => brand.id === id))
    .filter((item): item is HelpKbBrand => Boolean(item))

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

        <header className="help-kb-article__header">
          <h1>{article.title}</h1>
          {article.description ? <p className="help-kb-article__lede">{article.description}</p> : null}
          <dl className="help-kb-article-props">
            {relatedBrands.length ? (
              <div>
                <dt>Brands and divisions</dt>
                <dd>
                  {relatedBrands.map((brand) => (
                    <a key={brand.id} href={brand.href}>
                      {brand.name}
                    </a>
                  ))}
                </dd>
              </div>
            ) : null}
            {article.categories.length ? (
              <div>
                <dt>Categories</dt>
                <dd>
                  {article.categories
                    .map((slug) => resolveCategoryLabel(categories, slug))
                    .filter(Boolean)
                    .join(', ')}
                </dd>
              </div>
            ) : null}
            {typeLabel ? (
              <div>
                <dt>Article type</dt>
                <dd>{typeLabel}</dd>
              </div>
            ) : null}
            {article.updatedAt ? (
              <div>
                <dt>Last updated</dt>
                <dd>
                  <time dateTime={article.updatedAt}>{article.updatedAt.slice(0, 10)}</time>
                </dd>
              </div>
            ) : null}
          </dl>
        </header>

        <div className={`help-kb-article__layout${showToc ? ' has-toc' : ''}`}>
          {showToc ? (
            <nav className="help-kb-toc" aria-labelledby="help-kb-toc-title">
              <h2 id="help-kb-toc-title">On this page</h2>
              <ol>
                {toc.map((item) => (
                  <li key={item.id} className={item.depth === 3 ? 'is-nested' : undefined}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <div className="help-kb-article__body">
            <ReactMarkdown rehypePlugins={[rehypeSlug]}>{body}</ReactMarkdown>
          </div>
        </div>

        <HelpArticleActions slug={article.slug} canonicalUrl={url} />

        {related.length ? (
          <section className="help-kb-section" aria-labelledby="help-kb-related-title">
            <h2 id="help-kb-related-title">Related articles</h2>
            <div className="help-kb-cards">
              {related.map((item) => (
                <HelpArticleCard
                  key={item.slug}
                  article={item}
                  brands={brands}
                  categories={categories}
                  types={types}
                />
              ))}
            </div>
          </section>
        ) : null}

        <HelpSupportCta headingId="help-kb-article-support" />
      </article>
    </>
  )
}
