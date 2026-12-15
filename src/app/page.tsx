import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ZsVideoSlider from '@/components/ZsVideoSlider'
import ZsAmbassador from '@/components/ZsAmbassador'
import ZsStreetGallery from '@/components/ZsStreetGallery'
import ZsBundlePromo from '@/components/ZsBundlePromo'
import { getProducts } from '@/lib/catalog'
import { fixLinks, SITE_URL } from '@/lib/zs'
import { HOME_A, HOME_B, PAGE_META } from '@/lib/zs-html'
import type { ShopifyProduct } from '@/lib/types'

export const revalidate = 60

const m = PAGE_META.home

export const metadata: Metadata = {
  title: { absolute: m.title },
  description: m.description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: 'KONG Tattoo Care UK',
    title: m.title,
    description: m.description,
    images: [{ url: `${SITE_URL}/media/kong-uk-glow-london-studio-campaign.webp`, width: 1774, height: 887, alt: 'KONG Glow Foam Cleanser and Tattoo Balm on a dark tattoo studio worktop' }],
  },
}

export default async function HomePage() {
  let products: ShopifyProduct[] = []
  try {
    products = await getProducts(50)
  } catch {
    products = []
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'KONG Tattoo Care UK', url: SITE_URL },
      {
        '@type': 'Organization',
        name: 'KONG Tattoo Care UK',
        url: SITE_URL,
        logo: `${SITE_URL}/media/logo.webp`,
        sameAs: ['https://www.instagram.com/kongtattoocare_uk/', 'https://www.tiktok.com/@kongtattoocareuk'],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />
      <main id="main" className="zs">
        <div dangerouslySetInnerHTML={{ __html: fixLinks(HOME_A.slice(0, HOME_A.indexOf('<section class="section product-feature" id="best-sellers"')), products) }} />
        <ZsBundlePromo />
        <div dangerouslySetInnerHTML={{ __html: fixLinks(HOME_A.slice(HOME_A.indexOf('<section class="section product-feature" id="best-sellers"')), products) }} />
        <ZsVideoSlider />
        <ZsAmbassador />
        <ZsStreetGallery />
        <div dangerouslySetInnerHTML={{ __html: fixLinks(HOME_B, products) }} />
      </main>
      <Footer />
    </>
  )
}
