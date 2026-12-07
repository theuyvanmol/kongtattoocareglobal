import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getProducts } from '@/lib/shopify'
import AddBundleButton from './AddBundleButton'

export const metadata: Metadata = {
  title: 'The Full KONG Bundle — 20% Off All 7 Tattoo Care Products | KONG Tattoo Care',
  description: 'Get 20% off the complete KONG Tattoo Care bundle: Numbing Cream, 150g Tattoo Butter, 2×10g Glow Balms, Relief Cream, Sealant Spray, Foam Cleanser & Hydrating Suncream. Everything you need for exceptional tattoo aftercare in one bundle.',
  keywords: 'KONG tattoo care bundle, tattoo aftercare bundle, numbing cream bundle, tattoo butter, glow balm, foam cleanser, tattoo sealant, 20% off tattoo care',
  openGraph: {
    title: '20% Off The Full KONG Bundle — 7 Tattoo Care Products',
    description: 'Everything you need for exceptional tattoo care in one bundle. Save 20% vs buying separately.',
    images: [{ url: '/assets/img/bundle-ad.jpg', width: 1200, height: 630, alt: 'The Full KONG Bundle' }],
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.kongtattoocareglobal.com/bundle',
  },
}

const BUNDLE_SPEC = [
  { keywords: ['rapid', 'numbing', 'numb cream'], label: 'Rapid Numbing Cream', shortLabel: 'Numbing Cream', desc: 'Pain-free sessions from start to finish', qty: null },
  { keywords: ['tattoo butter', 'renew butter', '150g', '150'], label: 'Renew Tattoo Butter', shortLabel: 'Tattoo Butter', desc: 'Deep recovery & long-lasting moisture', qty: '150g' },
  { keywords: ['glow balm', 'tattoo balm', 'balm'], label: 'Glow Tattoo Balm', shortLabel: 'Glow Balm', desc: 'Intense nourishment & colour vibrancy', qty: '2 × 10g' },
  { keywords: ['relief cream', 'renew cream', 'advance soap', 'relief'], label: 'Renew Relief Cream', shortLabel: 'Relief Cream', desc: 'Soothes redness & accelerates healing', qty: null },
  { keywords: ['sealant', 'tattoo sealant', 'sealant spray', 'instant spray', 'instant'], label: 'Tattoo Sealant Spray', shortLabel: 'Sealant Spray', desc: 'Locks in colour & protects fresh ink', qty: '110ml' },
  { keywords: ['foam cleanser', 'foam', 'cleanser', 'wash'], label: 'Glow Foam Cleanser', shortLabel: 'Foam Cleanser', desc: 'Gentle pH-balanced daily cleanse', qty: '185ml' },
  { keywords: ['suncream', 'sunscreen', 'spf', 'defend', 'hydrating sun'], label: 'Defend Hydrating Suncream', shortLabel: 'Suncream SPF30', desc: 'SPF30 protection that preserves tattoo colour', qty: '50g' },
]

export default async function BundlePage() {
  let products: Awaited<ReturnType<typeof getProducts>> = []
  try { products = await getProducts(50) } catch {}

  // Match each bundle slot to a real Shopify product
  const matched = BUNDLE_SPEC.map(spec => {
    const hit = products.find(p => {
      const t = p.title.toLowerCase()
      const h = (p.handle || '').toLowerCase()
      return spec.keywords.some(k => t.includes(k) || h.includes(k))
    })
    return { ...spec, product: hit || null }
  })

  // Build bundle product list for the client button
  const bundleProducts = matched
    .filter(m => m.product?.variants?.edges?.[0]?.node?.id)
    .map(m => {
      const p = m.product!
      const v = p.variants.edges[0].node
      return {
        variantId: v.id,
        productId: p.id,
        title: p.title,
        variantTitle: v.title,
        price: v.price?.amount || p.priceRange.minVariantPrice.amount,
        image: p.images.edges[0]?.node?.url || '',
        handle: p.handle,
      }
    })

  // Calculate bundle price with 20% off
  const fullPrice = bundleProducts.reduce((s, bp) => s + parseFloat(bp.price), 0)
  const bundlePrice = fullPrice * 0.8

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'The Full KONG Bundle',
    description: 'Complete 7-product tattoo aftercare bundle: Numbing Cream, Tattoo Butter, 2×10g Glow Balms, Relief Cream, Sealant Spray, Foam Cleanser & Hydrating Suncream. Save 20%.',
    brand: { '@type': 'Brand', name: 'KONG Tattoo Care' },
    image: 'https://www.kongtattoocareglobal.com/assets/img/bundle-ad.jpg',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'GBP',
      price: bundlePrice.toFixed(2),
      availability: 'https://schema.org/InStock',
      url: 'https://www.kongtattoocareglobal.com/bundle',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '247',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />

      <main style={{ paddingTop: 80, background: 'var(--bg)', minHeight: '100vh' }}>

        {/* ── HERO BANNER WITH GRAPHIC ─────────────────────────────────────── */}
        <section style={{ background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
          {/* SEO-friendly text above the image */}
          <div className="wrap-wide cap" style={{ paddingTop: 48, paddingBottom: 24, textAlign: 'center' }}>
            <span style={{ display: 'inline-block', background: 'var(--red)', color: '#fff', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', padding: '5px 14px', borderRadius: 6, marginBottom: 16 }}>
              Limited Time Offer
            </span>
            <h1 className="hed" style={{ fontSize: 'clamp(14px,0.1vw,1px)', position: 'absolute', opacity: 0, pointerEvents: 'none' }}>
              20% Off The Full KONG Tattoo Care Bundle — 7 Products
            </h1>
          </div>

          {/* Bundle graphic (full width, SEO alt text) */}
          <div style={{ width: '100%', maxWidth: 900, margin: '0 auto', position: 'relative' }}>
            <Image
              src="/assets/img/bundle-ad.jpg"
              alt="20% Off The Full KONG Bundle — Numbing Cream, Tattoo Butter, 2×10g Glow Balms, Relief Cream, Sealant Spray, Foam Cleanser, Suncream SPF30"
              width={900}
              height={1125}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              priority
              unoptimized
            />
          </div>

          {/* CTA right under graphic */}
          <div style={{ padding: '36px 24px 56px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <AddBundleButton bundleProducts={bundleProducts} bundlePrice={bundlePrice} />
            <div style={{ display: 'flex', gap: 24, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              {['Free UK Shipping', '30-Day Returns', 'Secure Checkout', 'Vegan & Cruelty Free'].map(t => (
                <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--fg-50)', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--lime)" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT'S IN THE BUNDLE ─────────────────────────────────────────── */}
        <section style={{ background: 'var(--bg2)', paddingBlock: '72px 88px' }}>
          <div className="wrap-wide cap">
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p className="lbl" style={{ marginBottom: 12 }}>What's Included</p>
              <h2 className="hed" style={{ fontSize: 'clamp(32px,5vw,60px)' }}>
                7 Products. One <em style={{ color: 'var(--lime)' }}>Routine.</em>
              </h2>
              <p style={{ fontSize: 15, color: 'var(--fg-70)', marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>
                Every stage of tattoo care — from numbing to long-term protection — in a single bundle.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16 }}>
              {matched.map((item, i) => {
                const imgUrl = item.product?.images?.edges?.[0]?.node?.url
                const price = item.product?.priceRange?.minVariantPrice?.amount
                const handle = item.product?.handle
                const card = (
                  <div
                    key={item.label}
                    style={{
                      background: 'var(--bg)', border: '1px solid var(--rule)', borderRadius: 14,
                      overflow: 'hidden', display: 'flex', flexDirection: 'column',
                      transition: 'border-color .25s, transform .25s',
                    }}
                    className="bundle-item-card"
                  >
                    <div style={{ position: 'relative', aspectRatio: '1/1', background: 'var(--bg3)', overflow: 'hidden' }}>
                      {imgUrl
                        ? <Image src={imgUrl} alt={item.label} fill style={{ objectFit: 'contain', padding: 16 }} />
                        : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 48, color: 'var(--rule)' }}>K</div>
                      }
                      {item.qty && (
                        <div style={{ position: 'absolute', top: 10, left: 10, background: 'var(--lime)', color: '#0a0a0a', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: 5 }}>
                          {item.qty}
                        </div>
                      )}
                      <div style={{ position: 'absolute', top: 10, right: 10, width: 28, height: 28, background: 'var(--bg2)', border: '1px solid var(--rule)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 13 }}>
                        {i + 1}
                      </div>
                    </div>
                    <div style={{ padding: '16px 18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontStyle: 'italic', fontSize: 18, textTransform: 'uppercase', letterSpacing: '.03em' }}>
                        {item.shortLabel}
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--fg-70)', lineHeight: 1.5, flex: 1 }}>{item.desc}</p>
                      {price && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                          <span style={{ fontSize: 11, color: 'var(--fg-40)', textDecoration: 'line-through' }}>
                            £{parseFloat(price).toFixed(2)}
                          </span>
                          <span style={{ fontSize: 13, color: 'var(--lime)', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800 }}>
                            £{(parseFloat(price) * 0.8).toFixed(2)} in bundle
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
                return handle
                  ? <Link key={item.label} href={`/products/${handle}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>{card}</Link>
                  : card
              })}
            </div>

            {/* Summary savings row */}
            {fullPrice > 0 && (
              <div style={{ marginTop: 40, background: 'var(--bg3)', border: '1px solid rgba(200,255,0,.2)', borderRadius: 14, padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
                <div>
                  <p style={{ fontSize: 13, color: 'var(--fg-50)', marginBottom: 4 }}>Total if bought separately</p>
                  <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 28, textDecoration: 'line-through', color: 'var(--fg-30)' }}>£{fullPrice.toFixed(2)}</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ background: 'var(--red)', color: '#fff', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 18, letterSpacing: '.1em', padding: '8px 20px', borderRadius: 8, marginBottom: 4 }}>YOU SAVE 20%</div>
                  <p style={{ fontSize: 11, color: 'var(--fg-50)' }}>£{(fullPrice - bundlePrice).toFixed(2)} saving</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 13, color: 'var(--fg-50)', marginBottom: 4 }}>Bundle price</p>
                  <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 36, color: 'var(--lime)' }}>£{bundlePrice.toFixed(2)}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── STICKY CTA ───────────────────────────────────────────────────── */}
        <section style={{ background: 'var(--bg)', paddingBlock: '64px 80px' }}>
          <div className="wrap-wide cap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
            <h2 className="hed" style={{ fontSize: 'clamp(28px,4vw,52px)' }}>
              Ready to <em style={{ color: 'var(--lime)' }}>Level Up</em> Your Aftercare?
            </h2>
            <p style={{ fontSize: 15, color: 'var(--fg-70)', maxWidth: 440 }}>
              All 7 products added to your cart in one click. Checkout in seconds.
            </p>
            <AddBundleButton bundleProducts={bundleProducts} bundlePrice={bundlePrice} />
          </div>
        </section>

      </main>

      <style>{`
        .bundle-item-card:hover { border-color: rgba(200,255,0,.35) !important; transform: translateY(-3px); }
      `}</style>

      <Footer />
    </>
  )
}
