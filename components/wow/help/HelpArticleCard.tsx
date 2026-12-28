import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { helpKbArticleHref } from '@/lib/help-kb/urls'
import type { HelpKbArticle } from '@/lib/help-kb/types'

export function HelpArticleCard({
  article,
  locale,
  copy,
}: {
  article: HelpKbArticle
  locale: Locale
  copy: HelpCenterCopy
}) {
  const standsIn = article.contentLocale !== locale
  return (
    <a className="help-kb-card" href={helpKbArticleHref(article.urlSlug, locale)}>
      <span className="help-kb-card__title" lang={standsIn ? article.contentLocale : undefined}>
        {article.title}
      </span>
      {standsIn ? <span className="help-kb-card__desc">{copy.notTranslatedShort}</span> : null}
      {article.description ? <span className="help-kb-card__desc" lang={standsIn ? article.contentLocale : undefined}>{article.description}</span> : null}
    </a>
  )
}
