import Link from 'next/link'
import { STAGES, guideForTitle, stageOf } from '@/lib/product-guide'
import type { StageKey } from '@/lib/product-guide'

interface Pick { handle: string; title: string }

export default function ProductGuide({ title, all }: { title: string; all: Pick[] }) {
  const g = guideForTitle(title)
  if (!g) return null
  const here = new Set<StageKey>([g.stage, ...(g.also || [])])
  const byStage = (k: StageKey) => all.filter((o) => stageOf(o.title) === k)

  return (
    <>
      <section className="section pg-wrap" aria-label="Why customers choose KONG">
        <ul className="pg-trust">
          <li><strong>Artist developed</strong><span>Made with tattoo artists</span></li>
          <li><strong>Free UK delivery</strong><span>On orders over £50</span></li>
          <li><strong>Dispatched in 1 day</strong><span>Working days</span></li>
          <li><strong>30-day returns</strong><span>Unopened items</span></li>
        </ul>
      </section>

      <section className="section pg-wrap" aria-labelledby="pg-when">
        <div className="pg-two">
          <div className="pg-card">
            <h2 id="pg-when">When to use it</h2>
            <ul>{g.when.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="pg-card">
            <h2>Why use it</h2>
            <ul>{g.why.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className="pg-skip"><strong>Good to know:</strong> {g.skip}</p>
      </section>

      {g.stage !== 'piercing' && (
        <section className="section pg-wrap" aria-labelledby="pg-where">
          <h2 id="pg-where">Where it fits in your tattoo routine</h2>
          <ol className="pg-steps">
            {STAGES.map((s, i) => (
              <li key={s.key} className={here.has(s.key) ? 'on' : ''}>
                <span className="n">{i + 1}</span>
                <strong>{s.label}</strong>
                {here.has(s.key) && <em>This product</em>}
                <div className="pg-links">
                  {byStage(s.key).filter((o) => o.title !== title).slice(0, 3).map((o) => (
                    <Link key={o.handle} href={`/products/${o.handle}`}>{o.title}</Link>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="pg-skip">Not sure what to buy? Start with the <Link className="under" href="/care-by-stage">care by stage guide</Link> or email <a className="under" href="mailto:info@kongtattoocareuk.com">info@kongtattoocareuk.com</a>.</p>
        </section>
      )}

      <section className="section pg-wrap" aria-labelledby="pg-faq">
        <h2 id="pg-faq">Questions about {title}</h2>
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
