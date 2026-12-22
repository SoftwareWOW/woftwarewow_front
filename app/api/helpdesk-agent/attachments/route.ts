import { NextResponse } from 'next/server'

import { identify } from '@/lib/helpdesk-identify'
import { getHelpdesk } from '@/lib/helpdesk'
import { uploadAgentAttachment } from '@/lib/helpdesk-attachments'
import { httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const identity = await identify(request)
    if (!identity?.isAgent) {
      return NextResponse.json({ ok: false, error: 'Agent access required.' }, { status: 401 })
    }

    const form = await request.formData()
    const conversationId = String(form.get('conversationId') ?? '')
    const body = String(form.get('body') ?? '').trim()
    const files = form.getAll('file').filter((item): item is File => item instanceof File)
    if (!conversationId) {
      return NextResponse.json({ ok: false, error: 'Open a ticket first.' }, { status: 400 })
    }
    if (files.length === 0) {
      return NextResponse.json({ ok: false, error: 'Choose a file to upload.' }, { status: 400 })
    }

    const helpdesk = await getHelpdesk()
    const messageResponse = await helpdesk.handler(
      new Request(
        `http://helpdesk.local/api/helpdesk/agent/conversations/${encodeURIComponent(conversationId)}/messages/`,
        {
          method: 'POST',
          headers: {
            cookie: request.headers.get('cookie') || '',
            authorization: request.headers.get('authorization') || '',
            'content-type': 'application/json',
          },
          body: JSON.stringify({ body: body || 'Attached files.' }),
        },
      ),
    )
    const messagePayload = (await messageResponse.json().catch(() => null)) as { id?: string; error?: string } | null
    if (!messageResponse.ok || !messagePayload?.id) {
      return NextResponse.json(
        { ok: false, error: messagePayload?.error || 'Could not send the attachment reply.' },
        { status: messageResponse.status || 500 },
      )
    }

    const attachments = []
    for (const file of files.slice(0, 8)) {
      attachments.push(await uploadAgentAttachment(request, conversationId, messagePayload.id, file))
    }

    return NextResponse.json({ ok: true, messageId: messagePayload.id, attachments }, { status: 201 })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}
