import { handleHelpKbUploadGet, handleHelpKbUploadPost } from '@/lib/help-kb/handle-upload'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const GET = handleHelpKbUploadGet
export const POST = handleHelpKbUploadPost
