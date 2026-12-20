import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSearchBox } from '@/components/wow/help/HelpSearchBox'
import { HelpSearchFilters } from '@/components/wow/help/HelpSearchFilters'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbQuery,
} from '@/lib/help-kb/types'

type HelpSearchResultsProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  query: HelpKbQuery
  results: HelpKbArticle[]
  related: HelpKbArticle[]
  divisionName?: string | null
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
  query,
  results,
  related,
  divisionName,
}: HelpSearchResultsProps) {
  const heading = divisionName
    ? `${divisionName} articles`
    : query.q
      ? 'Search results'
      : 'Browse articles'

  return (
    <main className="help-kb">
      <section className="help-kb-hero help-kb-hero--compact" aria-labelledby="help-kb-search-title">
        <h1 id="help-kb-search-title">{heading}</h1>
        <p>Search published Help Center articles by keyword, division, category, or article type.</p>
        <HelpSearchBox defaultValue={query.q} hiddenFields={hiddenFields(query)} />
      </section>

      <HelpSearchFilters brands={brands} categories={categories} types={types} query={query} />

      <section className="help-kb-section" aria-labelledby="help-kb-results-title">
        <div className="help-kb-results__head">
          <h2 id="help-kb-results-title">
            {results.length} {results.length === 1 ? 'article' : 'articles'}
          </h2>
        </div>
        {results.length ? (
          <div className="help-kb-cards">
            {results.map((article) => (
              <HelpArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="help-kb-empty" role="status">
            <p>No articles match your search.</p>
            <p>Try another keyword, clear a filter, or contact customer support.</p>
            {related.length ? (
              <>
                <h3>Related articles</h3>
                <div className="help-kb-cards">
                  {related.map((article) => (
                    <HelpArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </>
            ) : null}
          </div>
        )}
      </section>

      <HelpSupportCta headingId="help-kb-search-support" />
    </main>
  )
}
