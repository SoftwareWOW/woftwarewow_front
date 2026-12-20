import { HelpCategoryIcon } from '@/components/wow/help/HelpCategoryIcon'
import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSearchBox } from '@/components/wow/help/HelpSearchBox'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import { helpKbSearchHref } from '@/lib/help-kb/urls'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
} from '@/lib/help-kb/types'

type HelpCenterHomeProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  featuredArticles: HelpKbArticle[]
}

export function HelpCenterHome({
  brands,
  categories,
  types,
  featuredArticles,
}: HelpCenterHomeProps) {
  return (
    <main className="help-kb">
      <section className="help-kb-hero" aria-labelledby="help-kb-hero-title">
        <h1 id="help-kb-hero-title">How can we help you?</h1>
        <p>
          Explore our knowledge base, discover our brands and divisions, find answers to frequently
          asked questions, and access helpful guides and resources.
        </p>
        <HelpSearchBox />
      </section>

      <section className="help-kb-section" aria-labelledby="help-kb-categories-title">
        <h2 id="help-kb-categories-title">Browse by Category</h2>
        <div className="help-kb-categories">
          {categories.map((category) => (
            <a
              key={category.slug}
              className="help-kb-category"
              href={helpKbSearchHref({
                q: '',
                brands: [],
                categories: [category.slug],
                type: null,
                tag: null,
                sort: 'relevance',
              })}
            >
              <HelpCategoryIcon name={category.icon} className="help-kb-category__icon" />
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="help-kb-section" aria-labelledby="help-kb-divisions-title">
        <h2 id="help-kb-divisions-title">Browse by Division</h2>
        <div className="help-kb-divisions">
          {brands.map((brand) => (
            <a
              key={brand.id}
              className="help-kb-division"
              href={helpKbSearchHref({
                q: '',
                brands: [brand.id],
                categories: [],
                type: null,
                tag: null,
                sort: 'relevance',
              })}
              aria-label={`${brand.name} help articles`}
            >
              <img
                className="help-kb-division__logo help-kb-division__logo--light"
                src={brand.logoLight}
                alt=""
              />
              <img
                className="help-kb-division__logo help-kb-division__logo--dark"
                src={brand.logoDark}
                alt=""
              />
            </a>
          ))}
        </div>
      </section>

      <section className="help-kb-section" aria-labelledby="help-kb-featured-title">
        <h2 id="help-kb-featured-title">Featured Articles</h2>
        {featuredArticles.length ? (
          <div className="help-kb-cards">
            {featuredArticles.map((article) => (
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
          <p className="help-kb-empty">Featured articles will appear here once they are published.</p>
        )}
      </section>

      <HelpSupportCta />
    </main>
  )
}
