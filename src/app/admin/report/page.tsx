'use client'
import { useEffect, useState } from 'react'

/* eslint-disable @typescript-eslint/no-explicit-any */
const gbp = (n: number) => `£${(n || 0).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const num = (n: number) => Math.round(n || 0).toLocaleString('en-GB')
const mins = (s: number) => `${Math.floor((s || 0) / 60)}m ${Math.round((s || 0) % 60)}s`
const monthName = (m: string) => { const [y, mo] = m.split('-'); return new Date(Number(y), Number(mo) - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }
let names: Intl.DisplayNames | null = null
const country = (c: string) => { try { names = names || new Intl.DisplayNames(['en'], { type: 'region' }); return c.length === 2 ? names.of(c.toUpperCase()) || c : c } catch { return c } }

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
        @media(max-width:700px){.rp-paper{padding:22px 16px}.rp-two{grid-template-columns:1fr}}
        @media print{
          @page{size:A4;margin:14mm}
          body,.adm,.adm-main{background:#fff!important;zoom:1!important}
          .adm-side,.rp-bar,.adm-main::before{display:none!important}
          .adm{display:block!important}
          .adm-main{padding:0!important;overflow:visible!important}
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
          <div className="rp-head">
            <div><b>KONG Tattoo Care UK</b><div className="rp-muted">Business report · last {d.days} days</div></div>
            <div className="rp-muted">Created {when}</div>
          </div>
          {d.notes.map((n: string) => <p key={n} className="rp-muted">Note: {n}</p>)}

          <h2>What worked well</h2>
          <ul className="rp-list">{d.worked.map((w: string) => <li key={w}>{w}</li>)}</ul>
          <h2>What we recommend</h2>
          <ul className="rp-list">{d.recs.map((w: string) => <li key={w}>{w}</li>)}</ul>
          <p className="rp-muted">These points are worked out automatically from the figures below. Treat them as prompts, not rules.</p>

          <h2>Website traffic</h2>
          {t ? (<>
            <div className="rp-grid">
              <Stat label="Visitors" value={num(t.totals.users)} />
              <Stat label="Visits (sessions)" value={num(t.totals.sessions)} />
              <Stat label="Page views" value={num(t.totals.views)} />
              <Stat label="Engaged sessions" value={`${Math.round(t.totals.engagement * 100)}%`} />
              <Stat label="Average visit" value={mins(t.totals.avgDuration)} />
            </div>
            <h3>Monthly traffic</h3>
            <Table head={['Month', 'Visitors', 'Visits']} rows={t.monthly.map((m: any) => [monthName(m.month), num(m.users), num(m.sessions)])} />
            <div className="rp-two">
              <div><h3>Where visitors come from</h3>
                <Table head={['Channel', 'Visits', 'Share']} rows={t.sources.map((r: any) => [r.channel, num(r.sessions), `${Math.round((r.sessions / Math.max(t.totals.sessions, 1)) * 100)}%`])} /></div>
              <div><h3>Top countries</h3>
                <Table head={['Country', 'Visitors']} rows={t.countries.map((r: any) => [country(r.country), num(r.users)])} /></div>
            </div>
            <h3>Pages people look at most</h3>
            <Table head={['Page', 'Views']} rows={t.pages.map((r: any) => [r.path, num(r.views)])} />
          </>) : <p className="rp-muted">Traffic figures were not available when this report was made.</p>}

          <h2>Stripe sales</h2>
          <div className="rp-grid">
            <Stat label="Revenue" value={gbp(s.revenue)} sub={s.change === null ? undefined : `${s.change >= 0 ? '+' : ''}${s.change}% vs previous ${d.days} days`} />
            <Stat label="Paid orders" value={num(s.orders)} />
            <Stat label="Average order" value={gbp(s.aov)} />
            <Stat label="Customers" value={num(s.customers)} sub={s.repeat ? `${s.repeat} repeat` : undefined} />
            <Stat label="Visit to order rate" value={t ? `${s.conversion.toFixed(1)}%` : 'n/a'} />
            <Stat label="Discounts given" value={gbp(s.discounts)} />
          </div>
          <div className="rp-two">
            <div><h3>Best sellers</h3>
              <Table head={['Product', 'Sold', 'Revenue']} rows={s.topProducts.map((p: any) => [p.name, p.qty, gbp(p.revenue)])} /></div>
            <div><h3>Orders by country</h3>
              <Table head={['Country', 'Orders']} rows={s.countries.map((c: any) => [country(c.country), c.orders])} /></div>
          </div>

          <h2>Creator codes</h2>
          <Table head={['Code', 'Owner', 'Times used', 'Sales', 'Discount given']}
            rows={d.creatorCodes.map((c: any) => [c.code, c.owner || '-', c.uses, gbp(c.sales), gbp(c.discount)])} />
          <p className="rp-muted">Owners come from the Artists and Studios tabs. A code with no owner listed isn&apos;t linked to a partner yet.</p>
        </div>
      )}
    </div>
  )
}
