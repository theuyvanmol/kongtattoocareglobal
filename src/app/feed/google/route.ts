import { SITE_URL, zsForTitle } from '@/lib/zs'
import { getProducts } from '@/lib/shopify'

export const dynamic = 'force-dynamic' // built on request, cached 30 min at the edge
export const runtime = 'nodejs'

const SITE = 'https://www.kongtattoocareglobal.com'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const num = (gid: string) => gid.split('/').pop() || gid

// Products containing anaesthetic actives (lidocaine/prilocaine) fall under Google's medicine policy,
// so they are kept out of the Shopping feed. They stay on the website as normal.
const EXCLUDE = /lidocaine|prilocaine|anaesthetic|anesthetic/i

// Google Merchant Center product feed (RSS 2.0 + g: namespace), one item per variant.
export async function GET() {
  const products = await getProducts(100)
  const items: string[] = []
  for (const p of products) {
    const z = zsForTitle(p.title)
    const imgs = z ? z.images.map(i => `${SITE_URL}${i}`) : p.images.edges.map(e => e.node.url)
    if (!imgs.length) continue
    if (EXCLUDE.test(`${p.title} ${p.description} ${p.tags.join(' ')}`)) continue
    const desc = (p.description || p.title).replace(/\s+/g, ' ').trim().slice(0, 4900)
    for (const { node: v } of p.variants.edges) {
      const multi = p.variants.edges.length > 1
      const title = multi && v.title && v.title !== 'Default Title' ? `${p.title} - ${v.title}` : p.title
      const price = Number(v.price.amount)
      const compare = v.compareAtPrice ? Number(v.compareAtPrice.amount) : 0
      const link = `${SITE}/products/${p.handle}${multi ? `?variant=${num(v.id)}` : ''}`
      const lines = [
        `<g:id>${esc(v.sku || num(v.id))}</g:id>`,
        `<g:item_group_id>${esc(num(p.id))}</g:item_group_id>`,
        `<title>${esc(title.slice(0, 150))}</title>`,
        `<description>${esc(desc)}</description>`,
        `<link>${esc(link)}</link>`,
        `<g:image_link>${esc(imgs[0])}</g:image_link>`,
        ...imgs.slice(1, 10).map(u => `<g:additional_image_link>${esc(u)}</g:additional_image_link>`),
        `<g:availability>${v.availableForSale ? 'in_stock' : 'out_of_stock'}</g:availability>`,
        compare > price
          ? `<g:price>${compare.toFixed(2)} GBP</g:price><g:sale_price>${price.toFixed(2)} GBP</g:sale_price>`
          : `<g:price>${price.toFixed(2)} GBP</g:price>`,
        `<g:brand>KONG</g:brand>`,
        `<g:condition>new</g:condition>`,
        `<g:identifier_exists>no</g:identifier_exists>`,
        `<g:google_product_category>2915</g:google_product_category>`,
        p.productType ? `<g:product_type>${esc(p.productType)}</g:product_type>` : '',
        `<g:shipping><g:country>GB</g:country><g:service>Standard UK Delivery</g:service><g:price>${price >= 50 ? '0.00' : '4.99'} GBP</g:price></g:shipping>`,
      ]
      items.push(`<item>${lines.filter(Boolean).join('')}</item>`)
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>KONG Tattoo Care UK</title><link>${SITE}</link><description>KONG tattoo aftercare products</description>${items.join('')}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } })
}
