import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import '@/styles/zs.css'
import { defaultMetadata } from '@/lib/metadata'
import Tracker from '@/components/Tracker'
import CartReminder from '@/components/CartReminder'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-barlow',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata: Metadata = defaultMetadata

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
    { media: '(prefers-color-scheme: light)', color: '#f4f4f4' },
  ],
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-Q511J1G49N'
// Optional: set NEXT_PUBLIC_GTM_ID (GTM-XXXXXXX) in Vercel to load Google Tag Manager.
// When set, GA4 should be fired from inside GTM, so the direct GA4 tag below is skipped to avoid double counting.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || ''

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Preconnect to external origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://js.stripe.com" />
        {/* Google Search Console verification */}
        <meta name="google-site-verification" content="XoVJoKNy1zY6l5PgdziQ9j0e-UsXxqukNmacVJ-pgk0" />
        {/* SEO: additional meta */}
        <meta name="theme-color" content="#E61E32" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="geo.region" content="GB" />
        <meta name="geo.placename" content="United Kingdom" />
        {/* Favicons */}
        <link rel="manifest" href="/site.webmanifest" />
        {/* Keep the owner's own visits (admin area, and any browser that has opened it) out of Google Analytics */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;if(p.indexOf('/admin')===0){localStorage.setItem('kong_internal','1')}if(localStorage.getItem('kong_internal')==='1'){window['ga-disable-${GA_ID}']=true;window.__kongInternal=true}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${barlow.variable} ${barlowCondensed.variable}`}>
        <Tracker />
        <CartReminder />
        {children}

        {GTM_ID ? (
          <>
            <Script id="gtm-init" strategy="afterInteractive">{`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
            `}</Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" />
            </noscript>
          </>
        ) : (
          <>
            {/* Google Analytics */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { page_path: window.location.pathname });
            `}</Script>
          </>
        )}


        {/* Theme init — always dark, no light theme */}
        <Script id="theme-init" strategy="beforeInteractive">{`
          document.documentElement.setAttribute('data-theme', 'dark');
        `}</Script>
      </body>
    </html>
  )
}
