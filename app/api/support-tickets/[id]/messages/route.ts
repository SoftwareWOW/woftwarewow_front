import { NextResponse } from 'next/server'

import { httpError, replyToCustomerTicket } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function POST(request: Request, context: Ctx) {
  try {
    const { id } = await context.params
    const body = (await request.json()) as { body?: string; message?: string }
    const text = body.body ?? body.message ?? ''
    const message = await replyToCustomerTicket(request, id, text)
    return NextResponse.json({ ok: true, message })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}
