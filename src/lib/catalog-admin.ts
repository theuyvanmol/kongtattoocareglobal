import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
import { slugify } from './stripe-catalog'

export const stripe = () => new Stripe(process.env.STRIPE_SECRET_KEY || 'build-placeholder-no-key', { apiVersion: '2025-02-24.acacia' })
const BUCKET = 'product-images'

export interface EditorProduct {
  id?: string; name: string; handle: string; description: string; price: number; compareAt: number
  images: string[]; tags: string; type: string; collection: string; sku: string
  inStock: boolean; active: boolean; seoTitle: string; seoDescription: string
}

export function fromStripeProduct(p: Stripe.Product): EditorProduct {
  const price = p.default_price && typeof p.default_price === 'object' ? (p.default_price as Stripe.Price) : null
  const m = p.metadata || {}
  return {
    id: p.id, name: p.name, handle: m.handle || slugify(p.name), description: p.description || '',
    price: price?.unit_amount != null ? price.unit_amount / 100 : 0, compareAt: m.compare_at ? Number(m.compare_at) : 0,
    images: p.images || [], tags: m.tags || '', type: m.type || '', collection: m.collection || '', sku: m.sku || '',
    inStock: m.in_stock !== 'false', active: p.active, seoTitle: m.seo_title || '', seoDescription: m.seo_description || '',
  }
}

export async function saveProduct(e: EditorProduct): Promise<EditorProduct> {
  const s = stripe()
  const meta = {
    handle: slugify(e.handle || e.name), compare_at: e.compareAt > 0 ? e.compareAt.toFixed(2) : '', tags: e.tags, type: e.type,
    collection: e.collection, sku: e.sku, in_stock: e.inStock ? 'true' : 'false', seo_title: e.seoTitle.slice(0, 450), seo_description: e.seoDescription.slice(0, 450),
  }
  const pence = Math.round(e.price * 100)
  if (!e.name.trim() || !(pence > 0)) throw new Error('Name and a price above £0 are required')
  const images = e.images.filter(u => u.startsWith('https://')).slice(0, 8)
  let product: Stripe.Product
  if (e.id) {
    const cur = await s.products.retrieve(e.id, { expand: ['default_price'] })
    const curPrice = cur.default_price as Stripe.Price | null
    let defaultPrice: string | undefined
    if (!curPrice || curPrice.unit_amount !== pence) {
      defaultPrice = (await s.prices.create({ product: e.id, unit_amount: pence, currency: 'gbp' })).id
    }
    product = await s.products.update(e.id, {
      name: e.name, description: e.description || '', images, active: e.active, metadata: meta,
      ...(defaultPrice ? { default_price: defaultPrice } : {}),
    })
    if (defaultPrice && curPrice) { try { await s.prices.update(curPrice.id, { active: false }) } catch { /* price in use; leave */ } }
  } else {
    product = await s.products.create({
      name: e.name, description: e.description || undefined, images, active: e.active, metadata: meta, shippable: true,
      default_price_data: { currency: 'gbp', unit_amount: pence },
    })
  }
  return fromStripeProduct(await s.products.retrieve(product.id, { expand: ['default_price'] }))
}

export async function ensureBucket() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Photo storage is not configured (Supabase keys missing)')
  const sb = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
  const { error } = await sb.storage.createBucket(BUCKET, { public: true, fileSizeLimit: 8 * 1024 * 1024 })
  if (error && !/already exists/i.test(error.message)) throw new Error(error.message)
  return sb
}

export async function putImage(bytes: ArrayBuffer, contentType: string, nameHint: string): Promise<string> {
  const sb = await ensureBucket()
  const ext = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif' : 'jpg'
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${slugify(nameHint) || 'img'}.${ext}`
  const { error } = await sb.storage.from(BUCKET).upload(path, bytes, { contentType, upsert: false })
  if (error) throw new Error(error.message)
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}
