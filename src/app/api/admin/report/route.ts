import { NextResponse } from 'next/server'
import { getGaOverview } from '@/lib/ga'
import { paidOrders } from '@/lib/orders-admin'
import { paidSessions } from '@/lib/stripe-admin'
import { kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 60

// Protected by middleware (/api/admin/*). Builds the data behind the admin PDF report.
interface Partner { name: string; type: string; code?: string }
const gbp = (n: number) => `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const pct = (a: number, b: number) => (b > 0 ? Math.round(((a - b) / b) * 100) : null)

export async function GET(req: Request) {
  const d = Number(new URL(req.url).searchParams.get('days') || 28)
  const days = [7, 28, 90].includes(d) ? d : 28
  const now = Date.now() / 1000
  const from = now - days * 86400, prevFrom = now - days * 2 * 86400
  const notes: string[] = []

  const [gaR, sessR, ordR, partnersR] = await Promise.allSettled([
    getGaOverview(days),
    paidSessions(),
    paidOrders(4),
    kvCmd(['GET', 'kong:partners']),
  ])
  const ga = gaR.status === 'fulfilled' ? gaR.value : null
  if (!ga) notes.push('Website traffic is unavailable right now (Google Analytics did not answer).')
  const sessions = sessR.status === 'fulfilled' ? sessR.value : []
  if (sessR.status !== 'fulfilled') notes.push('Stripe sales are unavailable right now.')
  const orders = ordR.status === 'fulfilled' ? ordR.value : []
  let partners: Partner[] = []
  if (partnersR.status === 'fulfilled' && partnersR.value) { try { partners = JSON.parse(String(partnersR.value)) } catch { /* ignore */ } }

  // Monthly traffic from up to 90 days of daily data
  let monthly: { month: string; users: number; sessions: number }[] = []
  try {
    const g90 = await getGaOverview(90)
    const m = new Map<string, { users: number; sessions: number }>()
    for (const r of g90.daily) {
      const k = `${r.date.slice(0, 4)}-${r.date.slice(4, 6)}`
      const v = m.get(k) || { users: 0, sessions: 0 }
      v.users += r.users; v.sessions += r.sessions; m.set(k, v)
    }
    monthly = Array.from(m.entries()).sort().map(([month, v]) => ({ month, ...v }))
  } catch { /* optional */ }

  // Sales for this period and the one before
  const cur = sessions.filter(s => s.created >= from)
  const prev = sessions.filter(s => s.created >= prevFrom && s.created < from)
  const sum = (a: { total: number }[]) => a.reduce((t, s) => t + s.total, 0)
  const revenue = sum(cur), prevRevenue = sum(prev)
  const discounts = cur.reduce((t, s) => t + s.discount, 0)
  const byDay = new Map<string, number>()
  for (const s of cur) { const k = new Date(s.created * 1000).toISOString().slice(0, 10); byDay.set(k, (byDay.get(k) || 0) + s.total) }
  const salesDaily: { date: string; revenue: number; orders: number }[] = []
  for (let i = days - 1; i >= 0; i--) { const k = new Date((now - i * 86400) * 1000).toISOString().slice(0, 10); salesDaily.push({ date: k, revenue: byDay.get(k) || 0, orders: cur.filter(s => new Date(s.created * 1000).toISOString().slice(0, 10) === k).length }) }
  const bestDay = Array.from(byDay.entries()).sort((a, b) => b[1] - a[1])[0] || null
  const products = new Map<string, { qty: number; revenue: number }>()
  for (const o of orders.filter(o => o.created >= from)) {
    for (const l of o.lines) {
      const n = l.name.replace(/\s+[—-]\s+Default Title$/, '')
      const p = products.get(n) || { qty: 0, revenue: 0 }; p.qty += l.qty; p.revenue += l.total; products.set(n, p)
    }
  }
  const topProducts = Array.from(products.entries()).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.qty - a.qty).slice(0, 8)
  const buyers = new Map<string, number>()
  for (const s of cur) if (s.email) buyers.set(s.email, (buyers.get(s.email) || 0) + 1)
  const repeat = Array.from(buyers.values()).filter(c => c > 1).length
  const countries = new Map<string, number>()
  for (const s of cur) if (s.country) countries.set(s.country, (countries.get(s.country) || 0) + 1)

  // Creator codes
  const owner = new Map(partners.filter(p => p.code).map(p => [String(p.code).toUpperCase(), p]))
  const codes = new Map<string, { uses: number; sales: number; discount: number }>()
  for (const s of cur) for (const c of s.codes) {
    const u = codes.get(c) || { uses: 0, sales: 0, discount: 0 }
    u.uses++; u.sales += s.total; u.discount += s.discount; codes.set(c, u)
  }
  const creatorCodes = Array.from(codes.entries()).map(([code, u]) => ({ code, owner: owner.get(code)?.name || '', kind: owner.get(code)?.type || '', ...u })).sort((a, b) => b.uses - a.uses)
  const unused = partners.filter(p => p.code && !codes.has(String(p.code).toUpperCase())).map(p => `${p.name} (${p.code})`)

  // What worked well + recommendations (rule-based, from the numbers above)
  const worked: string[] = []
  const recs: string[] = []
  const ch = ga?.sources || []
  const totalSessions = ga?.totals.sessions || 0
  const conv = totalSessions > 0 ? (cur.length / totalSessions) * 100 : 0
  const revChange = pct(revenue, prevRevenue)
  if (cur.length > 0) worked.push(`${cur.length} paid order${cur.length === 1 ? '' : 's'} worth ${gbp(revenue)} in the last ${days} days.`)
  if (revChange !== null && revChange > 0) worked.push(`Sales are up ${revChange}% on the previous ${days} days (${gbp(prevRevenue)} before).`)
  if (bestDay) worked.push(`Best sales day: ${bestDay[0]} with ${gbp(bestDay[1])}.`)
  if (topProducts[0]) worked.push(`Best seller: ${topProducts[0].name} (${topProducts[0].qty} sold).`)
  if (ch[0] && totalSessions) worked.push(`${ch[0].channel} is the biggest traffic source (${Math.round((ch[0].sessions / totalSessions) * 100)}% of visits).`)
  if (ga && ga.totals.engagement >= 0.6) worked.push(`Visitors stay engaged: ${Math.round(ga.totals.engagement * 100)}% of sessions are engaged.`)
  if (creatorCodes[0]) worked.push(`Top creator code: ${creatorCodes[0].code}${creatorCodes[0].owner ? ` (${creatorCodes[0].owner})` : ''}, used ${creatorCodes[0].uses} time${creatorCodes[0].uses === 1 ? '' : 's'}.`)
  if (repeat > 0) worked.push(`${repeat} customer${repeat === 1 ? '' : 's'} bought more than once.`)
  if (!worked.length) worked.push('Not enough data in this period yet to call out a clear win.')

  if (ga && totalSessions > 50 && conv < 2) recs.push(`Only ${conv.toFixed(1)}% of visits end in a purchase. Make sure product pages show price, delivery and returns clearly, and test a first-order offer for newsletter sign-ups.`)
  if (revChange !== null && revChange < 0) recs.push(`Sales fell ${Math.abs(revChange)}% against the previous ${days} days. Check whether traffic dropped too, and re-send your best product to the newsletter.`)
  const organic = ch.find(c => /organic search/i.test(c.channel))
  if (ga && totalSessions > 0 && (!organic || organic.sessions / totalSessions < 0.2)) recs.push('Google search brings few visits. Keep publishing the aftercare guides and city studio pages, and submit the sitemap in Search Console.')
  if (ga && ga.totals.engagement > 0 && ga.totals.engagement < 0.5) recs.push(`Only ${Math.round(ga.totals.engagement * 100)}% of sessions are engaged. Check the mobile speed and the first screen of the top landing pages.`)
  if (revenue > 0 && discounts / (revenue + discounts) > 0.15) recs.push(`Discounts take ${Math.round((discounts / (revenue + discounts)) * 100)}% of potential revenue. Review which codes give the most away.`)
  if (unused.length) recs.push(`These creator codes had no sales: ${unused.slice(0, 6).join(', ')}${unused.length > 6 ? ' and more' : ''}. Message them with a reminder or fresh content to share.`)
  if (topProducts.length > 1 && topProducts[0].qty >= 2 * (topProducts[1]?.qty || 1)) recs.push(`${topProducts[0].name} carries most of your sales. Bundle it with the slower sellers to lift them.`)
  if (buyers.size > 0 && repeat / buyers.size < 0.1) recs.push('Few customers reorder. An aftercare reminder email a couple of weeks after delivery would help (needs the order email setup).')
  if (!recs.length) recs.push('No problems stand out in this period. Keep doing what is working and review again next month.')

  return NextResponse.json({
    generated: new Date().toISOString(), days, notes, worked, recs,
    traffic: ga && { daily: ga.daily, totals: ga.totals, sources: ga.sources, pages: ga.pages, countries: ga.countries, monthly },
    sales: { daily: salesDaily, orders: cur.length, revenue, prevRevenue, change: revChange, aov: cur.length ? revenue / cur.length : 0, discounts, repeat, customers: buyers.size, conversion: conv, topProducts, countries: Array.from(countries.entries()).map(([country, n]) => ({ country, orders: n })).sort((a, b) => b.orders - a.orders).slice(0, 6) },
    creatorCodes,
  })
}
