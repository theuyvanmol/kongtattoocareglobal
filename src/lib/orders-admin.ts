// Server-only: paid + abandoned Checkout Sessions with line items, for Orders & Shipping and Insights.
const key = () => process.env.STRIPE_SECRET_KEY || ''
async function sGet(path: string) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, { headers: { Authorization: `Bearer ${key()}` }, cache: 'no-store' })
  const j = await res.json()
  if (!res.ok) throw new Error(j.error?.message || `Stripe ${res.status}`)
  return j
}
export interface OrderLine { name: string; qty: number; total: number }
export interface Order {
  id: string; created: number; total: number; discount: number; shippingCost: number
  email: string; name: string; phone: string
  address: { line1: string; line2: string; city: string; postcode: string; country: string }
  shipTo: string; lines: OrderLine[]; status: 'paid' | 'abandoned'
}
/* eslint-disable @typescript-eslint/no-explicit-any */
function map(s: any, status: Order['status']): Order {
  const cd = s.customer_details || {}
  const sd = s.shipping_details || s.collected_information?.shipping_details || {}
  const a = sd.address || cd.address || {}
  return {
    id: s.id, created: s.created, status,
    total: (s.amount_total || 0) / 100, discount: (s.total_details?.amount_discount || 0) / 100, shippingCost: (s.total_details?.amount_shipping || 0) / 100,
    email: (cd.email || '').toLowerCase(), name: sd.name || cd.name || '', phone: cd.phone || '',
    address: { line1: a.line1 || '', line2: a.line2 || '', city: a.city || '', postcode: a.postal_code || '', country: a.country || '' },
    shipTo: sd.name || cd.name || '',
    lines: (s.line_items?.data || []).map((l: any) => ({ name: l.description || 'Item', qty: l.quantity || 1, total: (l.amount_total || 0) / 100 })),
  }
}
async function list(extra: string, status: Order['status'], maxPages: number, keep: (s: any) => boolean) {
  if (!key()) throw new Error('STRIPE_SECRET_KEY not set')
  const out: Order[] = []
  let after = ''
  for (let i = 0; i < maxPages; i++) {
    const j = await sGet(`/checkout/sessions?limit=50&expand[]=data.line_items${extra}${after ? `&starting_after=${after}` : ''}`)
    for (const s of j.data || []) if (keep(s)) out.push(map(s, status))
    if (!j.has_more || !j.data?.length) break
    after = j.data[j.data.length - 1].id
  }
  return out
}
export const paidOrders = (maxPages = 4) => list('', 'paid', maxPages, s => s.payment_status === 'paid')
export const abandonedOrders = (maxPages = 2) => list('&status=expired', 'abandoned', maxPages, s => !!(s.customer_details?.email))
