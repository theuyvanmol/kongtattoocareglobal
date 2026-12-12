import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ZsBundlePromo from '@/components/ZsBundlePromo'
import ZsShop from '@/components/ZsShop'
import type { ShopItem } from '@/components/ZsShop'
import { getProducts, formatMoney } from '@/lib/shopify'
import { ZS_TONES, SITE_URL, KNOWN_HANDLES, zsCollection, zsForTitle } from '@/lib/zs'
import { PAGE_META } from '@/lib/zs-html'
import { ZS_CATALOGUE } from '@/lib/zs'
import type { ShopifyProduct } from '@/lib/types'

export const revalidate = 60

const m = PAGE_META.shop

export const metadata: Metadata = {
  title: { absolute: m.title },
  description: m.description,
  alternates: { canonical: `${SITE_URL}/shop` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/shop`, siteName: 'KONG Tattoo Care UK', title: m.title, description: m.description },
}

export default async function ShopPage() {
  let products: ShopifyProduct[] = []
  try {
    products = await getProducts(50)
  } catch {
    products = []
  }

  let items: ShopItem[]
  if (products.length > 0) {
    items = products.map((p) => {
      const z = zsForTitle(p.title)
      const cat = zsCollection(p.title)
      const img = p.images.edges[0]?.node
      return {
        handle: p.handle,
        title: p.title,
        size: z ? z.size : '',
        cat,
        tone: ZS_TONES[cat] || '#b6b1a9',
        image: z ? z.images[0] : img?.url || '/media/mascot.webp',
        alt: z ? z.alt[0] : img?.altText || `KONG ${p.title}`,
        price: formatMoney(p.priceRange.minVariantPrice.amount),
      }
    })
  } else {
    // Shopify unreachable: show the range without buying links to missing handles
    items = ZS_CATALOGUE.map((z) => ({
      handle: KNOWN_HANDLES[z.slug] || z.slug,
      title: z.name,
      size: z.size,
      cat: z.cat,
      tone: ZS_TONES[z.cat] || '#b6b1a9',
      image: z.images[0],
      alt: z.alt[0],
      price: '',
    }))
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Shop KONG Tattoo Care',
    url: `${SITE_URL}/shop`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/products/${it.handle}`, name: it.title })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav active="/shop" />
      <main id="main" className="zs standalone">
        <section className="section" id="shop">
          <div className="heading">
            <div>
              <span className="eyebrow">KONG Tattoo Care</span>
              <h1>Shop KONG Tattoo Care</h1>
              <p className="lead">Tattoo balm, foam cleanser, suncream, numbing cream, studio glide and aftercare. Free UK delivery over £50, and 20% off the full bundle.</p>
            </div>
          </div>
          <ZsShop items={items} />
        </section>
        <ZsBundlePromo />
      </main>
      <Footer />
    </>
  )
}
