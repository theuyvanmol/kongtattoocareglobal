'use client'
import { Fragment, useEffect, useMemo, useState } from 'react'

interface Visit {
  id: string; first: number; last: number; cc: string; city: string; device: string; browser: string; os: string
  source: string; medium: string; ref: string; landing: string; pv: number; pages: { t: number; p: string }[]
  cart: string; cartv: number; cartat: number
}

const RANGES: [string, number][] = [['Last 24 hours', 86400], ['Last 7 days', 604800], ['Last 30 days', 2592000]]
const flag = (cc: string) => cc.length === 2 ? String.fromCodePoint(...cc.toUpperCase().split('').map(c => 127397 + c.charCodeAt(0))) : '🌐'
let names: Intl.DisplayNames | null = null
const country = (cc: string) => { try { names = names || new Intl.DisplayNames(['en'], { type: 'region' }); return cc ? names.of(cc.toUpperCase()) || cc : 'Unknown' } catch { return cc || 'Unknown' } }
const ago = (t: number) => { const s = Math.max(0, Math.floor(Date.now() / 1000 - t)); if (s < 60) return 'just now'; if (s < 3600) return `${Math.floor(s / 60)}m ago`; if (s < 86400) return `${Math.floor(s / 3600)}h ago`; return `${Math.floor(s / 86400)}d ago` }
const clock = (t: number) => new Date(t * 1000).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

function Bars({ title, rows, total }: { title: string; rows: [string, number][]; total: number }) {
  return (
    <div className="adm-card">
      <div className="adm-card-title">{title}</div>
      {rows.length === 0 && <div className="adm-muted">No data yet</div>}
      {rows.slice(0, 8).map(([k, n]) => (
        <div key={k} style={{ margin: '9px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
            <span style={{ overflowWrap: 'anywhere' }}>{k}</span><span className="adm-muted">{n} · {Math.round((n / Math.max(total, 1)) * 100)}%</span>
          </div>
          <div style={{ height: 5, borderRadius: 4, background: '#ffffff14', marginTop: 4 }}>
            <div style={{ height: 5, borderRadius: 4, width: `${(n / Math.max(total, 1)) * 100}%`, background: '#baff39' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function AdminVisits() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState(1)
  const [open, setOpen] = useState('')
  const [, tick] = useState(0)

  async function load() {
    try { const d = await fetch('/api/admin/visits', { cache: 'no-store' }).then(r => r.json()); setVisits(d.visits || []) } catch { /* keep old */ }
    setLoading(false)
  }
  useEffect(() => { load(); const t = setInterval(() => { load(); tick(x => x + 1) }, 30000); return () => clearInterval(t) }, [])

  const list = useMemo(() => { const cut = Date.now() / 1000 - RANGES[range][1]; return visits.filter(v => v.last >= cut) }, [visits, range])
  const count = (f: (v: Visit) => string) => { const m: Record<string, number> = {}; list.forEach(v => { const k = f(v) || 'Unknown'; m[k] = (m[k] || 0) + 1 }); return Object.entries(m).sort((a, b) => b[1] - a[1]) as [string, number][] }
  const live = list.filter(v => Date.now() / 1000 - v.last < 300).length
  const carts = list.filter(v => v.cart)
  const mobile = list.filter(v => v.device === 'mobile').length

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Last Visits</h1>
          <small>Where people come from, what they use, and how they found you. Updates every 30 seconds.</small>
        </div>
      </div>

      <div className="adm-filters">
        {RANGES.map(([l], i) => <button key={l} className={`adm-btn ${range === i ? '' : 'ghost'}`} onClick={() => setRange(i)}>{l}</button>)}
      </div>

      <div className="adm-stats">
        <div className="adm-stat"><span>Visits</span><b>{list.length}</b></div>
        <div className="adm-stat"><span>On site now</span><b>{live}</b></div>
        <div className="adm-stat"><span>Mobile</span><b>{list.length ? Math.round((mobile / list.length) * 100) : 0}%</b></div>
        <div className="adm-stat"><span>With items in cart</span><b>{carts.length}</b></div>
        <div className="adm-stat"><span>Pages per visit</span><b>{list.length ? (list.reduce((s, v) => s + v.pv, 0) / list.length).toFixed(1) : '0'}</b></div>
      </div>

      {loading ? <div className="adm-loading">Loading visits…</div> : list.length === 0 ? (
        <div className="adm-empty">No visits recorded in this period yet. Visits are logged from the moment this page was added, so it fills up as people arrive. Your own visits and /admin are not counted.</div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14, margin: '14px 0' }}>
            <Bars title="Where from" rows={count(v => country(v.cc))} total={list.length} />
            <Bars title="Top cities" rows={count(v => v.city ? `${v.city}, ${v.cc}` : '')} total={list.length} />
            <Bars title="How they found us" rows={count(v => v.medium)} total={list.length} />
            <Bars title="Sources" rows={count(v => v.source)} total={list.length} />
            <Bars title="Devices" rows={count(v => v.device ? v.device[0].toUpperCase() + v.device.slice(1) : '')} total={list.length} />
            <Bars title="Browsers" rows={count(v => v.browser)} total={list.length} />
            <Bars title="Operating systems" rows={count(v => v.os)} total={list.length} />
            <Bars title="Landing pages" rows={count(v => v.landing)} total={list.length} />
          </div>

          <div className="adm-card">
            <div className="adm-card-title">Latest visits</div>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead><tr><th>When</th><th>Location</th><th>Device</th><th>Found us via</th><th>Landed on</th><th>Pages</th></tr></thead>
                <tbody>
                  {list.slice(0, 100).map(v => {
                    const isLive = Date.now() / 1000 - v.last < 300
                    const key = `${v.id}-${v.first}`
                    return (
                      <Fragment key={key}>
                        <tr onClick={() => setOpen(open === key ? '' : key)} style={{ cursor: 'pointer' }}>
                          <td title={clock(v.first)}>{isLive && <span className="adm-pulse" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 8, background: '#baff39', marginRight: 6 }} />}{isLive ? 'Live' : ago(v.last)}</td>
                          <td>{flag(v.cc)} {v.city ? `${v.city}, ` : ''}{country(v.cc)}</td>
                          <td>{v.device ? v.device[0].toUpperCase() + v.device.slice(1) : ''} · {v.browser}{v.os ? ` · ${v.os}` : ''}</td>
                          <td><span className="adm-badge">{v.medium}</span> {v.source}</td>
                          <td style={{ overflowWrap: 'anywhere' }}>{v.landing}</td>
                          <td>{v.pv}{v.cart ? <span className="adm-badge" style={{ marginLeft: 6 }} title={v.cart}>Cart £{v.cartv.toFixed(2)}</span> : null}</td>
                        </tr>
                        {open === key && (
                          <tr><td colSpan={6} style={{ background: '#ffffff08' }}>
                            <div className="adm-muted" style={{ marginBottom: 6 }}>Started {clock(v.first)}{v.ref ? ` · referrer ${v.ref}` : ''}</div>
                            {v.cart && <div style={{ fontSize: 13, marginBottom: 6 }}><b>In cart:</b> {v.cart} (£{v.cartv.toFixed(2)}, updated {ago(v.cartat)})</div>}
                            {v.pages.length ? v.pages.map((p, i) => <div key={i} style={{ fontSize: 13 }}>{clock(p.t)} — {p.p}</div>) : <div>{v.landing}</div>}
                          </td></tr>
                        )}
                      </Fragment>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  )
}
