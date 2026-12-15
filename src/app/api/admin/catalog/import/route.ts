import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { getShopifyProducts, collectionFromProduct } from '@/lib/shopify'
import { stripe, saveProduct, putImage, type EditorProduct } from '@/lib/catalog-admin'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 60

// One-time copy of the Shopify catalogue into Stripe. Images are copied to our own storage
// so nothing depends on Shopify afterwards. Safe to re-run: products already in Stripe are skipped.
export async function GET() {
  try {
    const [shop, existing] = await Promise.all([getShopifyProducts(100), stripe().products.list({ limit: 100 })])
    const have = new Set(existing.data.map(p => p.metadata?.handle).filter(Boolean))
    return NextResponse.json({ products: shop.map(p => ({ handle: p.handle, title: p.title, done: have.has(p.handle) })) })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { handle } = await req.json()
    const p = (await getShopifyProducts(100)).find(x => x.handle === handle)
    if (!p) return NextResponse.json({ error: 'Product not found in Shopify' }, { status: 404 })
    const dup = (await stripe().products.list({ limit: 100 })).data.find(x => x.metadata?.handle === handle)
    if (dup) return NextResponse.json({ ok: true, skipped: true })
    const v = p.variants.edges[0]?.node
    const images: string[] = []
    for (const e of p.images.edges.slice(0, 8)) {
      try {
        const r = await fetch(e.node.url)
        if (r.ok) images.push(await putImage(await r.arrayBuffer(), r.headers.get('content-type') || 'image/jpeg', p.handle))
      } catch { /* skip an image that fails to copy */ }
    }
    const ep: EditorProduct = {
      name: p.title, handle: p.handle, description: p.description, price: Number(v?.price.amount || p.priceRange.minVariantPrice.amount),
      compareAt: v?.compareAtPrice ? Number(v.compareAtPrice.amount) : 0, images, tags: p.tags.join(', '), type: p.productType,
      collection: collectionFromProduct(p), sku: v?.sku || '', inStock: v ? v.availableForSale : true, active: true,
      seoTitle: p.seo?.title || '', seoDescription: p.seo?.description || '',
    }
    await saveProduct(ep)
    revalidateTag('catalog')
    return NextResponse.json({ ok: true, images: images.length })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}
