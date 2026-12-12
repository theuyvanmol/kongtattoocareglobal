import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'
import { paidSessions } from '@/lib/stripe-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const KEY = 'kong:partners'

export interface Partner {
  id: string; type: 'artist' | 'studio'; name: string; handle?: string; code?: string
  email?: string; phone?: string; city?: string; notes?: string
  stock: { product: string; qty: number }[]
}

async function load(): Promise<Partner[]> {
  const raw = await kvCmd(['GET', KEY])
  try { return raw ? JSON.parse(String(raw)) : [] } catch { return [] }
}

export async function GET() {
  const partners = await load()
  let usage: Record<string, { uses: number; sales: number; discount: number }> = {}
  let usageError = ''
  try {
    for (const s of await paidSessions()) {
      for (const c of s.codes) {
        const u = usage[c] || (usage[c] = { uses: 0, sales: 0, discount: 0 })
        u.uses++; u.sales += s.total; u.discount += s.discount
      }
    }
  } catch (e) { usageError = e instanceof Error ? e.message : String(e); usage = {} }
  return NextResponse.json({ partners, usage, usageError })
}

export async function PUT(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || !Array.isArray(body.partners)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const clean: Partner[] = body.partners.slice(0, 500).map((p: Partner) => ({
    id: String(p.id), type: p.type === 'studio' ? 'studio' : 'artist',
    name: String(p.name || '').slice(0, 120), handle: String(p.handle || '').slice(0, 80),
    code: String(p.code || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40),
    email: String(p.email || '').slice(0, 120), phone: String(p.phone || '').slice(0, 40),
    city: String(p.city || '').slice(0, 80), notes: String(p.notes || '').slice(0, 1000),
    stock: (Array.isArray(p.stock) ? p.stock : []).slice(0, 60).map(s => ({ product: String(s.product || '').slice(0, 80), qty: Math.max(0, Math.floor(Number(s.qty) || 0)) })),
  }))
  await kvCmd(['SET', KEY, JSON.stringify(clean)])
  return NextResponse.json({ ok: true })
}
