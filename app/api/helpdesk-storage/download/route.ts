import { downloadByStorageKey } from '@/lib/helpdesk-attachments'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const key = url.searchParams.get('key') || ''
    const { attachment, stored } = await downloadByStorageKey(request, key)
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
