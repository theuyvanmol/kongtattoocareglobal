import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'
import { paidOrders, abandonedOrders } from '@/lib/orders-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 30
const KEY = 'kong:fulfil'

export async function GET() {
  try {
    const [orders, abandoned, raw] = await Promise.all([paidOrders(), abandonedOrders().catch(() => []), kvCmd(['HGETALL', KEY]) as Promise<string[] | null>])
    const fulfil: Record<string, unknown> = {}
    if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) { try { fulfil[raw[i]] = JSON.parse(raw[i + 1]) } catch { /* skip */ } }
    // Don't list someone as abandoned if they've since paid
    const paidEmails = new Set(orders.map(o => o.email))
    return NextResponse.json({ orders, abandoned: abandoned.filter(a => !paidEmails.has(a.email)), fulfil })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b.id !== 'string' || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(b.id)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const val = {
    shipped: !!b.shipped, carrier: String(b.carrier || '').slice(0, 40), tracking: String(b.tracking || '').slice(0, 80),
    note: String(b.note || '').slice(0, 500), shippedAt: b.shipped ? (b.shippedAt || new Date().toISOString()) : '',
  }
  await kvCmd(['HSET', KEY, b.id, JSON.stringify(val)])
  return NextResponse.json({ ok: true, fulfil: val })
}
