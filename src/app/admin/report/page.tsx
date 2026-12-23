'use client'
import { useEffect, useState } from 'react'

/* eslint-disable @typescript-eslint/no-explicit-any */
const gbp = (n: number) => `£${(n || 0).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const num = (n: number) => Math.round(n || 0).toLocaleString('en-GB')
const mins = (s: number) => `${Math.floor((s || 0) / 60)}m ${Math.round((s || 0) % 60)}s`
const monthName = (m: string) => { const [y, mo] = m.split('-'); return new Date(Number(y), Number(mo) - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }
let names: Intl.DisplayNames | null = null
const country = (c: string) => { try { names = names || new Intl.DisplayNames(['en'], { type: 'region' }); return c.length === 2 ? names.of(c.toUpperCase()) || c : c } catch { return c } }


const LIME = '#baff39', INK = '#0e0e11', GREY = '#8a8a93'
const PALETTE = [LIME, '#16161a', '#5b8c00', '#9a9aa3', '#d7ff80', '#44444c', '#c9c9d1']
const dlabel = (iso: string) => { const dt = new Date(iso.length === 8 ? `${iso.slice(0, 4)}-${iso.slice(4, 6)}-${iso.slice(6)}` : iso); return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) }

function Area({ points, labels, color = LIME, money = false, h = 150 }: { points: number[]; labels: string[]; color?: string; money?: boolean; h?: number }) {
  const W = 560, L = 40, B = 22, T = 8, R = 6
  const max = Math.max(...points, 1), n = Math.max(points.length - 1, 1)
  const x = (i: number) => L + (i / n) * (W - L - R), y = (v: number) => T + (1 - v / max) * (h - T - B)
  const line = points.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L${x(points.length - 1).toFixed(1)},${h - B} L${L},${h - B} Z`
  const ticks = [0, 0.5, 1]
  const lab = [0, Math.floor(points.length / 2), points.length - 1]
  const fmt = (v: number) => (money ? `£${Math.round(v)}` : String(Math.round(v)))
  return (
    <svg viewBox={`0 0 ${W} ${h}`} width="100%" role="img" style={{ display: 'block' }}>
      {ticks.map(t => <g key={t}><line x1={L} x2={W - R} y1={y(max * t)} y2={y(max * t)} stroke="#e6e6ea" /><text x={L - 6} y={y(max * t) + 4} fontSize="10" fill={GREY} textAnchor="end">{fmt(max * t)}</text></g>)}
      <path d={area} fill={color} opacity=".22" />
      <path d={line} fill="none" stroke={color === LIME ? '#5b8c00' : color} strokeWidth="2.2" strokeLinejoin="round" />
      {lab.map((i, k) => labels[i] !== undefined && <text key={k} x={x(i)} y={h - 6} fontSize="10" fill={GREY} textAnchor={k === 0 ? 'start' : k === 2 ? 'end' : 'middle'}>{labels[i]}</text>)}
    </svg>
  )
}

function Columns({ items, h = 150, money = false }: { items: { label: string; value: number }[]; h?: number; money?: boolean }) {
  const W = 560, L = 40, B = 24, T = 14
  const max = Math.max(...items.map(i => i.value), 1), bw = (W - L) / Math.max(items.length, 1)
  return (
    <svg viewBox={`0 0 ${W} ${h}`} width="100%" role="img" style={{ display: 'block' }}>
      <line x1={L} x2={W} y1={h - B} y2={h - B} stroke="#d5d5db" />
      {items.map((it, i) => {
        const bh = (it.value / max) * (h - B - T), bx = L + i * bw + bw * 0.18
        return <g key={it.label}><rect x={bx} y={h - B - bh} width={bw * 0.64} height={Math.max(bh, 1)} rx="3" fill={LIME} stroke="#5b8c00" strokeWidth="1" />
          <text x={bx + bw * 0.32} y={h - B - bh - 4} fontSize="10" fill={INK} textAnchor="middle" fontWeight="700">{money ? `£${Math.round(it.value)}` : num(it.value)}</text>
          <text x={bx + bw * 0.32} y={h - 8} fontSize="10" fill={GREY} textAnchor="middle">{it.label}</text></g>
      })}
    </svg>
  )
}

function HBars({ rows, money = false }: { rows: { label: string; value: number }[]; money?: boolean }) {
  if (!rows.length) return <p className="rp-muted">No data in this period.</p>
  const max = Math.max(...rows.map(r => r.value), 1)
  return (
    <div>{rows.map(r => (
      <div key={r.label} className="rp-hb">
        <div className="rp-hb-top"><span>{r.label}</span><b>{money ? gbp(r.value) : num(r.value)}</b></div>
        <div className="rp-hb-track"><div className="rp-hb-fill" style={{ width: `${Math.max((r.value / max) * 100, 2)}%` }} /></div>
      </div>
    ))}</div>
  )
}

function Donut({ rows }: { rows: { label: string; value: number }[] }) {
  const total = rows.reduce((t, r) => t + r.value, 0)
  if (!total) return <p className="rp-muted">No data in this period.</p>
  const R = 46, C = 2 * Math.PI * R
  let acc = 0
  return (
    <div className="rp-donut">
      <svg viewBox="0 0 120 120" width="150" height="150" role="img">
        <circle cx="60" cy="60" r={R} fill="none" stroke="#eee" strokeWidth="20" />
        {rows.map((r, i) => { const len = (r.value / total) * C; const el = <circle key={r.label} cx="60" cy="60" r={R} fill="none" stroke={PALETTE[i % PALETTE.length]} strokeWidth="20" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} transform="rotate(-90 60 60)" />; acc += len; return el })}
        <text x="60" y="58" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>{num(total)}</text>
        <text x="60" y="72" textAnchor="middle" fontSize="8" fill={GREY}>visits</text>
      </svg>
      <ul className="rp-legend">{rows.map((r, i) => <li key={r.label}><i style={{ background: PALETTE[i % PALETTE.length] }} />{r.label}<b>{Math.round((r.value / total) * 100)}%</b></li>)}</ul>
    </div>
  )
}

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  if (!rows.length) return <p className="rp-muted">No data in this period.</p>
  return (
    <table className="rp-table">
      <thead><tr>{head.map((h, i) => <th key={h} style={{ textAlign: i ? 'right' : 'left' }}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ textAlign: j ? 'right' : 'left' }}>{c}</td>)}</tr>)}</tbody>
    </table>
  )
}
const Stat = ({ label, value, sub }: { label: string; value: string; sub?: string }) => (
  <div className="rp-stat"><div className="rp-stat-v">{value}</div><div className="rp-stat-l">{label}</div>{sub && <div className="rp-stat-s">{sub}</div>}</div>
)

export default function ReportPage() {
  const [days, setDays] = useState(28)
  const [d, setD] = useState<any>(null)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    setLoading(true); setErr('')
    fetch(`/api/admin/report?days=${days}`, { cache: 'no-store' })
      .then(r => r.json()).then(j => { if (!live) return; if (j.error) setErr(j.error); else setD(j) })
      .catch(e => live && setErr(String(e))).finally(() => live && setLoading(false))
    return () => { live = false }
  }, [days])

  const t = d?.traffic, s = d?.sales
  const when = d ? new Date(d.generated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  const download = () => {
    const prev = document.title
    document.title = `KONG Report ${new Date().toISOString().slice(0, 10)}`
    window.print()
    setTimeout(() => { document.title = prev }, 1500)
  }

  return (
    <div>
      <style>{`
        .rp-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:18px}
        .rp-bar h1{margin:0;font-size:22px;flex:1 1 200px}
        .rp-bar select,.rp-btn{background:#1a1a1a;color:#fff;border:1px solid #333;border-radius:8px;padding:9px 14px;font:inherit;font-size:14px}
        .rp-btn{background:#baff39;color:#0b0b0b;border-color:#baff39;font-weight:700;cursor:pointer}
        .rp-btn:disabled{opacity:.5;cursor:default}
        .rp-paper{background:#fff;color:#16161a;border-radius:12px;padding:36px 40px;max-width:900px;margin:0 auto;font-family:'DM Sans',system-ui,sans-serif;font-size:14px;line-height:1.5}
        .rp-paper h2{font-size:18px;margin:30px 0 10px;padding-bottom:6px;border-bottom:2px solid #baff39}
        .rp-paper h3{font-size:14px;margin:18px 0 6px}
        .rp-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;border-bottom:3px solid #16161a;padding-bottom:12px}
        .rp-head b{font-size:26px;letter-spacing:.5px}
        .rp-muted{color:#6b6b73;font-size:13px}
        .rp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}
        .rp-stat{border:1px solid #e3e3e8;border-radius:10px;padding:12px 14px;break-inside:avoid}
        .rp-stat-v{font-size:22px;font-weight:700}.rp-stat-l{color:#6b6b73;font-size:12px}.rp-stat-s{font-size:12px;color:#2f7d00;margin-top:2px}
        .rp-table{width:100%;border-collapse:collapse;margin:6px 0;font-size:13px}
        .rp-table th{font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:#6b6b73;border-bottom:1px solid #d5d5db;padding:6px 8px}
        .rp-table td{border-bottom:1px solid #eee;padding:6px 8px;overflow-wrap:anywhere}
        .rp-table tr{break-inside:avoid}
        .rp-list{margin:6px 0;padding-left:20px}.rp-list li{margin:5px 0}
        .rp-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}

        .rp-cover{background:#0e0e11;color:#fff;border-radius:12px;padding:26px 30px 24px;margin:-0px 0 22px;background-image:radial-gradient(circle at 92% 0%,rgba(186,255,57,.28),transparent 45%)}
        .rp-cover-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
        .rp-logo{height:46px;width:auto}
        .rp-cover-date{color:#9a9aa3;font-size:12px}
        .rp-cover-title{font-size:34px;font-weight:700;letter-spacing:-.5px;margin-top:18px;color:#baff39}
        .rp-cover-sub{color:#c9c9d1;font-size:13px;margin-top:2px}
        .rp-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-top:20px}
        .rp-kpis div{border-top:2px solid #baff39;padding-top:8px}
        .rp-kpis b{display:block;font-size:24px}.rp-kpis span{font-size:12px;color:#c9c9d1}
        .rp-box{border-radius:10px;padding:4px 16px 8px;break-inside:avoid}
        .rp-good{background:#f3ffd9;border:1px solid #d3f58a}.rp-todo{background:#f6f6f8;border:1px solid #e3e3e8}
        .rp-box h3{margin:12px 0 4px}
        .rp-top{margin-top:4px}
        .rp-paper h2{display:flex;align-items:center;gap:10px;border-bottom:none;padding-bottom:0;margin:30px 0 8px}
        .rp-paper h2 i{font-style:normal;background:#baff39;color:#0e0e11;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:13px}
        .rp-hb{margin:8px 0}.rp-hb-top{display:flex;justify-content:space-between;gap:10px;font-size:13px}.rp-hb-top span{overflow-wrap:anywhere}
        .rp-hb-track{height:8px;background:#eee;border-radius:6px;margin-top:3px}.rp-hb-fill{height:8px;border-radius:6px;background:#baff39;box-shadow:inset 0 0 0 1px #5b8c00}
        .rp-donut{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
        .rp-legend{list-style:none;margin:0;padding:0;font-size:13px;flex:1 1 120px}.rp-legend li{display:flex;align-items:center;gap:8px;margin:5px 0}.rp-legend i{width:11px;height:11px;border-radius:3px;flex:none}.rp-legend b{margin-left:auto}
        .rp-foot{margin-top:30px;padding-top:10px;border-top:1px solid #e3e3e8;color:#8a8a93;font-size:11px;text-align:center}
        @media(max-width:700px){.rp-paper{padding:22px 16px}.rp-two{grid-template-columns:1fr}}
        @media print{
          @page{size:A4;margin:14mm}
          body,.adm,.adm-main{background:#fff!important;zoom:1!important}
          .adm-side,.rp-bar,.adm-main::before{display:none!important}
          .adm{display:block!important}
          .adm-main{padding:0!important;overflow:visible!important}
          .rp-paper h3,.rp-hb,.rp-donut,svg{break-inside:avoid}
          .rp-paper{max-width:none;padding:0;border-radius:0;box-shadow:none}
          .rp-paper h2{break-after:avoid}
          .rp-two{grid-template-columns:1fr 1fr}
          *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
        }
      `}</style>

      <div className="rp-bar">
        <h1>Report</h1>
        <select value={days} onChange={e => setDays(Number(e.target.value))} aria-label="Report period">
          <option value={7}>Last 7 days</option><option value={28}>Last 28 days</option><option value={90}>Last 90 days</option>
        </select>
        <button className="rp-btn" onClick={download} disabled={!d || loading}>Download PDF</button>
      </div>
      {loading && <p className="adm-muted">Building your report from Stripe and Google Analytics...</p>}
      {err && <p style={{ color: '#ff6b6b' }}>Could not build the report: {err}</p>}

      {d && !loading && (
        <div className="rp-paper">
          <div className="rp-cover">
            <div className="rp-cover-top">
              <img src="/media/logo.webp" alt="KONG Tattoo Care UK" className="rp-logo" />
              <div className="rp-cover-date">Created {when}</div>
            </div>
            <div className="rp-cover-title">Business report</div>
            <div className="rp-cover-sub">Last {d.days} days · Sales, website traffic and creator codes</div>
            <div className="rp-kpis">
              <div><b>{gbp(s.revenue)}</b><span>Revenue{s.change !== null ? ` (${s.change >= 0 ? '+' : ''}${s.change}%)` : ''}</span></div>
              <div><b>{num(s.orders)}</b><span>Paid orders</span></div>
              <div><b>{t ? num(t.totals.users) : 'n/a'}</b><span>Visitors</span></div>
              <div><b>{t ? `${s.conversion.toFixed(1)}%` : 'n/a'}</b><span>Visit to order</span></div>
            </div>
          </div>
          {d.notes.map((n: string) => <p key={n} className="rp-muted">Note: {n}</p>)}

          <div className="rp-two rp-top">
            <div className="rp-box rp-good"><h3>What worked well</h3><ul className="rp-list">{d.worked.map((w: string) => <li key={w}>{w}</li>)}</ul></div>
            <div className="rp-box rp-todo"><h3>What we recommend</h3><ul className="rp-list">{d.recs.map((w: string) => <li key={w}>{w}</li>)}</ul></div>
          </div>
          <p className="rp-muted">Recommendations are worked out automatically from the figures in this report. Treat them as prompts, not rules.</p>

          <h2><i>1</i>Website traffic</h2>
          {t ? (<>
            <div className="rp-grid">
              <Stat label="Visitors" value={num(t.totals.users)} />
              <Stat label="Visits (sessions)" value={num(t.totals.sessions)} />
              <Stat label="Page views" value={num(t.totals.views)} />
              <Stat label="Engaged sessions" value={`${Math.round(t.totals.engagement * 100)}%`} />
              <Stat label="Average visit" value={mins(t.totals.avgDuration)} />
            </div>
            <h3>Daily visitors</h3>
            <Area points={t.daily.map((r: any) => r.users)} labels={t.daily.map((r: any) => dlabel(r.date))} />
            {t.monthly.length > 0 && (<><h3>Monthly traffic (visitors)</h3>
              <Columns items={t.monthly.map((m: any) => ({ label: monthName(m.month).split(' ')[0].slice(0, 3) + ' ' + m.month.slice(2, 4), value: m.users }))} /></>)}
            <div className="rp-two">
              <div><h3>Where visitors come from</h3><Donut rows={t.sources.map((r: any) => ({ label: r.channel, value: r.sessions }))} /></div>
              <div><h3>Top countries</h3><HBars rows={t.countries.map((r: any) => ({ label: country(r.country), value: r.users }))} /></div>
            </div>
            <h3>Pages people look at most</h3>
            <HBars rows={t.pages.map((r: any) => ({ label: r.path, value: r.views }))} />
          </>) : <p className="rp-muted">Traffic figures were not available when this report was made.</p>}

          <h2><i>2</i>Stripe sales</h2>
          <div className="rp-grid">
            <Stat label="Revenue" value={gbp(s.revenue)} sub={s.change === null ? undefined : `${s.change >= 0 ? '+' : ''}${s.change}% vs previous ${d.days} days`} />
            <Stat label="Paid orders" value={num(s.orders)} />
            <Stat label="Average order" value={gbp(s.aov)} />
            <Stat label="Customers" value={num(s.customers)} sub={s.repeat ? `${s.repeat} repeat` : undefined} />
            <Stat label="Discounts given" value={gbp(s.discounts)} />
          </div>
          <h3>Revenue per day</h3>
          <Area points={s.daily.map((r: any) => r.revenue)} labels={s.daily.map((r: any) => dlabel(r.date))} money />
          <div className="rp-two">
            <div><h3>Best sellers (units)</h3><HBars rows={s.topProducts.map((p: any) => ({ label: p.name, value: p.qty }))} /></div>
            <div><h3>Orders by country</h3><HBars rows={s.countries.map((c: any) => ({ label: country(c.country), value: c.orders }))} /></div>
          </div>

          <h2><i>3</i>Creator codes</h2>
          {d.creatorCodes.length > 0 && <HBars rows={d.creatorCodes.slice(0, 8).map((c: any) => ({ label: c.owner ? `${c.code} · ${c.owner}` : c.code, value: c.uses }))} />}
          <Table head={['Code', 'Owner', 'Times used', 'Sales', 'Discount given']}
            rows={d.creatorCodes.map((c: any) => [c.code, c.owner || '-', c.uses, gbp(c.sales), gbp(c.discount)])} />
          <p className="rp-muted">Owners come from the Artists and Studios tabs. A code with no owner listed isn&apos;t linked to a partner yet.</p>

          <div className="rp-foot">KONG Tattoo Care UK · kongtattoocareglobal.com · Confidential, for internal use</div>
        </div>
      )}
    </div>
  )
}
