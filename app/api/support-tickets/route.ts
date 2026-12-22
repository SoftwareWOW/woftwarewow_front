import { NextResponse } from 'next/server'

import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'
import { createCustomerTicket, httpError, listCustomerTickets } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const tickets = await listCustomerTickets(request)
    return NextResponse.json({
      ok: true,
      tickets,
      attachmentsEnabled: helpdeskAttachmentsEnabled(),
    })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string
      subject?: string
      message?: string
    }
    const ticket = await createCustomerTicket(request, {
      name: body.name,
      subject: body.subject ?? '',
      message: body.message ?? '',
    })
    return NextResponse.json({ ok: true, ticket })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}
