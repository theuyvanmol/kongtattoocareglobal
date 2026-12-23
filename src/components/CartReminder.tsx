'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

// Gentle on-site reminder for people who left items in their cart. No email, no tracking of who they are.
export default function CartReminder() {
  const pathname = usePathname()
  const [info, setInfo] = useState<{ n: number; total: number } | null>(null)

  useEffect(() => {
    setInfo(null)
    if (/^\/(checkout|success|admin|login|account)/.test(pathname)) return
    let timer: ReturnType<typeof setTimeout> | undefined
    try {
      if (sessionStorage.getItem('kong-cart-nudge') === '1') return
      const cart: { qty?: number; price?: string }[] = JSON.parse(localStorage.getItem('kong-cart-v2') || '[]')
      const n = cart.reduce((t, i) => t + (i.qty || 1), 0)
      if (!n) return
      const total = cart.reduce((t, i) => t + (parseFloat(i.price || '0') || 0) * (i.qty || 1), 0)
      const at = Number(localStorage.getItem('kong-cart-at') || 0)
      const returning = !at || Date.now() - at > 30 * 60 * 1000
      // Returning visitors see it after a short pause; others after a few quiet minutes.
      timer = setTimeout(() => {
        try { if (sessionStorage.getItem('kong-cart-nudge') === '1') return } catch { /* ignore */ }
        setInfo({ n, total })
      }, returning ? 6000 : 4 * 60 * 1000)
    } catch { /* storage unavailable */ }
    return () => { if (timer) clearTimeout(timer) }
  }, [pathname])

  if (!info) return null
  const dismiss = () => { try { sessionStorage.setItem('kong-cart-nudge', '1') } catch { /* ignore */ } setInfo(null) }
  const left = Math.max(0, 50 - info.total)
  return (
    <div role="status" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 60, display: 'flex', justifyContent: 'center', padding: '0 12px calc(12px + env(safe-area-inset-bottom, 0px))', pointerEvents: 'none' }}>
      <div style={{ pointerEvents: 'auto', maxWidth: 560, width: '100%', background: '#0e0e11', color: '#fff', border: '1px solid #baff39', borderRadius: 14, padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'center', boxShadow: '0 8px 30px rgba(0,0,0,.45)' }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1.35 }}>
          <b>You left {info.n === 1 ? 'an item' : `${info.n} items`} in your cart.</b>
          <div style={{ color: '#c9c9d1', fontSize: 13 }}>{left > 0 ? `Add £${left.toFixed(2)} more for free UK delivery.` : 'You have free UK delivery.'}</div>
        </div>
        <a href="/checkout" style={{ background: '#baff39', color: '#0e0e11', fontWeight: 700, borderRadius: 10, padding: '10px 14px', textDecoration: 'none', whiteSpace: 'nowrap', fontSize: 14 }}>Checkout</a>
        <button onClick={dismiss} aria-label="Dismiss" style={{ background: 'none', border: 0, color: '#9a9aa3', fontSize: 22, lineHeight: 1, cursor: 'pointer', padding: 4 }}>×</button>
      </div>
    </div>
  )
}
