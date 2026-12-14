import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ZsVideoSlider from '@/components/ZsVideoSlider'
import { SITE_URL } from '@/lib/zs'

const title = 'Caught on Camera | KONG Tattoo Care UK'
const description = 'Watch KONG Tattoo Care in action: studio videos, aftercare and the UK tattoo community. Follow @kongtattoocare_uk on Instagram.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/caught-on-camera` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/caught-on-camera`, siteName: 'KONG Tattoo Care UK', title, description },
}

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <ZsVideoSlider asPage />
      </main>
      <Footer />
    </>
  )
}
