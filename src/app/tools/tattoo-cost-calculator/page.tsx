import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/zs'
import CostCalculator from './CostCalculator'

const title = 'Tattoo Cost Calculator UK: Estimate Your Tattoo Price'
const description = 'Free UK tattoo cost calculator. Pick size, detail, colour and placement to get a rough price range, then learn how to get a fair quote.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/tools/tattoo-cost-calculator` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/tools/tattoo-cost-calculator`, siteName: 'KONG Tattoo Care UK', title, description },
}

export default function Page() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Tattoo Cost Calculator UK', url: `${SITE_URL}/tools/tattoo-cost-calculator`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: 'en-GB', offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' } },
  ]
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="section post">
          <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>Cost calculator</span></nav>
          <span className="eyebrow">Free tool</span>
          <h1>Tattoo cost calculator.</h1>
          <p className="lead">A rough guide to what a tattoo might cost in the UK. It is an estimate only. Every studio and artist sets their own prices, so always ask for a quote.</p>
          <CostCalculator />
          <div className="post-body">
            <p>Want to understand the numbers? Read <Link className="under" href="/blog/how-much-does-a-tattoo-cost-uk">how much a tattoo costs in the UK</Link>, or <Link className="under" href="/blog/how-to-choose-a-tattoo-artist-uk">how to choose a tattoo artist</Link>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
