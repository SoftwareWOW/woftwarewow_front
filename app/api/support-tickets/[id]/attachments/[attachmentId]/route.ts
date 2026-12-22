import { downloadCustomerAttachment } from '@/lib/helpdesk-attachments'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string; attachmentId: string }> }

export async function GET(request: Request, context: Ctx) {
  try {
    const { id, attachmentId } = await context.params
    const { attachment, stored } = await downloadCustomerAttachment(request, id, attachmentId)
    const inline = stored.contentType.startsWith('image/')
    return new Response(new Uint8Array(stored.bytes), {
      status: 200,
      headers: {
        'content-type': stored.contentType,
        'content-length': String(stored.bytes.byteLength),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-disposition': `${inline ? 'inline' : 'attachment'}; filename="${attachment.filename.replace(/"/g, '')}"`,
      },
    })
  } catch (error) {
    const { status, message } = httpError(error)
    return Response.json({ ok: false, error: message }, { status })
  }
}
