import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ZsGallery from '@/components/ZsGallery'
import type { GalleryImage } from '@/components/ZsGallery'
import ZsAddToCart from '@/components/ZsAddToCart'
import { getProduct, getProductHandles, getProducts, formatMoney } from '@/lib/catalog'
import { productMetadata } from '@/lib/metadata'
import { ZS_CATALOGUE, ZS_TONES, SITE_URL, shopifyForZsSlug, zsCollection, zsForTitle } from '@/lib/zs'
import type { ShopifyProduct } from '@/lib/types'
import type { CSSProperties } from 'react'
import { contentForTitle } from '@/lib/product-content'
import ProductGuide from '@/components/ProductGuide'
import { guideForTitle } from '@/lib/product-guide'

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const handles = await getProductHandles()
    return handles.map((handle: string) => ({ handle }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: { handle: string } }): Promise<Metadata> {
  try {
    const p = await getProduct(params.handle)
    if (!p) return {}
    const z = zsForTitle(p.title)
    const img = z ? `${SITE_URL}${z.images[0]}` : p.images.edges[0]?.node.url
    const c = contentForTitle(p.title)
    const base = productMetadata(c.seoTitle || p.title, c.seoDescription || p.description || z?.description || '', img)
    return { ...base, alternates: { canonical: `${SITE_URL}/products/${p.handle}` } }
  } catch {
    return {}
  }
}

export default async function ProductPage({ params }: { params: { handle: string } }) {
  const { handle } = params
  let product: ShopifyProduct | null = null
  try {
    product = await getProduct(handle)
  } catch {
    product = null
  }

  if (!product) {
    // Old redesign-style slugs (e.g. renew-tattoo-butter-150g) forward to the real product
    let target: string | null = null
    if (ZS_CATALOGUE.some((z) => z.slug === handle)) {
      try {
        const all = await getProducts(50)
        const match = shopifyForZsSlug(handle, all)
        if (match) target = `/products/${match.handle}`
      } catch {
        target = null
      }
    }
    if (target) permanentRedirect(target)
    notFound()
  }
  const p = product as ShopifyProduct

  const z = zsForTitle(p.title)
  const cat = zsCollection(p.title)
  const tone = ZS_TONES[cat] || '#b6b1a9'
  const variants = p.variants.edges.map((e) => e.node)
  const price = p.priceRange.minVariantPrice
  const compare = p.compareAtPriceRange?.minVariantPrice
  const hasDiscount = !!compare && parseFloat(compare.amount) > parseFloat(price.amount)

  const gallery: GalleryImage[] = z
    ? z.images.map((src, i) => ({ src, alt: z.alt[i] || `KONG ${p.title}`, label: z.galleryLabels[i] || `View ${i + 1}` }))
    : p.images.edges.map((e, i) => ({ src: e.node.url, alt: e.node.altText || `KONG ${p.title}`, label: `View ${i + 1}` }))

  const content = contentForTitle(p.title)
  const desc = (p.description || content.about.join(' ') || z?.description || '').trim()
  const lead = desc.length > 220 ? `${desc.slice(0, 217).trimEnd()}...` : desc

  const guide = guideForTitle(p.title)
  let allProducts: ShopifyProduct[] = []
  let related: ShopifyProduct[] = []
  try {
    const all = await getProducts(50)
    allProducts = all
    related = all.filter((o) => o.handle !== p.handle && zsCollection(o.title) === cat).slice(0, 3)
    if (related.length < 3) {
      related = [...related, ...all.filter((o) => o.handle !== p.handle && !related.includes(o))].slice(0, 3)
    }
  } catch {
    related = []
  }

  const imageUrls = gallery.map((g) => (g.src.startsWith('http') ? g.src : `${SITE_URL}${g.src}`))
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: p.title,
        description: desc,
        sku: variants[0]?.id,
        image: imageUrls,
        brand: { '@type': 'Brand', name: p.vendor || 'KONG Tattoo Care' },
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: price.amount,
          priceCurrency: price.currencyCode,
          availability: variants.some((v) => v.availableForSale) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: `${SITE_URL}/products/${p.handle}`,
        },
      },
      ...(guide ? [{ '@type': 'FAQPage', mainEntity: guide.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
          { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/products/${p.handle}` },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav active="/shop" />
      <main id="main" className="zs standalone">
        <section className="section product-page">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {p.title}
          </nav>
          <div className="detail">
            <ZsGallery images={gallery} />
            <div className="product-copy">
              <span className="eyebrow" style={{ color: tone }}>{cat} collection</span>
              <h1>{p.title}</h1>
              <p className="price">
                {formatMoney(price.amount, price.currencyCode)}
                {hasDiscount && compare && <s>{formatMoney(compare.amount, compare.currencyCode)}</s>}
              </p>
              {lead && <p className="lead">{lead}</p>}
              {z && (
                <div className="spec">
                  <span>Pack size</span>
                  <strong>{z.size}</strong>
                </div>
              )}
              <ZsAddToCart product={p} variants={variants} />
              <p className="spec-good"><strong>Good for:</strong> {content.goodFor}</p>
              {guide && (
                <ul className="pg-chips">
                  {guide.why.slice(0, 3).map((t) => (
                    <li key={t}>{t.length > 60 ? `${t.slice(0, t.lastIndexOf(' ', 58))}...` : t}</li>
                  ))}
                </ul>
              )}
              <div className="pg-acc">
                <details open>
                  <summary>How to use</summary>
                  <ol>{content.howTo.map((t) => <li key={t}>{t}</li>)}</ol>
                </details>
                {guide && (
                  <details>
                    <summary>When to use</summary>
                    <ul>{guide.when.map((t) => <li key={t}>{t}</li>)}</ul>
                  </details>
                )}
                <details>
                  <summary>Delivery and returns</summary>
                  <p>Free UK delivery on orders over £50. Dispatched within 1 working day. 30-day returns on unopened items. <Link className="under" href="/shipping-policy">Delivery</Link> · <Link className="under" href="/returns-policy">Returns</Link></p>
                </details>
                <details>
                  <summary>Product details</summary>
                  <p>Artist-developed and dermatologist-tested.</p>
                  {desc && <p style={{ whiteSpace: 'pre-line' }}>{desc}</p>}
                </details>
              </div>
            </div>
          </div>
        </section>
        <section className="section product-info" aria-labelledby="about-title">
          <div className="info-grid">
            <div>
              <h2 id="about-title">About {p.title}</h2>
              {content.about.map((t) => (
                <p key={t} className="lead">{t}</p>
              ))}
              {p.description && p.description.trim() && !content.about.join(' ').includes(p.description.trim().slice(0, 30)) && (
                <p className="lead" style={{ whiteSpace: 'pre-line' }}>{p.description.trim()}</p>
              )}
            </div>
            <div>
              <h2>How to use</h2>
              <ol className="howto">
                {content.howTo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
              <p className="lead">Free UK delivery on orders over £50. Questions? <Link className="under" href="/blog">Read our aftercare guides</Link>.</p>
            </div>
          </div>
        </section>
        <ProductGuide title={p.title} all={allProducts.map((o) => ({ handle: o.handle, title: o.title }))} />
        {related.length > 0 && (
          <section className="section product-related">
            <h2>Explore more.</h2>
            <div className="grid">
              {related.map((o) => {
                const oz = zsForTitle(o.title)
                const oc = zsCollection(o.title)
                const oi = o.images.edges[0]?.node
                return (
                  <Link key={o.handle} className="tile" href={`/products/${o.handle}`} style={{ '--tone': ZS_TONES[oc] || '#b6b1a9' } as CSSProperties}>
                    <div className="photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={oz ? oz.images[0] : oi?.url || '/media/mascot.webp'} width={1024} height={1024} alt={oz ? oz.alt[0] : `KONG ${o.title}`} loading="lazy" />
                    </div>
                    <p className="eyebrow">{oc}</p>
                    <h3>{o.title}</h3>
                    <small>{formatMoney(o.priceRange.minVariantPrice.amount)}</small>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
