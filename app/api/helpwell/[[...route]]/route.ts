import { api } from '@/lib/helpwell'
import { withHelpIndexNow } from '@/lib/indexnow/help-center'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const GET = api
export const POST = withHelpIndexNow(api)
export const PATCH = withHelpIndexNow(api)
export const DELETE = withHelpIndexNow(api)
// The preflight of a widget on another site (corsOrigins).
export const OPTIONS = api
