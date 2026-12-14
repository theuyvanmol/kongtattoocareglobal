import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ZsAmbassador from '@/components/ZsAmbassador'
import { SITE_URL } from '@/lib/zs'

const title = 'KONG Tattoo Artists: Ambassadors and Studio Partners UK'
const description = 'Meet the UK tattoo artists who trust KONG Tattoo Care, starting with ambassador Dale Nathan. Use code DNTKONG10 for 10% off.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/artists` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/artists`, siteName: 'KONG Tattoo Care UK', title, description, images: [{ url: `${SITE_URL}/assets/img/real-tattoo-studio-1.jpg` }] },
}

export default function ArtistsPage() {
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'KONG Tattoo Artists',
      url: `${SITE_URL}/artists`,
      description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Dale Nathan',
      jobTitle: 'Tattoo artist and KONG ambassador',
      sameAs: ['https://www.instagram.com/dalenathantattoo'],
      image: `${SITE_URL}/assets/img/real-tattoo-studio-1.jpg`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Artists', item: `${SITE_URL}/artists` },
      ],
    },
  ]
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="section">
          <span className="eyebrow">KONG artists</span>
          <h1>The artists behind the ink.</h1>
          <p className="lead">Tattoo artists who use and recommend KONG in the studio. More artists are joining soon.</p>
        </section>
        <ZsAmbassador />
        <section className="section">
          <h2>Are you a tattoo artist?</h2>
          <p className="lead">Want to work with KONG? Message us on Instagram and tell us about your studio.</p>
          <a className="button" href="https://www.instagram.com/kongtattoocare_uk/" target="_blank" rel="noopener noreferrer">Message KONG on Instagram</a>
          <p className="lead"><Link className="under" href="/shop">Shop KONG aftercare</Link></p>
        </section>
      </main>
      <Footer />
    </>
  )
}
