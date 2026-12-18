import Link from 'next/link'
import { STAGES, HEADLINES, guideForTitle, stageOf } from '@/lib/product-guide'
import type { StageKey } from '@/lib/product-guide'
import { zsForTitle } from '@/lib/zs'

interface Pick { handle: string; title: string }

const MARQUEE = ['Artist developed', 'Free UK delivery over £50', 'Dispatched in 1 working day', '30-day returns', 'Made for tattooed skin', 'Made with tattoo artists']

function photo(title: string) {
  const z = zsForTitle(title)
  return z ? { src: z.images[0], alt: z.alt[0] || `KONG ${title}` } : null
}

export default function ProductGuide({ title, all }: { title: string; all: Pick[] }) {
  const g = guideForTitle(title)
  if (!g) return null
  const here = new Set<StageKey>([g.stage, ...(g.also || [])])
  const h = HEADLINES[g.stage]
  const z = zsForTitle(title)
  const hero = z ? { src: z.images[1] || z.images[0], alt: z.alt[1] || z.alt[0] || `KONG ${title}` } : null
  const items = [...MARQUEE, ...MARQUEE]

  return (
    <>
      <div className="pg-marquee" aria-hidden="true">
        <div className="pg-track">
          {items.map((t, i) => (<span key={i}>{t}<i>✦</i></span>))}
        </div>
      </div>

      <section className="pg-statement" aria-labelledby="pg-big">
        {hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="pg-hero" src={hero.src} alt={hero.alt} width={900} height={900} loading="lazy" />
        )}
        <div className="pg-copy">
          <p className="pg-kicker">{h.kicker}</p>
          <h2 id="pg-big">{h.big}</h2>
          <ul className="pg-rows">
            {g.why.map((t, i) => (
              <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><p>{t}</p></li>
            ))}
          </ul>
          <p className="pg-note"><strong>Good to know:</strong> {g.skip}</p>
        </div>
      </section>

      {g.stage !== 'piercing' && (
        <section className="section pg-routine" aria-labelledby="pg-where">
          <p className="pg-kicker">Not sure what to buy?</p>
          <h2 id="pg-where">Find your step.</h2>
          <ol className="pg-cards">
            {STAGES.map((s, i) => {
              const picks = all.filter((o) => stageOf(o.title) === s.key && o.title !== title)
              const on = here.has(s.key)
              const first = on ? { title, handle: '' } : picks[0]
              const ph = first ? photo(first.title) : null
              return (
                <li key={s.key} className={on ? 'on' : ''}>
                  <div className="pg-img">
                    {ph && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ph.src} alt={ph.alt} width={400} height={400} loading="lazy" />
                    )}
                    <span className="pg-n">{i + 1}</span>
                    {on && <em>You are here</em>}
                  </div>
                  <h3>{s.label}</h3>
                  <div className="pg-links">
                    {picks.slice(0, 3).map((o) => (
                      <Link key={o.handle} href={`/products/${o.handle}`}>{o.title}</Link>
                    ))}
                  </div>
                </li>
              )
            })}
          </ol>
          <p className="pg-help">Still unsure? Read the <Link className="under" href="/care-by-stage">care by stage guide</Link> or email <a className="under" href="mailto:info@kongtattoocareuk.com">info@kongtattoocareuk.com</a>.</p>
        </section>
      )}

      <section className="section pg-faqwrap" aria-labelledby="pg-faq">
        <h2 id="pg-faq">Your questions, answered.</h2>
        <div className="pg-faq">
          {g.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
