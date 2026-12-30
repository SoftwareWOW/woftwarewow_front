import { withArticleLanguages } from '@/lib/help-kb/editor-languages'
import { handleHelpwellDashboardImageUpload } from '@/lib/help-kb/handle-upload'
import { dashboard } from '@/lib/helpwell'
import { withHelpIndexNow } from '@/lib/indexnow/help-center'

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
  return withArticleLanguages(request, dashboard)
}

export const GET = handle
export const POST = withHelpIndexNow(handle)
