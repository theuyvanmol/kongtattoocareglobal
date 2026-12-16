import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { CITIES, getCity } from '@/lib/uk-cities'
import { BLOG_POSTS } from '@/lib/blog-posts'
import { SITE_URL } from '@/lib/zs'

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }))
}

const licence = (nation: string) =>
  nation === 'Scotland'
    ? 'In Scotland, tattoo studios are licensed by the local council. Ask to see the licence.'
    : nation === 'Wales'
    ? 'In Wales, tattooists and their premises are regulated by the local council, and licensing for special procedures has been developing. Ask to see their certificate.'
    : 'In England, tattooists and their premises are registered with the local council. Ask to see the registration certificate.'

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const c = getCity(params.city)
  if (!c) return {}
  const title = `How to Choose a Tattoo Studio in ${c.name} (2026 Guide)`
  const description = `Choosing a tattoo studio or artist in ${c.name}: how to check registration with ${c.council}, what tattoos typically cost, hygiene checks and aftercare tips.`
  const url = `${SITE_URL}/tattoo-studios/${c.slug}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', locale: 'en_GB', url, siteName: 'KONG Tattoo Care UK', title, description },
  }
}

export default function CityPage({ params }: { params: { city: string } }) {
  const c = getCity(params.city)
  if (!c) notFound()
  const url = `${SITE_URL}/tattoo-studios/${c.slug}`
  const faq = [
    { q: `How do I check a tattoo studio in ${c.name} is registered?`, a: `Ask the studio to show its certificate, or contact ${c.council} and ask whether the tattooist and premises are registered or licensed.` },
    { q: `How much does a tattoo cost in ${c.name}?`, a: c.tier === 'London' ? 'London studios often charge more than elsewhere in the UK. Most set a minimum charge for small tattoos and an hourly or day rate for larger work. Always ask for a quote.' : `Most studios in ${c.name} set a minimum charge for small tattoos and an hourly or day rate for larger work. Prices vary by artist and style, so ask for a quote and compare two or three.` },
    { q: `How old do you have to be to get a tattoo in ${c.name}?`, a: 'You must be 18 or over anywhere in the UK, even with parental consent.' },
    { q: 'What aftercare do I need?', a: 'Follow your artist’s instructions. Most people wash gently, pat dry and moisturise lightly, then keep the tattoo out of the sun, pools and the sea until it has healed.' },
  ]
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: `How to choose a tattoo studio in ${c.name}`, inLanguage: 'en-GB', mainEntityOfPage: url, datePublished: '2026-12-16', author: { '@type': 'Organization', name: 'KONG Tattoo Care UK', url: SITE_URL }, publisher: { '@type': 'Organization', name: 'KONG Tattoo Care UK', url: SITE_URL } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      { '@type': 'ListItem', position: 3, name: `Tattoo studios in ${c.name}`, item: url },
    ] },
  ]
  const posts = ['tattoo-laws-uk', 'how-to-choose-a-tattoo-artist-uk', 'how-much-does-a-tattoo-cost-uk', 'tattoo-healing-stages-week-by-week']
    .map((s) => BLOG_POSTS.find((p) => p.slug === s)).filter(Boolean)
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <article className="section post">
          <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / <span>{c.name}</span></nav>
          <span className="eyebrow">City guide · {c.region}</span>
          <h1>Choosing a tattoo studio in {c.name}.</h1>
          <p className="lead">Whether it is your first tattoo or your tenth, here is how to find a safe, skilled artist in {c.name}, what to check before you book, and how to look after the result.</p>
          <div className="post-body">
            <section>
              <h2>1. Check the studio is registered</h2>
              <p>{licence(c.nation)} You can also contact {c.council} to confirm. A reputable studio will be happy to show you.</p>
            </section>
            <section>
              <h2>2. Look at healed work, not just fresh photos</h2>
              <p>Browse artists’ portfolios and social pages for tattoos that have healed. Choose someone who does your style every day, whether that is fine line, traditional, realism, blackwork or something else.</p>
            </section>
            <section>
              <h2>3. Check hygiene on the day</h2>
              <ul>
                <li>The studio is clean and work surfaces are wiped down between clients.</li>
                <li>Needles and cartridges come out of sealed single-use packaging.</li>
                <li>Gloves are worn and ink is poured into single-use caps.</li>
                <li>You are asked for photo ID, and you must be 18 or over.</li>
              </ul>
            </section>
            <section>
              <h2>4. Know what you will pay</h2>
              <p>Most studios set a minimum charge for small tattoos and an hourly or day rate for larger pieces. {c.tier === 'London' ? 'London prices are often above the UK average.' : `Prices in ${c.name} vary by artist and style.`} Try our <Link className="under" href="/tools/tattoo-cost-calculator">tattoo cost calculator</Link> for a rough idea, then ask the studio for a quote.</p>
            </section>
            <section>
              <h2>5. Plan your aftercare before you go</h2>
              <p>Have a gentle cleanser and a suitable aftercare product ready at home. Follow your artist’s advice first, and use our <Link className="under" href="/tools/tattoo-healing-tracker">healing tracker</Link> to see what to expect each day.</p>
            </section>
            <section>
              <h2>Frequently asked questions</h2>
              {faq.map((f) => (
                <div key={f.q} className="faq"><h3>{f.q}</h3><p>{f.a}</p></div>
              ))}
            </section>
            <aside className="post-shop" aria-label="Aftercare products">
              <h2>Tattoo aftercare, delivered across the UK</h2>
              <p>KONG aftercare is made with tattoo artists and shipped across the UK, including {c.name}. Free delivery on orders over £50.</p>
              <Link href="/shop" className="button solid">Shop KONG aftercare</Link>
            </aside>
            <section>
              <h2>Are you a tattoo studio or artist in {c.name}?</h2>
              <p>We work with artists and studios across the UK. <Link className="under" href="/artists">Find out about partnering with KONG</Link>.</p>
            </section>
            <p className="post-note">This guide is general information, not legal or medical advice. Registration rules can change, so confirm with {c.council}.</p>
          </div>
          <h2 className="more-title">Related guides</h2>
          <div className="blog-grid">
            {posts.map((o) => o && (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="blog-card">
                <small>{o.category} · {o.readMinutes} min read</small>
                <h3>{o.title}</h3>
                <span className="under">Read the guide</span>
              </Link>
            ))}
          </div>
          <h2 className="more-title">Other UK cities</h2>
          <p>{CITIES.filter((x) => x.slug !== c.slug).map((x, i) => (
            <span key={x.slug}>{i > 0 && ' · '}<Link className="under" href={`/tattoo-studios/${x.slug}`}>{x.name}</Link></span>
          ))}</p>
        </article>
      </main>
      <Footer />
    </>
  )
}
