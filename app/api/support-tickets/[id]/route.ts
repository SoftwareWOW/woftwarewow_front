import { NextResponse } from 'next/server'

import { getCustomerTicket, httpError } from '@/lib/support-tickets'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function GET(request: Request, context: Ctx) {
  try {
    const { id } = await context.params
    const ticket = await getCustomerTicket(request, id)
    return NextResponse.json({ ok: true, ticket })
  } catch (error) {
    const { status, message } = httpError(error)
    return NextResponse.json({ ok: false, error: message }, { status })
  }
}
