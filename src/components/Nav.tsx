'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ZsEffects from './ZsEffects'

const SHOP_LINKS = [
  { href: '/shop', label: 'All products', sub: 'Every KONG essential' },
  { href: '/best-sellers', label: 'Best sellers', sub: 'What artists reorder' },
  { href: '/artist-favourites', label: 'Artist favourites', sub: 'Picked by the team' },
  { href: '/care-by-stage', label: 'Care by stage', sub: 'Before, during, after' },
  { href: '/bundle', label: 'Full bundle', sub: 'Save 20%' },
]
const LINKS = [
  { href: '/caught-on-camera', label: 'Caught on Camera' },
  { href: '/archive', label: 'KONG Archive' },
  { href: '/artists', label: 'KONG Artists' },
  { href: '/blog', label: 'Journal' },
]

// `active` is kept so existing pages that pass it keep compiling.
export default function Nav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  const [shopOpen, setShopOpen] = useState(false)
  const [acctOpen, setAcctOpen] = useState(false)
  const close = () => { setOpen(false); setShopOpen(false); setAcctOpen(false) }

  useEffect(() => {
    const update = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('kong-cart-v2') || '[]')
        setCount(cart.reduce((n: number, x: { qty?: number }) => n + (x.qty || 1), 0))
      } catch {
        setCount(0)
      }
    }
    update()
    window.addEventListener('kong:cart-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('kong:cart-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return (
    <div className="zs zs-nav">
      <ZsEffects />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announce">
        Free UK delivery over £50 · Use code KONG10 for 10% off ·{' '}
        <Link href="/bundle" style={{ textDecoration: 'underline' }}>Full bundle 20% off</Link>
      </div>
      <header>
        <div className="nav">
          <Link className="brand" href="/" aria-label="KONG Tattoo Care, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/logo.webp" alt="KONG Tattoo Care" width={90} height={43} />
            <span>UK</span>
          </Link>
          <nav className={`navlinks${open ? ' open' : ''}`} id="navigation" aria-label="Main navigation">
            <div className={`dd${shopOpen ? ' on' : ''}`}>
              <button type="button" className="dd-btn" aria-expanded={shopOpen} aria-haspopup="true" onClick={() => { setShopOpen(!shopOpen); setAcctOpen(false) }}>
                Shop <span aria-hidden="true" className="caret" />
              </button>
              <div className="dd-menu" role="menu">
                {SHOP_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} role="menuitem" onClick={close}>
                    <strong>{l.label}</strong>
                    <small>{l.sub}</small>
                  </Link>
                ))}
              </div>
            </div>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} aria-current={active === l.href ? 'page' : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="nav-tools">
            <div className={`dd acct${acctOpen ? ' on' : ''}`}>
              <button type="button" className="icon-btn" aria-label="Account" aria-expanded={acctOpen} aria-haspopup="true" onClick={() => { setAcctOpen(!acctOpen); setShopOpen(false) }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>
              </button>
              <div className="dd-menu right" role="menu">
                <Link href="/login" role="menuitem" onClick={close}><strong>Sign in</strong><small>Track orders and vouchers</small></Link>
                <Link href="/login?mode=signup" role="menuitem" onClick={close}><strong>Create account</strong><small>Free, takes 30 seconds</small></Link>
              </div>
            </div>
            <Link className="icon-btn nav-cart" href="/checkout" onClick={close} aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              {count > 0 && <b>{count}</b>}
            </Link>
            <button type="button" className="menu" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>
    </div>
  )
}
