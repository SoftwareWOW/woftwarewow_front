import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSearchBox } from '@/components/wow/help/HelpSearchBox'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import { helpCenterHref } from '@/lib/help-support-urls'
import { helpKbSearchHref } from '@/lib/help-kb/urls'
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

      <form className="help-kb-filters" action={helpKbSearchHref()} method="get">
        {query.q ? <input type="hidden" name="q" value={query.q} /> : null}
        <fieldset>
          <legend>All Divisions</legend>
          <div className="help-kb-filters__options">
            {brands.map((brand) => (
              <label key={brand.id}>
                <input
                  type="checkbox"
                  name="division"
                  value={brand.id}
                  defaultChecked={query.brands.includes(brand.id)}
                />
                <span>{brand.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>All Categories</legend>
          <div className="help-kb-filters__options">
            {categories.map((category) => (
              <label key={category.slug}>
                <input
                  type="checkbox"
                  name="category"
                  value={category.slug}
                  defaultChecked={query.categories.includes(category.slug)}
                />
                <span>{category.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="help-kb-filters__row">
          <label>
            Article Type
            <select name="type" defaultValue={query.type ?? ''}>
              <option value="">All article types</option>
              {types.map((type) => (
                <option key={type.slug} value={type.slug}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort by Relevance
            <select name="sort" defaultValue={query.sort}>
              <option value="relevance">Sort by Relevance</option>
              <option value="updated">Recently updated</option>
            </select>
          </label>
          <button type="submit">Apply filters</button>
          <a className="help-kb-clear" href={helpCenterHref()}>
            Clear Filters
          </a>
        </div>
      </form>

      {query.brands.length ? (
        <section className="help-kb-section" aria-labelledby="help-kb-division-categories">
          <h2 id="help-kb-division-categories">Categories for this selection</h2>
          <div className="help-kb-chip-row">
            {categories
              .filter((category) =>
                results.some((article) => article.categories.includes(category.slug)),
              )
              .map((category) => (
                <a
                  key={category.slug}
                  className="help-kb-chip"
                  href={helpKbSearchHref({
                    ...query,
                    categories: query.categories.includes(category.slug)
                      ? query.categories
                      : [...query.categories, category.slug],
                  })}
                >
                  {category.name}
                </a>
              ))}
          </div>
        </section>
      ) : null}

      <section className="help-kb-section" aria-labelledby="help-kb-results-title">
        <div className="help-kb-results__head">
          <h2 id="help-kb-results-title">
            {results.length} {results.length === 1 ? 'article' : 'articles'}
          </h2>
        </div>
        {results.length ? (
          <div className="help-kb-cards">
            {results.map((article) => (
              <HelpArticleCard
                key={article.slug}
                article={article}
                brands={brands}
                categories={categories}
                types={types}
              />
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
                    <HelpArticleCard
                      key={article.slug}
                      article={article}
                      brands={brands}
                      categories={categories}
                      types={types}
                    />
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
