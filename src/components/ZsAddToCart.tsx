'use client'
import { useState } from 'react'
import type { CartItem, ShopifyProduct } from '@/lib/types'

interface Variant {
  id: string
  title: string
  priceV2?: { amount: string }
  price?: { amount: string }
  availableForSale: boolean
}

function getCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem('kong-cart-v2') || '[]')
  } catch {
    return []
  }
}

function saveCart(c: CartItem[]) {
  try {
    localStorage.setItem('kong-cart-v2', JSON.stringify(c))
    window.dispatchEvent(new Event('kong:cart-updated'))
  } catch {
    /* storage unavailable */
  }
}

// Same cart storage and item shape as the original AddToCartButton, so checkout and the bundle discount work unchanged.
export default function ZsAddToCart({ product, variants }: { product: ShopifyProduct; variants: Variant[] }) {
  const [selected, setSelected] = useState(variants[0]?.id || '')
  const [added, setAdded] = useState(false)

  const variant = variants.find((v) => v.id === selected) || variants[0]
  const price = variant?.priceV2?.amount || variant?.price?.amount || product.priceRange.minVariantPrice.amount
  const image = product.images.edges[0]?.node.url

  const addToCart = () => {
    if (!variant) return
    const cart = getCart()
    const existing = cart.findIndex((i) => i.variantId === variant.id)
    if (existing > -1) {
      cart[existing].qty++
    } else {
      cart.push({
        variantId: variant.id,
        productId: product.id,
        title: product.title,
        variantTitle: variant.title,
        price,
        qty: 1,
        image,
        handle: product.handle,
      })
    }
    saveCart(cart)
    const w = window as unknown as { ShopifyAnalytics?: { trackAddToCart: (d: { name: string; price: number; qty: number }) => void } }
    if (w.ShopifyAnalytics) {
      w.ShopifyAnalytics.trackAddToCart({ name: product.title, price: parseFloat(price), qty: 1 })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
    window.dispatchEvent(new Event('kong:cart-open'))
  }

  return (
    <div className="buybox">
      {variants.length > 1 && (
        <div className="variants" role="group" aria-label="Choose a size or variant">
          {variants.map((v) => (
            <button key={v.id} type="button" disabled={!v.availableForSale} aria-pressed={selected === v.id} onClick={() => setSelected(v.id)}>
              {v.title}
            </button>
          ))}
        </div>
      )}
      <button type="button" className="button solid" onClick={addToCart} disabled={!variant?.availableForSale} aria-live="polite">
        {added ? 'Added to cart' : !variant?.availableForSale ? 'Out of stock' : 'Add to cart'}
      </button>
      <a className="button" href="/checkout">Go to checkout</a>
    </div>
  )
}
