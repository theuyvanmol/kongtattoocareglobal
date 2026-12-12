import { getProducts } from '@/lib/shopify'
import CheckoutClient from './CheckoutClient'

export const revalidate = 60

export interface UpsellItem {
  variantId: string
  productId: string
  handle: string
  title: string
  variantTitle: string
  price: number
  image?: string
}

export default async function CheckoutPage() {
  let upsells: UpsellItem[] = []
  try {
    const products = await getProducts(50)
    upsells = products.flatMap((p) => {
      const v = p.variants.edges[0]?.node
      if (!v || !v.availableForSale) return []
      const price = parseFloat(v.price?.amount || p.priceRange.minVariantPrice.amount)
      if (!price || price > 25) return []
      return [{ variantId: v.id, productId: p.id, handle: p.handle, title: p.title, variantTitle: v.title, price, image: p.images.edges[0]?.node.url }]
    })
  } catch {
    upsells = []
  }
  return <CheckoutClient upsells={upsells} />
}
