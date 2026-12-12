'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

export interface ShopItem {
  handle: string
  title: string
  size: string
  cat: string
  tone: string
  image: string
  alt: string
  price: string
}

const FILTERS = ['All', 'Glow', 'Renew', 'Defend', 'Numb', 'Expert']

function readFilter(): string {
  const params = new URLSearchParams(window.location.search)
  const raw = (params.get('collection') || params.get('c') || 'All').toLowerCase()
  return FILTERS.find((f) => f.toLowerCase() === raw) || 'All'
}

export default function ZsShop({ items }: { items: ShopItem[] }) {
  const [current, setCurrent] = useState('All')

  useEffect(() => {
    setCurrent(readFilter())
    const onPop = () => setCurrent(readFilter())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const choose = (f: string) => {
    setCurrent(f)
    const url = new URL(window.location.href)
    url.searchParams.delete('c')
    if (f === 'All') url.searchParams.delete('collection')
    else url.searchParams.set('collection', f)
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <div className="filters" role="group" aria-label="Collections">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="filter" aria-pressed={current === f} onClick={() => choose(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid">
        {items.map((it) => (
          <Link
            key={it.handle}
            className="tile"
            href={`/products/${it.handle}`}
            hidden={current !== 'All' && it.cat !== current}
            style={{ '--tone': it.tone } as CSSProperties}
          >
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.image} width={1024} height={1024} alt={it.alt} loading="lazy" />
            </div>
            <p className="eyebrow">{it.cat}</p>
            <h3>{it.title}</h3>
            <small>{it.size}{it.price ? ` · ${it.price}` : ''}</small>
          </Link>
        ))}
      </div>
    </>
  )
}
