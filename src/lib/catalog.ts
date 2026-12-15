import type { ShopifyProduct, ShopifyCollection } from './types'
import { stripeProducts } from './stripe-catalog'

// The product catalogue lives in Stripe (edit it in KONG admin → Products).
// The ShopifyProduct type name is kept only because every page already uses that shape.

export async function getProducts(first = 50): Promise<ShopifyProduct[]> {
  return (await stripeProducts()).slice(0, first)
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  return (await stripeProducts()).find(p => p.handle === handle) ?? null
}

export async function getProductHandles(): Promise<string[]> {
  return (await stripeProducts()).map(p => p.handle)
}

export async function getCollection(_handle: string): Promise<ShopifyCollection | null> {
  return null
}

// ── Helpers ───────────────────────────────────────────────────────────────
export function formatMoney(amount: string | number, currency = 'GBP'): string {
  const n = typeof amount === 'string' ? parseFloat(amount) : amount
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(n)
}

export function collectionFromProduct(product: ShopifyProduct): string {
  const colls = product.collections?.edges?.map(e => e.node.handle) ?? []
  const MAP: Record<string, string> = {
    renew: 'renew', numb: 'numb', glow: 'glow', defend: 'defend', expert: 'expert',
    aftercare: 'renew', healing: 'renew', piercing: 'defend', suncream: 'glow', numbing: 'numb',
  }
  for (const h of colls) { const v = MAP[h]; if (v) return v }
  const tags = product.tags.map(t => t.toLowerCase())
  for (const [k, v] of Object.entries(MAP)) { if (tags.includes(k)) return v }
  const t = product.title.toLowerCase()
  if (t.includes('numb') || t.includes('rapid')) return 'numb'
  if (t.includes('sun') || t.includes('glow') || t.includes('balm')) return 'glow'
  if (t.includes('expert') || t.includes('glide')) return 'expert'
  if (t.includes('defend') || t.includes('piercing')) return 'defend'
  return 'renew'
}
