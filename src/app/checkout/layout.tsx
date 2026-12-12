import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Your Cart',
  description: 'Review your KONG Tattoo Care order and check out securely. Free UK delivery over £50.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.kongtattoocareglobal.com/checkout' },
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children
}
