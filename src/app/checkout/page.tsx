'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { CartItem } from '@/lib/types'

function getCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem('kong-cart-v2') || '[]') } catch { return [] }
}
function saveCart(c: CartItem[]) {
  try {
    localStorage.setItem('kong-cart-v2', JSON.stringify(c))
    window.dispatchEvent(new Event('kong:cart-updated'))
  } catch {}
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(() => setCart(getCart()), [])
  useEffect(() => { refresh() }, [refresh])

  const subtotal = cart.reduce((s, i) => s + parseFloat(i.price) * i.qty, 0)
  const freeShipping = subtotal >= 35
  const shipping = freeShipping ? 0 : 4.99
  const total = subtotal + shipping

  const update = (id: string, delta: number) => {
    const updated = cart.map(i => i.variantId === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0)
    saveCart(updated); setCart(updated)
  }

  const handleCheckout = async () => {
    if (cart.length === 0) return
    setLoading(true); setError('')
    try {
      // Auto-detect bundle: if cart has 7+ items matching bundle keywords, apply 20% discount
      const BUNDLE_KEYWORDS = ['rapid', 'numbing', 'tattoo butter', '150g', 'balm', 'relief', 'sealant', 'foam cleanser', 'foam', 'suncream', 'sunscreen', 'spf']
      const totalItems = cart.reduce((s, i) => s + i.qty, 0)
      const isBundle = totalItems >= 8 && cart.length >= 7 && cart.every(item =>
        BUNDLE_KEYWORDS.some(k => item.title.toLowerCase().includes(k))
      )
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, isBundle }),
      })
      const d = await res.json()
      if (d.url) {
        // Track Shopify
        if (typeof window !== 'undefined' && (window as any).ShopifyAnalytics) {
          (window as any).ShopifyAnalytics.trackCheckoutStart({ total, count: cart.length, items: cart })
        }
        window.location.href = d.url
      } else {
        setError(d.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <section className="section cart-page" aria-labelledby="cart-title">
          <span className="eyebrow">Your order</span>
          <h1 id="cart-title">Cart</h1>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <p className="lead">Your cart is empty.</p>
              <a href="/shop" className="button solid">Start shopping</a>
              <a href="/bundle" className="button">See the full bundle, 20% off</a>
            </div>
          ) : (
            <div className="cart-grid">
              <ul className="cart-list" aria-label="Items in your cart">
                {cart.map(item => (
                  <li key={item.variantId} className="cart-item">
                    <div className="cart-thumb">
                      {item.image && <Image src={item.image} alt={item.title} fill className="object-cover" sizes="96px" />}
                    </div>
                    <div className="cart-info">
                      <a href={`/products/${item.handle}`} className="cart-title">{item.title}</a>
                      {item.variantTitle !== 'Default Title' && <small>{item.variantTitle}</small>}
                      <div className="cart-row">
                        <div className="qty" role="group" aria-label={`Quantity for ${item.title}`}>
                          <button type="button" onClick={() => update(item.variantId, -1)} aria-label={`Remove one ${item.title}`}>−</button>
                          <span aria-live="polite">{item.qty}</span>
                          <button type="button" onClick={() => update(item.variantId, 1)} aria-label={`Add one ${item.title}`}>+</button>
                        </div>
                        <strong>£{(parseFloat(item.price) * item.qty).toFixed(2)}</strong>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="cart-summary" aria-labelledby="summary-title">
                <h2 id="summary-title">Order summary</h2>
                <dl>
                  <div><dt>Subtotal</dt><dd>£{subtotal.toFixed(2)}</dd></div>
                  <div><dt>Shipping</dt><dd className={freeShipping ? 'free' : ''}>{freeShipping ? 'FREE' : `£${shipping.toFixed(2)}`}</dd></div>
                </dl>
                {!freeShipping && <p className="cart-note">Add £{(35 - subtotal).toFixed(2)} more for free UK delivery.</p>}
                <p className="cart-total"><span>Total</span><strong>£{total.toFixed(2)}</strong></p>
                <p className="cart-note">Discount codes, including the 20% full bundle offer, are applied at checkout.</p>
                {error && <p className="cart-error" role="alert">{error}</p>}
                <button type="button" onClick={handleCheckout} disabled={loading} className="button solid cart-pay">
                  {loading ? 'Processing…' : 'Proceed to checkout'}
                </button>
                <p className="cart-fine">Secure checkout. You will be redirected to complete payment.</p>
                <p className="cart-pay-methods">Visa · Mastercard · Amex · Apple Pay · Google Pay · Klarna · Revolut Pay</p>
                <p className="cart-fine">Secure · SSL encrypted · 30-day returns</p>
              </aside>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
