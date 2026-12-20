import { HelpArticlePage } from '@/components/wow/help/HelpArticlePage'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
} from '@/lib/help-kb/types'

type HelpArticleFallbackProps = {
  article: HelpKbArticle
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types?: HelpKbArticleType[]
  related?: HelpKbArticle[]
}

export function HelpArticleFallback({
  article,
  brands,
  categories,
  types = [],
  related = [],
}: HelpArticleFallbackProps) {
  return (
    <HelpArticlePage
      article={article}
      brands={brands}
      categories={categories}
      types={types}
      related={related}
    />
  )
}
