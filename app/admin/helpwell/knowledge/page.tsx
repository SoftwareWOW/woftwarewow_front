import { HelpAdminKb } from '@/components/wow/help/HelpAdminKb'
import { helpKbRequestFromHeaders, isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import {
  loadHelpKbArticleTypes,
  loadHelpKbBrands,
  loadHelpKbCategories,
  loadHelpKbTags,
} from '@/lib/help-kb/catalog'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import '@/app/help/help-content.css'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export default async function HelpKnowledgeAdminPage() {
  const headerList = await headers()
  if (!isHelpKbAdmin(helpKbRequestFromHeaders(headerList, 'http://localhost/admin/helpwell/knowledge'))) {
    redirect('/admin/helpwell')
  }

  const [brands, categories, tags, types, articles] = await Promise.all([
    loadHelpKbBrands(),
    loadHelpKbCategories({ includeInactive: true }),
    loadHelpKbTags({ includeInactive: true }),
    loadHelpKbArticleTypes({ includeInactive: true }),
    loadHelpKbArticles({ includeDrafts: true, includePrivate: true }),
  ])

  return (
    <html lang="en">
      <body className="help-shell">
        <div className="help-shell-content">
          <HelpAdminKb
            brands={brands}
            categories={categories}
            tags={tags}
            types={types}
            articles={articles}
          />
        </div>
      </body>
    </html>
  )
}
