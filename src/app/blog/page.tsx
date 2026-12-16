import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { BLOG_POSTS } from '@/lib/blog-posts'
import { SITE_URL } from '@/lib/zs'

const title = 'UK Tattoo Guides and Aftercare Advice | KONG Journal'
const description = 'UK tattoo guides: costs, first tattoo advice, pain, laws, choosing an artist, healing stages and aftercare, from KONG Tattoo Care.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: { type: 'website', locale: 'en_GB', url: `${SITE_URL}/blog`, siteName: 'KONG Tattoo Care UK', title, description },
}

export default function BlogIndex() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'The KONG Journal',
    url: `${SITE_URL}/blog`,
    blogPost: BLOG_POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
  }
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="section">
          <span className="eyebrow">The KONG Journal</span>
          <h1>Tattoo guides and aftercare.</h1>
          <p className="lead">Straight answers on getting, healing and caring for tattoos, written for the UK. See all <Link className="under" href="/guides">guides and tools</Link>.</p>
          <div className="blog-grid">
            {BLOG_POSTS.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                <div className="blog-img">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width:850px) 100vw, 33vw" priority={i === 0} />
                </div>
                <small>{p.category} · {p.readMinutes} min read</small>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <span className="under">Read the guide</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
