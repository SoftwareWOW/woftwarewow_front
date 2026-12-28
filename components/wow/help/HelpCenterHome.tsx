import { HelpCategoryIcon } from '@/components/wow/help/HelpCategoryIcon'
import { HelpArticleCard } from '@/components/wow/help/HelpArticleCard'
import { HelpSearchBox } from '@/components/wow/help/HelpSearchBox'
import { HelpSupportCta } from '@/components/wow/help/HelpSupportCta'
import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { fillCopy } from '@/lib/help-kb/locale'
import { helpKbSearchHref } from '@/lib/help-kb/urls'
import type { HelpKbArticle, HelpKbBrand, HelpKbCategory } from '@/lib/help-kb/types'

type HelpCenterHomeProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  featuredArticles: HelpKbArticle[]
  locale: Locale
  copy: HelpCenterCopy
}

export function HelpCenterHome({ brands, categories, featuredArticles, locale, copy }: HelpCenterHomeProps) {
  return (
    <main className="help-kb">
      <section className="help-kb-hero" aria-labelledby="help-kb-hero-title">
        <h1 id="help-kb-hero-title">{copy.heroTitle}</h1>
        <p>{copy.metaDescription}</p>
        <HelpSearchBox locale={locale} copy={copy} />
      </section>

      <section className="help-kb-section" aria-labelledby="help-kb-categories-title">
        <h2 id="help-kb-categories-title">{copy.browseByCategory}</h2>
        <div className="help-kb-categories">
          {categories.map((category) => (
            <a
              key={category.slug}
              className="help-kb-category"
              href={helpKbSearchHref({
                q: '',
                brands: [],
                categories: [category.urlSlug ?? category.slug],
                type: null,
                tag: null,
                sort: 'relevance',
              }, locale)}
            >
              <HelpCategoryIcon name={category.icon} className="help-kb-category__icon" />
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="help-kb-section" aria-labelledby="help-kb-divisions-title">
        <h2 id="help-kb-divisions-title">{copy.browseByDivision}</h2>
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
              }, locale)}
              aria-label={fillCopy(copy.divisionLinkLabel, { name: brand.name })}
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
        <h2 id="help-kb-featured-title">{copy.featuredArticles}</h2>
        {featuredArticles.length ? (
          <div className="help-kb-cards">
            {featuredArticles.map((article) => (
              <HelpArticleCard key={article.slug} article={article} locale={locale} copy={copy} />
            ))}
          </div>
        ) : (
          <p className="help-kb-empty">{copy.featuredEmpty}</p>
        )}
      </section>

      <HelpSupportCta copy={copy} />
    </main>
  )
}
