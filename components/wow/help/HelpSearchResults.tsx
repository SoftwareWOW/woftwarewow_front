import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSearchBox } from '@/components/wow/help/HelpSearchBox'
import { HelpSearchFilters } from '@/components/wow/help/HelpSearchFilters'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { fillCopy } from '@/lib/help-kb/locale'
import { addressHelpKbQuery } from '@/lib/help-kb/query-address'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbQuery,
  HelpKbTag,
} from '@/lib/help-kb/types'

type HelpSearchResultsProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  tags: HelpKbTag[]
  query: HelpKbQuery
  results: HelpKbArticle[]
  related: HelpKbArticle[]
  divisionName?: string | null
  locale: Locale
  copy: HelpCenterCopy
}

function hiddenFields(query: HelpKbQuery): Array<{ name: string; value: string }> {
  return [
    ...query.brands.map((brand) => ({ name: 'division', value: brand })),
    ...query.categories.map((category) => ({ name: 'category', value: category })),
    ...(query.type ? [{ name: 'type', value: query.type }] : []),
    ...(query.tag ? [{ name: 'tag', value: query.tag }] : []),
    ...(query.sort !== 'relevance' ? [{ name: 'sort', value: query.sort }] : []),
  ]
}

export function HelpSearchResults({
  brands,
  categories,
  types,
  tags,
  query,
  results,
  related,
  divisionName,
  locale,
  copy,
}: HelpSearchResultsProps) {
  const heading = divisionName
    ? fillCopy(copy.divisionArticles, { name: divisionName })
    : query.q
      ? copy.searchResults
      : copy.browseArticles
  const typeDescription = types.find((type) => type.slug === query.type)?.description

  return (
    <main className="help-kb">
      <section className="help-kb-hero help-kb-hero--compact" aria-labelledby="help-kb-search-title">
        <h1 id="help-kb-search-title">{heading}</h1>
        <p>{typeDescription || copy.searchIntro}</p>
        <HelpSearchBox
          defaultValue={query.q}
          hiddenFields={hiddenFields(addressHelpKbQuery(query, { categories, types, tags }))}
          locale={locale}
          copy={copy}
        />
      </section>

      <HelpSearchFilters
        brands={brands}
        categories={categories}
        types={types}
        tags={tags}
        query={query}
        locale={locale}
        copy={copy}
      />

      <section className="help-kb-section" aria-labelledby="help-kb-results-title">
        <div className="help-kb-results__head">
          <h2 id="help-kb-results-title">
            {fillCopy(results.length === 1 ? copy.countOne : copy.countOther, { count: results.length })}
          </h2>
        </div>
        {results.length ? (
          <div className="help-kb-cards">
            {results.map((article) => (
              <HelpArticleCard key={article.slug} article={article} locale={locale} copy={copy} />
            ))}
          </div>
        ) : (
          <div className="help-kb-empty" role="status">
            <p>{copy.noResults}</p>
            <p>{copy.noResultsHint}</p>
            {related.length ? (
              <>
                <h3>{copy.relatedArticlesEmpty}</h3>
                <div className="help-kb-cards">
                  {related.map((article) => (
                    <HelpArticleCard key={article.slug} article={article} locale={locale} copy={copy} />
                  ))}
                </div>
              </>
            ) : null}
          </div>
        )}
      </section>

      <HelpSupportCta copy={copy} headingId="help-kb-search-support" />
    </main>
  )
}
