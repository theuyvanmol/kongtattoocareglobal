import { permanentRedirect } from 'next/navigation'

// The shop now lives at /shop. Old links (including ?c=numb filters) are kept working.
export default function ShopAllRedirect({ searchParams }: { searchParams: { c?: string } }) {
  const c = searchParams.c
  permanentRedirect(c && c !== 'all' ? `/shop?collection=${encodeURIComponent(c)}` : '/shop')
}
