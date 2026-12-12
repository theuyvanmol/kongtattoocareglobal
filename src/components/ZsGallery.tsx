'use client'
import { useState } from 'react'

export interface GalleryImage {
  src: string
  alt: string
  label: string
}

export default function ZsGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0)
  const active = images[index] || images[0]
  if (!active) return null
  return (
    <div className="product-gallery">
      {images.length > 1 && (
        <div className="thumbs" aria-label="Product views">
          {images.map((img, i) => (
            <button key={img.src} type="button" title={img.label} aria-label={img.label} aria-pressed={i === index} onClick={() => setIndex(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} width={1024} height={1024} alt="" loading="lazy" />
              <span>{img.label}</span>
            </button>
          ))}
        </div>
      )}
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="gallery-main" width={1024} height={1024} src={active.src} alt={active.alt} />
        <figcaption className="gallery-caption">
          <span aria-live="polite">{active.label}</span>
          <a className="under" href={active.src} target="_blank" rel="noopener noreferrer">Open full size</a>
        </figcaption>
      </figure>
    </div>
  )
}
