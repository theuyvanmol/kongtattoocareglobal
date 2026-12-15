'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { GALLERY } from '@/lib/gallery-data'
import { SITE_URL } from '@/lib/zs'
import '@/styles/zs-gallery.css'

const src = (slug: string, w: number) => `/media/gallery/${slug}-${w}.webp`
const N = GALLERY.length
const STEP = 360 / N

export default function ZsStreetGallery() {
  const root = useRef<HTMLElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLElement | null)[]>([])
  const st = useRef({ a: 0, v: 0, drag: false, lastX: 0, hold: false, inView: false, target: null as number | null })
  const [front, setFront] = useState(0)
  const frontRef = useRef(0)

  const paint = useCallback(() => {
    const s = st.current
    if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${s.a.toFixed(2)}deg)`
    let best = 0, bd = 999
    cards.current.forEach((c, i) => {
      if (!c) return
      let d = (((i * STEP + s.a) % 360) + 540) % 360 - 180 // -180..180, 0 = facing viewer
      const ad = Math.abs(d)
      c.style.opacity = String(Math.max(0.18, 1 - ad / 150).toFixed(2))
      if (ad < bd) { bd = ad; best = i }
    })
    if (best !== frontRef.current) { frontRef.current = best; setFront(best) }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const s = st.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = 0
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016)
      last = t
      if (s.target !== null) {
        s.a += (s.target - s.a) * Math.min(1, dt * 7)
        if (Math.abs(s.target - s.a) < 0.05) { s.a = s.target; s.target = null }
      } else if (!s.drag) {
        s.a += s.v * dt
        s.v *= Math.pow(0.04, dt) // inertia decay
        if (!still && !s.hold && Math.abs(s.v) < 4) s.a -= 7 * dt // idle spin
      }
      paint()
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      s.inView = e.isIntersecting
      cancelAnimationFrame(raf)
      if (s.inView) { last = performance.now(); raf = requestAnimationFrame(loop) }
    }, { threshold: 0.15 })
    io.observe(el)
    paint()
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [paint])

  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const s = st.current
    let id = -1, t0 = 0
    const down = (e: PointerEvent) => { id = e.pointerId; s.drag = true; s.hold = true; s.v = 0; s.target = null; s.lastX = e.clientX; t0 = e.timeStamp }
    const move = (e: PointerEvent) => {
      if (!s.drag || e.pointerId !== id) return
      const dx = e.clientX - s.lastX
      s.lastX = e.clientX
      s.a += dx * 0.32
      const dt = Math.max(1, e.timeStamp - t0); t0 = e.timeStamp
      s.v = (dx * 0.32) / (dt / 1000)
    }
    const up = () => { s.drag = false; id = -1; s.v = Math.max(-240, Math.min(240, s.v)); setTimeout(() => { s.hold = false }, 2500) }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  const go = (dir: number) => {
    const s = st.current
    s.hold = true; s.v = 0
    const base = s.target ?? s.a
    s.target = Math.round(base / STEP) * STEP - dir * STEP
    setTimeout(() => { s.hold = false }, 3500)
  }

  const goTo = (i: number) => {
    const s = st.current
    s.hold = true; s.v = 0
    s.target = -i * STEP + 360 * Math.round((s.a + i * STEP) / 360)
    setTimeout(() => { s.hold = false }, 3500)
  }

  const g = GALLERY[front]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'KONG Tattoo Care on the street in Newcastle',
    url: `${SITE_URL}/#gallery`,
    image: GALLERY.map((p) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE_URL}${src(p.slug, p.widths[p.widths.length - 1])}`,
      name: p.title,
      caption: p.caption,
      description: p.alt,
      width: p.widths[p.widths.length - 1],
      height: Math.round((p.h / p.w) * p.widths[p.widths.length - 1]),
      creditText: 'KONG Tattoo Care UK',
      creator: { '@type': 'Organization', name: 'KONG Tattoo Care UK' },
      copyrightNotice: 'KONG Tattoo Care UK',
    })),
  }

  return (
    <section className="kg" id="gallery" aria-labelledby="kg-title" aria-roledescription="carousel" ref={root}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="kg-top">
        <span className="eyebrow">Caught on camera</span>
        <h2 id="kg-title">Out on the street with KONG.</h2>
        <p>Newcastle, winter 2026. Drag the ring to spin it.</p>
      </div>
      <div className="kg-stage" ref={stage}>
        <div className="kg-ring" ref={ring}>
          {GALLERY.map((p, i) => (
            <figure
              className="kg-card"
              key={p.slug}
              ref={(n) => { cards.current[i] = n }}
              style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))`, ['--ar' as string]: `${p.w} / ${p.h}` }}
            >
              <span className="kg-label" aria-hidden="true">{p.title}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="kg-photo"
                src={src(p.slug, 480)}
                srcSet={p.widths.map((w) => `${src(p.slug, w)} ${w}w`).join(', ')}
                sizes="(max-width: 760px) 220px, 300px"
                alt={p.alt}
                width={480}
                height={Math.round((p.h / p.w) * 480)}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="kg-refl" src={src(p.slug, 480)} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} />
            </figure>
          ))}
        </div>
      </div>
      <div className="kg-foot">
        <button type="button" className="kg-arrow" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
        <div className="kg-info" aria-live="polite">
          <small>{String(front + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</small>
          <b>{g.title}</b>
          <span>{g.caption}</span>
          <div className="kg-dots">
            {GALLERY.map((p, i) => (
              <button type="button" key={p.slug} className={i === front ? 'on' : ''} onClick={() => goTo(i)} aria-label={`Show photo ${i + 1}: ${p.title}`} />
            ))}
          </div>
        </div>
        <button type="button" className="kg-arrow" onClick={() => go(1)} aria-label="Next photo">›</button>
      </div>
    </section>
  )
}
