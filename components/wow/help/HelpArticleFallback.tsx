import { HelpArticlePage } from '@/components/wow/help/HelpArticlePage'
import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import type {
  HelpKbArticle,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbTag,
} from '@/lib/help-kb/types'

type HelpArticleFallbackProps = {
  article: HelpKbArticle
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types?: HelpKbArticleType[]
  tags?: HelpKbTag[]
  related?: HelpKbArticle[]
  locale: Locale
  copy: HelpCenterCopy
}

export function HelpArticleFallback({
  article,
  brands,
  categories,
  types = [],
  tags = [],
  related = [],
  locale,
  copy,
}: HelpArticleFallbackProps) {
  return (
    <HelpArticlePage
      article={article}
      brands={brands}
      categories={categories}
      types={types}
      tags={tags}
      related={related}
      locale={locale}
      copy={copy}
    />
  )
}
