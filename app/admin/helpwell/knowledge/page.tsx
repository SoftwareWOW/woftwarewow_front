import { AdminThemeHead } from '@/components/wow/admin/AdminControls'
import { HelpAdminKb } from '@/components/wow/help/HelpAdminKb'
import { helpKbRequestFromHeaders, isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import { listHelpKbArticleTranslations } from '@/lib/help-kb/article-translations'
import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import {
  loadHelpKbArticleTypes,
  loadHelpKbBrands,
  loadHelpKbCategories,
  loadHelpKbTags,
} from '@/lib/help-kb/catalog'
import { outfit } from '@/utils/fonts'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import './knowledge-admin.css'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export const metadata = { title: 'Help Center articles' }

export default async function HelpKnowledgeAdminPage() {
  const headerList = await headers()
  if (!isHelpKbAdmin(helpKbRequestFromHeaders(headerList, 'http://localhost/admin/helpwell/knowledge'))) {
    redirect('/admin/helpwell')
  }

  const [brands, categories, tags, types, articles, translations] = await Promise.all([
    loadHelpKbBrands(),
    loadHelpKbCategories({ includeInactive: true }),
    loadHelpKbTags({ includeInactive: true }),
    loadHelpKbArticleTypes({ includeInactive: true }),
    loadHelpKbArticles({ includeDrafts: true, includePrivate: true }),
    listHelpKbArticleTranslations(),
  ])

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <AdminThemeHead />
      </head>
      <body className={`${outfit.variable} kb-admin-page`}>
        <HelpAdminKb
          brands={brands}
          categories={categories}
          tags={tags}
          types={types}
          articles={articles}
          translations={translations.map(({ articleSlug, locale, title, status }) => ({
            articleSlug,
            locale,
            title,
            status,
          }))}
        />
      </body>
    </html>
  )
}
