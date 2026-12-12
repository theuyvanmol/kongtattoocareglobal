'use client'
import { useRef, useState } from 'react'

interface Reel {
  src: string
  poster: string
  title: string
  vertical: boolean
}

const REELS: Reel[] = [
  { src: '/videos/kong-ig-1.mp4', poster: '/videos/kong-ig-1.jpg', title: 'KONG on Instagram: in the studio', vertical: true },
  { src: '/videos/kong-ig-2.mp4', poster: '/videos/kong-ig-2.jpg', title: 'KONG on Instagram: behind the chair', vertical: false },
  { src: '/videos/kong-ig-3.mp4', poster: '/videos/kong-ig-3.jpg', title: 'KONG on Instagram: quick look', vertical: false },
  { src: '/media/kong-uk-studio-campaign-edit.mp4', poster: '/media/kong-uk-renew-manchester-studio-campaign.webp', title: 'KONG UK campaign film', vertical: false },
]

export default function ZsVideoSlider({ asPage = false }: { asPage?: boolean }) {
  const track = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState<number | null>(null)

  const scrollBy = (dir: number) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: 'smooth' })
  }

  const play = (i: number) => setPlaying(i)

  const Heading = asPage ? 'h1' : 'h2'

  return (
    <section className="section" id="camera" aria-labelledby="camera-title">
      <div className="heading">
        <div>
          <span className="eyebrow">KONG on Instagram</span>
          <Heading id="camera-title">Caught on Camera{asPage ? '' : '.'}</Heading>
          {asPage && <p className="lead">Watch KONG in action: studio sessions, aftercare and the people who wear their ink with pride.</p>}
        </div>
        <a className="under" href="https://www.instagram.com/kongtattoocare_uk/" target="_blank" rel="noopener noreferrer">
          Follow @kongtattoocare
        </a>
      </div>
      <div className="reel">
        <div className="reel-track" ref={track} role="region" aria-label="KONG videos, swipe to see more" tabIndex={0}>
          {REELS.map((r, i) => (
            <div key={r.src} className={`reel-item ${r.vertical ? 'v' : 'h'}`}>
              {playing === i ? (
                <video
                  src={r.src}
                  poster={r.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  aria-label={r.title}
                />
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="poster" src={r.poster} alt={r.title} loading="lazy" />
                  <button type="button" className="reel-play" onClick={() => play(i)} aria-label={`Play video: ${r.title}`}>
                    <span aria-hidden="true">▶</span>
                  </button>
                  <div className="reel-cap">{r.title}</div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="reel-ctrl">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous videos">←</button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next videos">→</button>
        </div>
      </div>
    </section>
  )
}
