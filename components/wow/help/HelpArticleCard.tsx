import { helpKbArticleHref } from '@/lib/help-kb/urls'
import type { HelpKbArticle } from '@/lib/help-kb/types'

export function HelpArticleCard({ article }: { article: HelpKbArticle }) {
  return (
    <a className="help-kb-card" href={helpKbArticleHref(article.slug)}>
      <span className="help-kb-card__title">{article.title}</span>
      {article.description ? <span className="help-kb-card__desc">{article.description}</span> : null}
    </a>
  )
}
