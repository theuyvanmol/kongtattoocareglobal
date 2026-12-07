'use client'
import { useState } from 'react'
import { CartItem } from '@/lib/types'

interface BundleProduct {
  variantId: string
  productId: string
  title: string
  variantTitle: string
  price: string
  image: string
  handle: string
  cartQty?: number
}

function getCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem('kong-cart-v2') || '[]') } catch { return [] }
}
function saveCart(c: CartItem[]) {
  try {
    localStorage.setItem('kong-cart-v2', JSON.stringify(c))
    window.dispatchEvent(new Event('kong:cart-updated'))
  } catch {}
}

export default function AddBundleButton({ bundleProducts, bundlePrice }: { bundleProducts: BundleProduct[], bundlePrice: number }) {
  const [state, setState] = useState<'idle' | 'added' | 'loading'>('idle')

  const addBundle = () => {
    if (bundleProducts.length === 0) return
    setState('loading')
    const cart = getCart()

    bundleProducts.forEach(bp => {
      const addQty = bp.cartQty || 1
      const existing = cart.findIndex(i => i.variantId === bp.variantId)
      if (existing > -1) {
        cart[existing].qty += addQty
      } else {
        cart.push({
          variantId: bp.variantId,
          productId: bp.productId,
          title: bp.title,
          variantTitle: bp.variantTitle,
          price: bp.price,
          qty: addQty,
          image: bp.image,
          handle: bp.handle,
        })
      }
    })

    saveCart(cart)
    setTimeout(() => setState('added'), 300)
    setTimeout(() => setState('idle'), 3000)
  }

  const goToCheckout = async () => {
    // Go straight to Stripe checkout with 20% bundle discount applied
    const cart = getCart()
    if (cart.length === 0) { window.location.href = '/checkout'; return }
    setState('loading')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, isBundle: true }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        window.location.href = '/checkout'
      }
    } catch (_e) {
      window.location.href = '/checkout'
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
      {state === 'added' ? (
        <>
          <button
            onClick={goToCheckout}
            style={{
              width: '100%', maxWidth: 480, padding: '20px 40px',
              background: 'var(--lime)', color: '#0a0a0a',
              fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900,
              fontSize: 20, letterSpacing: '.08em', textTransform: 'uppercase',
              border: 'none', borderRadius: 10, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            All 7 Added — Go to Checkout →
          </button>
          <p style={{ fontSize: 12, color: 'var(--fg-50)' }}>All 7 products added to your cart</p>
        </>
      ) : (
        <>
          <button
            onClick={addBundle}
            disabled={state === 'loading' || bundleProducts.length === 0}
            style={{
              width: '100%', maxWidth: 480, padding: '20px 40px',
              background: bundleProducts.length === 0 ? 'var(--rule)' : 'var(--red)', color: '#fff',
              fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900,
              fontSize: 20, letterSpacing: '.08em', textTransform: 'uppercase',
              border: 'none', borderRadius: 10, cursor: bundleProducts.length === 0 ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              transition: 'transform .2s, opacity .2s',
              opacity: state === 'loading' ? .7 : 1,
            }}
          >
            {state === 'loading' ? (
              <>Adding…</>
            ) : bundleProducts.length === 0 ? (
              <>Bundle Coming Soon</>
            ) : (
              <>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Add Full Bundle to Cart — 20% Off
              </>
            )}
          </button>
          {bundlePrice > 0 && (
            <p style={{ fontSize: 13, color: 'var(--fg-50)' }}>
              Bundle total: <strong style={{ color: 'var(--lime)' }}>£{bundlePrice.toFixed(2)}</strong>
              {' '}· Free UK shipping
            </p>
          )}
        </>
      )}
    </div>
  )
}
