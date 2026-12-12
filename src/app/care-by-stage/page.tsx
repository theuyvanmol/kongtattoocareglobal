import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getProducts } from '@/lib/shopify'
import { fixLinks, SITE_URL } from '@/lib/zs'
import { PAGE_careByStage, PAGE_META } from '@/lib/zs-html'
import type { ShopifyProduct } from '@/lib/types'

export const revalidate = 60

const m = PAGE_META.careByStage

export const metadata: Metadata = {
  title: { absolute: m.title },
  description: m.description,
  alternates: { canonical: `${SITE_URL}/care-by-stage` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/care-by-stage`, siteName: 'KONG Tattoo Care UK', title: m.title, description: m.description },
}

export default async function Page() {
  let products: ShopifyProduct[] = []
  try {
    products = await getProducts(50)
  } catch {
    products = []
  }
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone" dangerouslySetInnerHTML={{ __html: fixLinks(PAGE_careByStage, products) }} />
      <Footer />
    </>
  )
}
