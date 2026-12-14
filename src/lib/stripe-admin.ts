// Server-only helpers for admin: paid Checkout Sessions and promotion codes.
const key = () => process.env.STRIPE_SECRET_KEY || ''

async function sGet(path: string) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, { headers: { Authorization: `Bearer ${key()}` }, cache: 'no-store' })
  const j = await res.json()
  if (!res.ok) throw new Error(j.error?.message || `Stripe ${res.status}`)
  return j
}

export interface PaidSession {
  id: string; created: number; total: number; discount: number
  email: string; name: string; phone: string; country: string; city: string
  codes: string[]
}

export async function paidSessions(maxPages = 5): Promise<PaidSession[]> {
  if (!key()) throw new Error('STRIPE_SECRET_KEY not set')
  const promo = await sGet('/promotion_codes?limit=100')
  const codeById: Record<string, string> = {}
  for (const p of promo.data || []) codeById[p.id] = p.code
  const out: PaidSession[] = []
  let after = ''
  for (let i = 0; i < maxPages; i++) {
    const j = await sGet(`/checkout/sessions?limit=100&expand[]=data.total_details.breakdown${after ? `&starting_after=${after}` : ''}`)
    for (const s of j.data || []) {
      if (s.payment_status !== 'paid') continue
      const cd = s.customer_details || {}
      const codes: string[] = []
      for (const d of s.total_details?.breakdown?.discounts || []) {
        const pc = d.discount?.promotion_code
        const id = typeof pc === 'string' ? pc : pc?.id
        if (id && codeById[id]) codes.push(codeById[id].toUpperCase())
        else if (d.discount?.coupon?.name) codes.push(String(d.discount.coupon.name))
      }
      out.push({
        id: s.id, created: s.created, total: (s.amount_total || 0) / 100,
        discount: (s.total_details?.amount_discount || 0) / 100,
        email: (cd.email || '').toLowerCase(), name: cd.name || '', phone: cd.phone || '',
        country: cd.address?.country || '', city: cd.address?.city || '', codes,
      })
    }
    if (!j.has_more || !j.data?.length) break
    after = j.data[j.data.length - 1].id
  }
  return out
}
