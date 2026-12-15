import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import type Stripe from 'stripe'
import { stripe, fromStripeProduct, saveProduct, type EditorProduct } from '@/lib/catalog-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// All /api/admin/* routes are protected by middleware (admin session cookie).
export async function GET() {
  try {
    const list = await stripe().products.list({ limit: 100, expand: ['data.default_price'] })
    const products = list.data.map((p: Stripe.Product) => fromStripeProduct(p)).sort((a, b) => a.name.localeCompare(b.name))
    return NextResponse.json({ products, source: process.env.CATALOG_SOURCE === 'stripe' ? 'stripe' : 'shopify' })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as EditorProduct
    const saved = await saveProduct(body)
    revalidateTag('catalog'); revalidatePath('/', 'layout')
    return NextResponse.json({ product: saved })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 400 })
  }
}

// Archive (hide) a product. Stripe keeps its sales history, so products are archived, not deleted.
export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  try {
    await stripe().products.update(id, { active: false })
    revalidateTag('catalog'); revalidatePath('/', 'layout')
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 400 })
  }
}
