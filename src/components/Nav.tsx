'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ZsEffects from './ZsEffects'

const LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/care-by-stage', label: 'Care by Stage' },
  { href: '/caught-on-camera', label: 'Caught on Camera' },
  { href: '/archive', label: 'KONG Archive' },
  { href: '/artists', label: 'KONG Artists' },
  { href: '/blog', label: 'Journal' },
]

// `active` is kept so existing pages that pass it keep compiling.
export default function Nav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)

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
          <button
            type="button"
            className="menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
          <nav className={`navlinks${open ? ' open' : ''}`} id="navigation" aria-label="Main navigation">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active === l.href ? 'page' : undefined}>
                {l.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} aria-current={active === '/login' ? 'page' : undefined}>
              Customer login
            </Link>
            <Link href="/admin-login" onClick={() => setOpen(false)} rel="nofollow">
              Team login
            </Link>
            <Link className="nav-cart" href="/checkout" onClick={() => setOpen(false)} aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}>
              Cart {count > 0 && <b>{count}</b>}
            </Link>
          </nav>
        </div>
      </header>
    </div>
  )
}
