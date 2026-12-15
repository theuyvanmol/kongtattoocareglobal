import { NextResponse } from 'next/server'
import { paidOrders } from '@/lib/orders-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 30

export async function GET() {
  try {
    const orders = await paidOrders(4)
    const now = Date.now() / 1000, day = 86400
    const days: { date: string; revenue: number; orders: number }[] = []
    for (let i = 29; i >= 0; i--) {
      const d = new Date((now - i * day) * 1000)
      days.push({ date: d.toISOString().slice(0, 10), revenue: 0, orders: 0 })
    }
    const idx = new Map(days.map((d, i) => [d.date, i]))
    const prod = new Map<string, { qty: number; revenue: number }>()
    let today = 0, todayRev = 0, repeat = 0
    const seen = new Map<string, number>()
    const midnight = new Date(); midnight.setUTCHours(0, 0, 0, 0)
    for (const o of orders) {
      const k = idx.get(new Date(o.created * 1000).toISOString().slice(0, 10))
      if (k !== undefined) { days[k].revenue += o.total; days[k].orders++ }
      if (o.created >= midnight.getTime() / 1000) { today++; todayRev += o.total }
      if (o.email) seen.set(o.email, (seen.get(o.email) || 0) + 1)
      for (const l of o.lines) {
        const n = l.name.replace(/\s+[—-]\s+Default Title$/, '')
        const p = prod.get(n) || { qty: 0, revenue: 0 }; p.qty += l.qty; p.revenue += l.total; prod.set(n, p)
      }
    }
    Array.from(seen.values()).forEach(c => { if (c > 1) repeat++ })
    const best = Array.from(prod.entries()).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.qty - a.qty).slice(0, 8)
    const rev30 = days.reduce((s, d) => s + d.revenue, 0), ord30 = days.reduce((s, d) => s + d.orders, 0)
    return NextResponse.json({ days, best, today, todayRev, rev30, ord30, aov: ord30 ? rev30 / ord30 : 0, customers: seen.size, repeatCustomers: repeat })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}
