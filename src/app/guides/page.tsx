import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { BLOG_POSTS } from '@/lib/blog-posts'
import { CITIES } from '@/lib/uk-cities'
import { SITE_URL } from '@/lib/zs'

const title = 'UK Tattoo Guides: Costs, Pain, Laws, Aftercare and Studios'
const description = 'Free UK tattoo guides: how much tattoos cost, how to choose an artist, pain charts, UK tattoo laws, healing stages and aftercare, plus tools and city guides from KONG Tattoo Care.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/guides`, siteName: 'KONG Tattoo Care UK', title, description },
}

export default function GuidesHub() {
  const cats = Array.from(new Set(BLOG_POSTS.map((p) => p.category)))
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UK Tattoo Guides',
    url: `${SITE_URL}/guides`,
    inLanguage: 'en-GB',
    hasPart: BLOG_POSTS.map((p) => ({ '@type': 'Article', headline: p.title, url: `${SITE_URL}/blog/${p.slug}` })),
  }
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="section">
          <span className="eyebrow">KONG guides</span>
          <h1>Everything UK tattoo.</h1>
          <p className="lead">From choosing your first artist to keeping ink fresh for years. Straight answers, written for the UK.</p>

          <h2 className="more-title">Free tools</h2>
          <div className="blog-grid">
            <Link href="/tools/tattoo-cost-calculator" className="blog-card"><small>Tool</small><h3>Tattoo cost calculator</h3><p>Get a rough UK price range from size, detail, colour and placement.</p><span className="under">Try it</span></Link>
            <Link href="/tools/tattoo-healing-tracker" className="blog-card"><small>Tool</small><h3>Tattoo healing tracker</h3><p>Enter your tattoo date and see what stage you are at today.</p><span className="under">Try it</span></Link>
          </div>

          {cats.map((cat) => (
            <div key={cat}>
              <h2 className="more-title">{cat}</h2>
              <div className="blog-grid">
                {BLOG_POSTS.filter((p) => p.category === cat).map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                    <small>{p.readMinutes} min read</small>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span className="under">Read the guide</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <h2 className="more-title">Tattoo studio guides by city</h2>
          <p>{CITIES.map((c, i) => (
            <span key={c.slug}>{i > 0 && ' · '}<Link className="under" href={`/tattoo-studios/${c.slug}`}>{c.name}</Link></span>
          ))}</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
