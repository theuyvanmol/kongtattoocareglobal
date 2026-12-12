import Link from 'next/link'

// Full KONG Bundle promo. The 20% discount itself is applied automatically at checkout (unchanged logic).
export default function ZsBundlePromo() {
  return (
    <section className="banner" aria-labelledby="bundle-promo-title">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/img/img-home-13.webp"
        alt="The full KONG range of seven tattoo care products on jungle rocks"
        width={1600}
        height={760}
        loading="lazy"
      />
      <div className="copy">
        <span className="eyebrow">KONG / Full bundle</span>
        <h2 id="bundle-promo-title">The Full<br />KONG Bundle.</h2>
        <p>All 7 products, 20% off. The discount is applied automatically at checkout. No code needed.</p>
        <Link className="button solid" href="/bundle">See the bundle</Link>
      </div>
    </section>
  )
}
