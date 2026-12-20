import {
  resolveArticleTypeLabel,
  resolveBrandLabel,
  resolveCategoryLabel,
} from '@/lib/help-kb/catalog'
import { helpKbArticleHref } from '@/lib/help-kb/urls'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
} from '@/lib/help-kb/types'

export function HelpArticleCard({
  article,
  brands,
  categories,
  types,
}: {
  article: HelpKbArticle
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
}) {
  const divisionLabels = article.brands.map((id) => resolveBrandLabel(brands, id))
  const categoryLabels = article.categories
    .map((slug) => resolveCategoryLabel(categories, slug))
    .filter((item): item is string => Boolean(item))
  const typeLabel = resolveArticleTypeLabel(types, article.articleType)

  return (
    <a className="help-kb-card" href={helpKbArticleHref(article.slug)}>
      <span className="help-kb-card__title">{article.title}</span>
      {article.description ? <span className="help-kb-card__desc">{article.description}</span> : null}
      <dl className="help-kb-card__meta">
        {divisionLabels.length ? (
          <div>
            <dt>Divisions</dt>
            <dd>{divisionLabels.join(', ')}</dd>
          </div>
        ) : null}
        {categoryLabels.length ? (
          <div>
            <dt>Categories</dt>
            <dd>{categoryLabels.join(', ')}</dd>
          </div>
        ) : null}
        {typeLabel ? (
          <div>
            <dt>Type</dt>
            <dd>{typeLabel}</dd>
          </div>
        ) : null}
      </dl>
    </a>
  )
}
