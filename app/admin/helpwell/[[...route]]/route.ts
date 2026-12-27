import { withArticleEditorFields } from '@/lib/help-kb/editor-fields'
import { handleHelpwellDashboardImageUpload } from '@/lib/help-kb/handle-upload'
import { dashboard } from '@/lib/helpwell'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function isDashboardImageUpload(request: Request): boolean {
  if (request.method.toUpperCase() !== 'POST') return false
  const pathname = new URL(request.url).pathname.replace(/\/+$/, '')
  return pathname.endsWith('/admin/helpwell/knowledge/_upload')
}

async function handle(request: Request) {
  if (isDashboardImageUpload(request)) {
    return handleHelpwellDashboardImageUpload(request)
  }
  return withArticleEditorFields(request, dashboard)
}

export const GET = handle
export const POST = handle
