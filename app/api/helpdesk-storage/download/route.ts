import { attachmentFileResponse, downloadByStorageKey } from '@/lib/helpdesk-attachments'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const key = url.searchParams.get('key') || ''
    const { attachment, stored } = await downloadByStorageKey(request, key)
    return attachmentFileResponse(attachment, stored)
  } catch (error) {
    const { status, message } = httpError(error)
    return Response.json({ ok: false, error: message }, { status })
  }
}
