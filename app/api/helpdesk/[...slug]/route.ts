import { getHelpdesk } from '@/lib/helpdesk'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const handle = async (request: Request) => {
  const helpdesk = await getHelpdesk()
  return helpdesk.handler(request)
}

export {
  handle as GET,
  handle as POST,
  handle as PATCH,
  handle as PUT,
  handle as DELETE,
  handle as OPTIONS,
}
