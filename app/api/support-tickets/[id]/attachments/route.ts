import { NextResponse } from 'next/server'

import {
  firstCustomerMessageId,
  uploadCustomerAttachment,
} from '@/lib/helpdesk-attachments'
import { httpError, requireSupportCustomer } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function POST(request: Request, context: Ctx) {
  try {
    const { id } = await context.params
    try {
      await requireSupportCustomer(request)
    } catch (error) {
      console.error('[helpdesk-attachments] customer session authentication failed', {
        ticketIdPresent: Boolean(id),
        cookiePresent: Boolean(request.headers.get('cookie')),
      })
      throw error
    }
    const form = await request.formData().catch(() => null)
    if (!form) {
      return NextResponse.json(
        { ok: false, error: 'Send the file as a multipart upload.' },
        { status: 400 },
      )
    }
    const file = form.get('file')
    const requestedMessageId = String(form.get('messageId') ?? '')
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'Choose a file to upload.' }, { status: 400 })
    }
    const messageId = requestedMessageId || (await firstCustomerMessageId(request, id))
    if (!messageId) {
      return NextResponse.json({ ok: false, error: 'Message not found.' }, { status: 404 })
    }
    const attachment = await uploadCustomerAttachment(request, id, messageId, file)
    return NextResponse.json({ ok: true, attachment }, { status: 201 })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}
