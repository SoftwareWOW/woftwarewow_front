import { attachmentFileResponse, downloadCustomerAttachment } from '@/lib/helpdesk-attachments'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string; attachmentId: string }> }

export async function GET(request: Request, context: Ctx) {
  try {
    const { id, attachmentId } = await context.params
    const { attachment, stored } = await downloadCustomerAttachment(request, id, attachmentId)
    return attachmentFileResponse(attachment, stored)
  } catch (error) {
    const { status, message } = httpError(error)
    return Response.json({ ok: false, error: message }, { status })
  }
}
