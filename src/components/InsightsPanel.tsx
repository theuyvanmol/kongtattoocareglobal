'use client'
import { useEffect, useState } from 'react'

interface D { days: { date: string; revenue: number; orders: number }[]; best: { name: string; qty: number; revenue: number }[]; today: number; todayRev: number; rev30: number; ord30: number; aov: number; customers: number; repeatCustomers: number }
const gbp = (n: number) => `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export default function InsightsPanel() {
  const [d, setD] = useState<D | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => { fetch('/api/admin/insights').then(async r => { const j = await r.json(); if (!r.ok) setErr(j.error || 'Could not load sales insights'); else setD(j) }).catch(() => setErr('Could not load sales insights')) }, [])
  if (err) return <div className="adm-card" style={{ marginBottom: 16, color: '#888', fontSize: 13 }}>Sales insights: {err}</div>
  if (!d) return <div className="adm-card" style={{ marginBottom: 16, color: '#555', fontSize: 13 }}>Loading sales insights…</div>
  const max = Math.max(1, ...d.days.map(x => x.revenue))
  const bestMax = Math.max(1, ...d.best.map(b => b.qty))
  return (
    <div style={{ display: 'grid', gap: 16, marginBottom: 16 }}>
      <div className="adm-stats">
        <div className="adm-stat lime"><b>{gbp(d.todayRev)}</b><span>Today · {d.today} order{d.today === 1 ? '' : 's'}</span></div>
        <div className="adm-stat"><b>{gbp(d.rev30)}</b><span>Last 30 days · {d.ord30} orders</span></div>
        <div className="adm-stat"><b>{gbp(d.aov)}</b><span>Average order value</span></div>
        <div className="adm-stat red"><b>{d.repeatCustomers}</b><span>Repeat customers (of {d.customers})</span></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)', gap: 16 }} className="ins-grid">
        <div className="adm-card">
          <div className="adm-card-title">Revenue, last 30 days</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 150 }}>
            {d.days.map(x => <div key={x.date} title={`${x.date}: ${gbp(x.revenue)} (${x.orders} orders)`} style={{ flex: 1, height: `${Math.max(3, (x.revenue / max) * 100)}%`, background: x.revenue ? 'linear-gradient(180deg,#C8FF00,#6d8a00)' : '#222', borderRadius: 3, transformOrigin: 'bottom', animation: 'adm-grow .7s cubic-bezier(.2,.7,.2,1) both' }} />)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#555', marginTop: 6 }}><span>{d.days[0].date}</span><span>{d.days[d.days.length - 1].date}</span></div>
        </div>
        <div className="adm-card">
          <div className="adm-card-title">Best sellers</div>
          {d.best.length === 0 && <div style={{ color: '#555', fontSize: 13 }}>No sales yet.</div>}
          {d.best.map(b => (
            <div key={b.name} style={{ marginBottom: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}><span>{b.name}</span><span style={{ color: '#888' }}>{b.qty} sold</span></div>
              <div style={{ height: 5, background: '#1c1c1c', borderRadius: 4, marginTop: 3 }}><div style={{ width: `${(b.qty / bestMax) * 100}%`, height: '100%', background: '#E61E32', borderRadius: 4 }} /></div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes adm-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}@media(max-width:1000px){.ins-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
