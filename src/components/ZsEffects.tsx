'use client'
import { useEffect } from 'react'

const REVEAL =
  '.zs .heading, .zs .tile, .zs .stage > div, .zs .stage-panel, .zs .archive button, .zs .reel-item, .zs .amb > div, ' +
  '.zs .detail > div, .zs .product-copy > *, .zs .filters, .zs .collection-promo, .zs .hero .copy > *, ' +
  '.zs .film, .zs .product-related h2, .zs .crumb'

interface Layer {
  el: HTMLElement
  img: HTMLElement | null
  copy: HTMLElement | null
  kind: 'layer' | 'photo'
}

// Full-page scroll motion: parallax on hero/banner/promo images, drifting photos, counter-moving copy,
// and staggered reveal on every section. Also the care-by-stage tabs and archive lightbox.
// Disabled automatically for visitors who ask their device for reduced motion.
export default function ZsEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = []
    const root = document.documentElement

    // ---- tabs + lightbox (work with or without motion) ----
    document.querySelectorAll<HTMLElement>('[data-stage]').forEach((button) => {
      const onClick = () => {
        document.querySelectorAll<HTMLElement>('[data-stage]').forEach((stage) => {
          const current = stage === button
          stage.setAttribute('aria-pressed', String(current))
          const panel = document.getElementById(stage.dataset.stage || '')
          if (panel) panel.hidden = !current
        })
      }
      button.addEventListener('click', onClick)
      cleanups.push(() => button.removeEventListener('click', onClick))
    })

    const dialog = document.querySelector<HTMLDialogElement>('#archive-dialog')
    document.querySelectorAll<HTMLElement>('[data-archive]').forEach((button) => {
      const onClick = () => {
        const source = button.querySelector('img')
        const image = dialog?.querySelector('img')
        if (!source || !image || !dialog) return
        image.src = source.src
        image.alt = source.alt
        dialog.showModal()
      }
      button.addEventListener('click', onClick)
      cleanups.push(() => button.removeEventListener('click', onClick))
    })

    // ---- motion ----
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!reduce.matches && 'IntersectionObserver' in window) {
      root.classList.add('zs-motion')
      const layers: Layer[] = []
      const seen = new WeakSet<Element>()
      const active = new Set<Layer>()
      let frame = 0

      const update = () => {
        frame = 0
        const vh = window.innerHeight
        const wide = window.innerWidth > 850
        active.forEach((l) => {
          const b = l.el.getBoundingClientRect()
          const p = Math.max(-1, Math.min(1, (b.top + b.height / 2 - vh / 2) / (vh / 2 + b.height / 2)))
          if (l.kind === 'layer') {
            const r = b.height * (wide ? 0.1 : 0.07)
            if (l.img) l.img.style.transform = `translate3d(0,${(p * r).toFixed(1)}px,0) scale(${wide ? 1.24 : 1.18})`
            if (l.copy) {
              const fade = l.el.classList.contains('hero') ? 1 - Math.max(0, -p - 0.15) * 1.15 : 1
              l.copy.style.transform = `translate3d(0,${(-p * r * 0.55).toFixed(1)}px,0)`
              l.copy.style.opacity = String(Math.max(0, Math.min(1, fade)))
            }
          } else if (l.img) {
            const r = b.height * 0.07
            l.img.style.transform = `translate3d(0,${(p * r).toFixed(1)}px,0) scale(1.16)`
          }
        })
      }
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update)
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            const l = layers.find((x) => x.el === target)
            if (!l) return
            if (isIntersecting) active.add(l)
            else active.delete(l)
          })
          schedule()
        },
        { rootMargin: '15% 0px' },
      )

      const rv = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return
            target.classList.add('in')
            rv.unobserve(target)
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      )

      const scan = () => {
        document.querySelectorAll<HTMLElement>('.zs .hero, .zs .banner, .zs .collection-promo').forEach((el) => {
          if (seen.has(el)) return
          seen.add(el)
          const img = el.querySelector<HTMLElement>(':scope > img')
          const copy = el.querySelector<HTMLElement>('.copy, .collection-promo__copy')
          if (img) img.style.transition = 'none'
          if (img) img.style.willChange = 'transform'
          const l: Layer = { el, img, copy, kind: 'layer' }
          layers.push(l)
          io.observe(el)
        })
        document.querySelectorAll<HTMLElement>('.zs .tile .photo, .zs .amb-photo, .zs .product-gallery figure').forEach((el) => {
          if (seen.has(el)) return
          seen.add(el)
          const img = el.querySelector<HTMLElement>('img')
          if (img) {
            img.style.transition = 'none'
            img.style.willChange = 'transform'
          }
          layers.push({ el, img, copy: null, kind: 'photo' })
          io.observe(el)
        })
        const groups = new Map<Element, number>()
        document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
          if (seen.has(el)) return
          seen.add(el)
          const parent = el.parentElement as Element
          const idx = groups.get(parent) ?? 0
          groups.set(parent, idx + 1)
          el.setAttribute('data-rv', '')
          el.style.setProperty('--d', `${Math.min(idx, 5) * 0.09}s`)
          rv.observe(el)
        })
        schedule()
      }

      scan()
      const t1 = window.setTimeout(scan, 400)
      const t2 = window.setTimeout(scan, 1400)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule, { passive: true })

      cleanups.push(() => {
        window.clearTimeout(t1)
        window.clearTimeout(t2)
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
        io.disconnect()
        rv.disconnect()
        if (frame) cancelAnimationFrame(frame)
        root.classList.remove('zs-motion')
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return null
}
