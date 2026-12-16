import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/zs'
import HealingTracker from './HealingTracker'

const title = 'Tattoo Healing Tracker: What Stage Is My Tattoo At?'
const description = 'Free tattoo healing tracker. Enter the date you were tattooed to see which healing stage you are at today and what to do next.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/tools/tattoo-healing-tracker` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/tools/tattoo-healing-tracker`, siteName: 'KONG Tattoo Care UK', title, description },
}

export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Tattoo Healing Tracker', url: `${SITE_URL}/tools/tattoo-healing-tracker`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', inLanguage: 'en-GB', offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' } }
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="section post">
          <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>Healing tracker</span></nav>
          <span className="eyebrow">Free tool</span>
          <h1>Tattoo healing tracker.</h1>
          <p className="lead">Tell us the day you were tattooed and we will show you the stage you are probably at and what to do today. Your artist’s advice always comes first.</p>
          <HealingTracker />
          <div className="post-body">
            <p>Read the full guide to <Link className="under" href="/blog/tattoo-healing-stages-week-by-week">tattoo healing stages week by week</Link>, or the <Link className="under" href="/blog/complete-tattoo-aftercare-guide">complete aftercare guide</Link>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
