import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { BLOG_POSTS, BLOG_AUTHOR, getPost } from '@/lib/blog-posts'
import { SITE_URL } from '@/lib/zs'

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug)
  if (!p) return {}
  const url = `${SITE_URL}/blog/${p.slug}`
  return {
    title: { absolute: p.seoTitle },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', locale: 'en_GB', url, siteName: 'KONG Tattoo Care UK', title: p.seoTitle, description: p.description, publishedTime: p.date, images: [{ url: `${SITE_URL}${p.image}`, alt: p.imageAlt }] },
    twitter: { card: 'summary_large_image', title: p.seoTitle, description: p.description, images: [`${SITE_URL}${p.image}`] },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug)
  if (!p) notFound()
  const url = `${SITE_URL}/blog/${p.slug}`
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      image: `${SITE_URL}${p.image}`,
      datePublished: p.date,
      dateModified: p.date,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: BLOG_AUTHOR, url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'KONG Tattoo Care UK', url: SITE_URL },
      inLanguage: 'en-GB',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: p.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  const others = BLOG_POSTS.filter((o) => o.slug !== p.slug)
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <article className="section post">
          <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Home</Link> / <Link href="/blog">Journal</Link> / <span>{p.category}</span></nav>
          <span className="eyebrow">{p.category} · {p.readMinutes} min read</span>
          <h1>{p.title}</h1>
          <p className="lead">{p.intro}</p>
          <div className="post-hero">
            <Image src={p.image} alt={p.imageAlt} fill priority sizes="(max-width:1100px) 100vw, 1100px" />
          </div>
          <div className="post-body">
            {p.sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
            <section>
              <h2>Frequently asked questions</h2>
              {p.faq.map((f) => (
                <div key={f.q} className="faq">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
            <aside className="post-shop" aria-label="Products mentioned">
              <h2>Shop the products</h2>
              <p>
                {p.products.map((x, i) => (
                  <span key={x.handle}>{i > 0 && ' · '}<Link className="under" href={`/products/${x.handle}`}>{x.label}</Link></span>
                ))}
              </p>
              <Link href="/shop" className="button solid">Shop all KONG</Link>
            </aside>
            <p className="post-note">This guide is general information, not medical advice. Follow your tattoo artist’s instructions and speak to a health professional if you are worried about your skin.</p>
          </div>
          <h2 className="more-title">More from the journal</h2>
          <div className="blog-grid">
            {others.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="blog-card">
                <small>{o.category} · {o.readMinutes} min read</small>
                <h3>{o.title}</h3>
                <span className="under">Read the guide</span>
              </Link>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
