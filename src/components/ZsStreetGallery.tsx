'use client'
import { useEffect, useRef } from 'react'
import { GALLERY } from '@/lib/gallery-data'
import { SITE_URL } from '@/lib/zs'
import '@/styles/zs-gallery.css'

const src = (slug: string, w: number) => `/media/gallery/${slug}-${w}.webp`

export default function ZsStreetGallery() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const slides = Array.from(el.querySelectorAll<HTMLElement>('.kg-slide'))
    const live = new Set<HTMLElement>()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const paint = () => {
      raf = 0
      const vh = window.innerHeight
      live.forEach((s) => {
        const r = s.getBoundingClientRect()
        const p = (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)
        s.style.setProperty('--p', Math.max(-1, Math.min(1, p)).toFixed(3))
      })
    }
    const tick = () => { if (!raf && !still) raf = requestAnimationFrame(paint) }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const s = e.target as HTMLElement
          if (e.isIntersecting) { live.add(s); s.classList.add('kg-in') } else live.delete(s)
        })
        tick()
      },
      { rootMargin: '10% 0px 10% 0px' }
    )
    slides.forEach((s) => io.observe(s))
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', tick)
      window.removeEventListener('resize', tick)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'KONG Tattoo Care on the street in Newcastle',
    url: `${SITE_URL}/#gallery`,
    image: GALLERY.map((g) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE_URL}${src(g.slug, g.widths[g.widths.length - 1])}`,
      name: g.title,
      caption: g.caption,
      description: g.alt,
      width: g.widths[g.widths.length - 1],
      height: Math.round((g.h / g.w) * g.widths[g.widths.length - 1]),
      creditText: 'KONG Tattoo Care UK',
      creator: { '@type': 'Organization', name: 'KONG Tattoo Care UK' },
      copyrightNotice: 'KONG Tattoo Care UK',
    })),
  }

  return (
    <section className="kg" id="gallery" aria-labelledby="kg-title" ref={root}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="kg-head">
        <span className="eyebrow">Caught on camera</span>
        <h2 id="kg-title">Out on the street with KONG.</h2>
        <p>Newcastle, winter 2026. The team, the giveaways and the people who stopped to say hello.</p>
      </header>
      {GALLERY.map((g, i) => {
        const set = g.widths.map((w) => `${src(g.slug, w)} ${w}w`).join(', ')
        return (
          <figure className={`kg-slide${i % 2 ? ' kg-alt' : ''}`} key={g.slug} style={{ ['--ar' as string]: `${g.w} / ${g.h}` }}>
            <div className="kg-bg" style={{ backgroundImage: `url(${g.blur})` }} aria-hidden="true" />
            <div className="kg-fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src(g.slug, 828)}
                srcSet={set}
                sizes="(max-width: 760px) 100vw, 60vh"
                alt={g.alt}
                width={828}
                height={Math.round((g.h / g.w) * 828)}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="kg-cap">
              <b>{g.title}</b>
              <span>{g.caption}</span>
            </figcaption>
          </figure>
        )
      })}
    </section>
  )
}
