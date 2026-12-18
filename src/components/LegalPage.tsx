import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/zs'

export const CONTACT_EMAIL = 'info@kongtattoocareuk.com'
export const COMPANY = {
  name: 'KONG Tattoo Care Europe Limited',
  number: '17172711',
  address: 'Unit 3 Redburn House, Redburn Road, Newcastle upon Tyne, NE5 1NB, United Kingdom',
}
export const UPDATED = '18 December 2026'

export interface LegalSection { h: string; p?: string[]; list?: string[] }

export default function LegalPage({ title, eyebrow, intro, path, sections }: { title: string; eyebrow: string; intro: string; path: string; sections: LegalSection[] }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    url: `${SITE_URL}${path}`,
    inLanguage: 'en-GB',
    isPartOf: { '@type': 'WebSite', name: 'KONG Tattoo Care UK', url: SITE_URL },
    dateModified: '2026-12-18',
  }
  return (
    <>
      <Nav />
      <main id="main" className="zs standalone">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <article className="section post">
          <nav aria-label="Breadcrumb" className="crumbs"><Link href="/">Home</Link> / <span>{title}</span></nav>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          <div className="post-body">
            {sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
            <p className="post-note">{COMPANY.name} (trading as KONG Tattoo Care UK), registered in England and Wales, company number {COMPANY.number}. Registered office: {COMPANY.address}.<br />
            </p>
            <p className="post-note">Last updated {UPDATED}. Questions? Email <a className="under" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
