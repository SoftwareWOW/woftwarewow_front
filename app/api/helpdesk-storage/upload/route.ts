import { NextResponse } from 'next/server'

import { identify } from '@/lib/helpdesk-identify'
import { getHelpdesk } from '@/lib/helpdesk'
import { readValidatedUpload } from '@/lib/helpdesk-attachments'
import {
  conversationIdFromStorageKey,
  helpdeskAttachmentsEnabled,
  putPrivateHelpdeskFile,
  verifyHelpdeskUploadSignature,
} from '@/lib/helpdesk-private-storage'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  if (!helpdeskAttachmentsEnabled()) {
    return NextResponse.json({ error: 'Attachments are disabled.' }, { status: 403 })
  }

  const identity = await identify(request)
  if (!identity) {
    return NextResponse.json({ error: 'Sign in required.' }, { status: 401 })
  }

  const form = await request.formData()
  const key = String(form.get('key') ?? '')
  const contentType = String(form.get('contentType') ?? '')
  const maxBytes = String(form.get('maxBytes') ?? '')
  const exp = String(form.get('exp') ?? '')
  const sig = String(form.get('sig') ?? '')
  const file = form.get('file')

  if (!verifyHelpdeskUploadSignature({ key, contentType, maxBytes, exp, sig })) {
    return NextResponse.json({ error: 'Upload link expired.' }, { status: 403 })
  }

  const conversationId = conversationIdFromStorageKey(key)
  if (!conversationId || !(file instanceof File)) {
    return NextResponse.json({ error: 'Invalid upload.' }, { status: 400 })
  }

  const helpdesk = await getHelpdesk()
  if (identity.isAgent) {
    const conversation = await helpdesk.store.getConversation(conversationId)
    if (!conversation) return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  } else {
    const visible = await helpdesk.handler(
      new Request(`http://helpdesk.local/api/helpdesk/widget/conversations/${conversationId}/`, {
        headers: { cookie: request.headers.get('cookie') || '' },
      }),
    )
    if (!visible.ok) return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }

  try {
    const validated = await readValidatedUpload(file)
    if (validated.bytes.byteLength > Number(maxBytes)) {
      return NextResponse.json({ error: 'File too large.' }, { status: 413 })
    }
    await putPrivateHelpdeskFile({
      key,
      bytes: validated.bytes,
      filename: validated.filename,
      contentType: validated.contentType,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    const status = Number((error as { status?: number }).status) || 500
    const message = error instanceof Error ? error.message : 'Upload failed.'
    return NextResponse.json({ error: message }, { status })
  }
}
