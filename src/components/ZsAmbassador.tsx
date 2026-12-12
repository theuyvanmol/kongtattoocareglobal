'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function ZsAmbassador() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText('DNTKONG10')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section" id="artist" aria-labelledby="artist-title">
      <div className="amb">
        <div className="amb-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/real-tattoo-studio-1.jpg" alt="Dale Nathan, KONG ambassador, tattooing in his UK studio" width={800} height={1000} loading="lazy" />
        </div>
        <div>
          <span className="eyebrow">Artist feature</span>
          <h2 id="artist-title">Dale Nathan Tattoo.</h2>
          <blockquote>
            “KONG keeps my clients’ ink looking fresh longer. It’s the only aftercare I trust in my studio.”
          </blockquote>
          <p className="lead">KONG ambassador and award-winning UK tattoo artist.</p>
          <div className="code-chip">
            <div>
              <small>Exclusive discount</small>
              <b>DNTKONG10</b>
            </div>
            <small>
              <strong>10% off your order</strong>
              Add the code at checkout
            </small>
            <button type="button" className="button" onClick={copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="button solid" href="/shop">Shop with Dale’s code</Link>
            <a className="button" href="https://www.instagram.com/dalenathantattoo" target="_blank" rel="noopener noreferrer">Follow Dale</a>
          </div>
        </div>
      </div>
    </section>
  )
}
