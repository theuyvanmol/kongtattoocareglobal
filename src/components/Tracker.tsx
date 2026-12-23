'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

function getVisitorId(): string {
  try {
    const key = 'kg_v'
    let id = sessionStorage.getItem(key)
    if (!id) {
      const arr = new Uint8Array(12)
      crypto.getRandomValues(arr)
      id = Array.from(arr).map(b => b.toString(36)).join('')
      sessionStorage.setItem(key, id)
    }
    return id
  } catch {
    return Math.random().toString(36).slice(2)
  }
}

function send(p: string, beat = false) {
  if ((window as unknown as { __kongInternal?: boolean }).__kongInternal || p.startsWith('/admin')) return
  const v = getVisitorId()
  const r = document.referrer || undefined
  let u: string | undefined
  try { const q = new URLSearchParams(location.search); u = q.get('utm_source') || (q.get('gclid') ? 'google-ads' : undefined) || undefined } catch { /* ignore */ }
  const payload = JSON.stringify({ v, p, r, beat, u })
  // Use fetch with keepalive — more reliable than sendBeacon for JSON
  fetch('/api/t', {
    method: 'POST',
    body: payload,
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
  }).catch(() => {})
}

function sendCart(pathname: string) {
  if ((window as unknown as { __kongInternal?: boolean }).__kongInternal || pathname.startsWith('/admin')) return
  try {
    const cart: { title?: string; qty?: number; price?: string }[] = JSON.parse(localStorage.getItem('kong-cart-v2') || '[]')
    const items = cart.map(i => `${(i.title || 'Item').slice(0, 40)} x${i.qty || 1}`).join(', ').slice(0, 240)
    const value = cart.reduce((t, i) => t + (parseFloat(i.price || '0') || 0) * (i.qty || 1), 0)
    localStorage.setItem('kong-cart-at', String(Date.now()))
    fetch('/api/t', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ v: getVisitorId(), p: pathname, cart: items, cv: Math.round(value * 100) / 100 }) }).catch(() => {})
  } catch { /* ignore */ }
}

export default function Tracker() {
  const pathname = usePathname()
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    send(pathname)
    if (timer.current) clearInterval(timer.current)
    timer.current = setInterval(() => send(pathname, true), 60_000)
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [pathname])

  useEffect(() => {
    const h = () => sendCart(pathname)
    window.addEventListener('kong:cart-updated', h)
    return () => window.removeEventListener('kong:cart-updated', h)
  }, [pathname])

  return null
}
