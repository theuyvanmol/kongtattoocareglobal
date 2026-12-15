import type { ShopifyProduct } from './types'
import { zsForTitle, SITE_URL } from './zs'

// Products live in Stripe. Shape is mapped to the existing ShopifyProduct type so
// every page, the cart and the Google feed keep working unchanged.
const KEY = () => process.env.STRIPE_SECRET_KEY || ''

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)

interface StripePrice { id: string; unit_amount: number | null; currency: string }
export interface StripeProduct {
  id: string; name: string; description: string | null; images: string[]; active: boolean
  metadata: Record<string, string>; default_price: StripePrice | string | null
}

async function sget<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    headers: { Authorization: `Bearer ${KEY()}` },
    next: { revalidate: 60, tags: ['catalog'] },
  })
  const j = await res.json()
  if (!res.ok) throw new Error(j.error?.message || `Stripe ${res.status}`)
  return j as T
}

// Photos uploaded in KONG admin win; otherwise use the site's own packshots for that product.
function productImages(p: StripeProduct): string[] {
  if (p.images.length) return p.images
  const z = zsForTitle(p.name)
  return z ? z.images.map(i => `${SITE_URL}${i}`) : []
}

export function toShop(p: StripeProduct): ShopifyProduct | null {
  const price = typeof p.default_price === 'object' && p.default_price ? p.default_price : null
  if (!price || price.unit_amount == null) return null
  const amount = (price.unit_amount / 100).toFixed(2)
  const money = { amount, currencyCode: 'GBP' }
  const m = p.metadata || {}
  const compare = m.compare_at ? Number(m.compare_at) : 0
  const compareMoney = compare > Number(amount) ? { amount: compare.toFixed(2), currencyCode: 'GBP' } : null
  const desc = p.description || ''
  const html = desc.split(/\n{2,}/).filter(Boolean).map(x => `<p>${x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>`).join('')
  return {
    id: `stripe/Product/${p.id}`,
    handle: m.handle || slugify(p.name),
    title: p.name,
    description: desc,
    descriptionHtml: html,
    tags: (m.tags || '').split(',').map(t => t.trim()).filter(Boolean),
    vendor: 'KONG',
    productType: m.type || '',
    priceRange: { minVariantPrice: money, maxVariantPrice: money },
    compareAtPriceRange: compareMoney ? { minVariantPrice: compareMoney, maxVariantPrice: compareMoney } : undefined,
    images: { edges: productImages(p).map(url => ({ node: { url, altText: p.name } })) },
    variants: { edges: [{ node: {
      id: `stripe/Price/${price.id}`, title: 'Default Title', availableForSale: m.in_stock !== 'false',
      price: money, compareAtPrice: compareMoney, selectedOptions: [], sku: m.sku || null,
    } }] },
    collections: m.collection ? { edges: [{ node: { handle: m.collection, title: m.collection } }] } : undefined,
    seo: { title: m.seo_title || null, description: m.seo_description || null },
  }
}

export async function stripeProducts(): Promise<ShopifyProduct[]> {
  const j = await sget<{ data: StripeProduct[] }>('/products?active=true&limit=100&expand[]=data.default_price')
  return j.data.map(toShop).filter((x): x is ShopifyProduct => !!x).sort((a, b) => a.title.localeCompare(b.title))
}
