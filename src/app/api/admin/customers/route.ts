import { NextResponse } from 'next/server'
import { paidSessions } from '@/lib/stripe-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// Customers are built from PAID Stripe checkouts (the site checks out through Stripe).
export async function GET() {
  try {
    const sessions = await paidSessions()
    const map = new Map<string, { email: string; name: string; phone: string; country: string; city: string; ordersCount: number; totalSpent: number; first: number; last: number; codes: string[] }>()
    for (const s of sessions) {
      const k = s.email || s.id
      const c = map.get(k) || { email: s.email, name: '', phone: '', country: '', city: '', ordersCount: 0, totalSpent: 0, first: s.created, last: s.created, codes: [] }
      c.ordersCount++; c.totalSpent += s.total
      c.name = c.name || s.name; c.phone = c.phone || s.phone; c.country = c.country || s.country; c.city = c.city || s.city
      c.first = Math.min(c.first, s.created); c.last = Math.max(c.last, s.created)
      for (const code of s.codes) if (!c.codes.includes(code)) c.codes.push(code)
      map.set(k, c)
    }
    const customers = Array.from(map.values()).sort((a, b) => b.last - a.last).map((c, i) => ({
      id: i, email: c.email, name: c.name || 'Guest', phone: c.phone, country: c.country, city: c.city,
      ordersCount: c.ordersCount, totalSpent: c.totalSpent, created: new Date(c.first * 1000).toISOString(),
      lastOrder: new Date(c.last * 1000).toISOString(), codes: c.codes, acceptsMarketing: false,
    }))
    return NextResponse.json({ customers })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}
