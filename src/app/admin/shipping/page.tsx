'use client'
import { useEffect, useMemo, useState } from 'react'

interface Line { name: string; qty: number; total: number }
interface Order { id: string; created: number; total: number; discount: number; email: string; name: string; phone: string; address: { line1: string; line2: string; city: string; postcode: string; country: string }; lines: Line[]; status: string }
interface Ful { shipped: boolean; carrier: string; tracking: string; note: string; shippedAt: string }

const box: React.CSSProperties = { background: '#111', border: '1px solid #222', borderRadius: 10, padding: 14 }
const inp: React.CSSProperties = { background: '#050505', border: '1px solid #2a2a2a', borderRadius: 6, color: '#fff', padding: '7px 9px', fontSize: 13 }
const btn: React.CSSProperties = { background: '#C8FF00', color: '#000', border: 0, borderRadius: 6, padding: '8px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }
const ghost: React.CSSProperties = { ...btn, background: 'transparent', color: '#ccc', border: '1px solid #333' }
const CARRIERS = ['Royal Mail', 'DPD', 'Evri', 'DHL', 'UPS', 'Other']
const when = (t: number) => new Date(t * 1000).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function Shipping() {
  const [orders, setOrders] = useState<Order[]>([])
  const [abandoned, setAbandoned] = useState<Order[]>([])
  const [ful, setFul] = useState<Record<string, Ful>>({})
  const [tab, setTab] = useState<'ship' | 'shipped' | 'abandoned'>('ship')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true)
  const [draft, setDraft] = useState<Record<string, { carrier: string; tracking: string }>>({})
  const [q, setQ] = useState('')

  async function load() {
    setLoading(true)
    const r = await fetch('/api/admin/fulfilment'); const j = await r.json()
    if (!r.ok) setErr(j.error || 'Could not load orders'); else { setOrders(j.orders); setAbandoned(j.abandoned); setFul(j.fulfil || {}); setErr('') }
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function mark(o: Order, shipped: boolean) {
    const d = draft[o.id] || { carrier: 'Royal Mail', tracking: '' }
    const next: Ful = { shipped, carrier: d.carrier, tracking: d.tracking, note: ful[o.id]?.note || '', shippedAt: shipped ? new Date().toISOString() : '' }
    setFul(f => ({ ...f, [o.id]: next }))
    await fetch('/api/admin/fulfilment', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: o.id, ...next }) })
  }
  const toShip = useMemo(() => orders.filter(o => !ful[o.id]?.shipped), [orders, ful])
  const shipped = useMemo(() => orders.filter(o => ful[o.id]?.shipped), [orders, ful])
  const list = (tab === 'ship' ? toShip : tab === 'shipped' ? shipped : abandoned).filter(o => !q || `${o.name} ${o.email} ${o.id}`.toLowerCase().includes(q.toLowerCase()))
  const addr = (o: Order) => [o.name, o.address.line1, o.address.line2, o.address.city, o.address.postcode, o.address.country].filter(Boolean).join('\n')
  const trackMsg = (o: Order) => { const f = ful[o.id]; return `Hi ${o.name.split(' ')[0] || 'there'},\n\nYour KONG Tattoo Care order has shipped with ${f?.carrier}${f?.tracking ? `. Tracking number: ${f.tracking}` : ''}.\n\nThanks for your order!\nKONG Tattoo Care UK` }
  const remind = (o: Order) => `Hi ${o.name.split(' ')[0] || 'there'},\n\nYou left some KONG Tattoo Care products in your basket (${o.lines.map(l => `${l.qty}× ${l.name}`).join(', ')}). They're still waiting at www.kongtattoocareglobal.com — free UK delivery on orders over £50.\n\nKONG Tattoo Care UK`

  return (
    <div style={{ color: '#fff' }}>
      <div className="adm-head"><div><h1>Orders &amp; Shipping</h1><small>Pack, ship and mark orders. Abandoned checkouts are listed too.</small></div><button style={ghost} onClick={load}>Refresh</button></div>
      {err && <div className="adm-error">{err}</div>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {([['ship', `To ship (${toShip.length})`], ['shipped', `Shipped (${shipped.length})`], ['abandoned', `Abandoned (${abandoned.length})`]] as const).map(([k, l]) =>
          <button key={k} style={{ ...ghost, ...(tab === k ? { borderColor: '#C8FF00', color: '#C8FF00' } : {}) }} onClick={() => setTab(k)}>{l}</button>)}
        <input style={{ ...inp, marginLeft: 'auto' }} placeholder="Search name, email or order" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      {loading && <div className="adm-loading">Loading orders…</div>}
      {!loading && list.length === 0 && <div className="adm-empty">{tab === 'ship' ? 'Nothing to ship. All caught up.' : 'Nothing here yet.'}</div>}
      <div style={{ display: 'grid', gap: 10 }}>
        {list.map(o => {
          const f = ful[o.id], d = draft[o.id] || { carrier: 'Royal Mail', tracking: '' }
          return (
            <div key={o.id} style={box}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <div><b>{o.name || o.email || 'Customer'}</b> <span style={{ color: '#777', fontSize: 12 }}>· {when(o.created)} · {o.id.slice(-8)}</span>
                  <div style={{ fontSize: 12, color: '#888' }}>{o.email}{o.phone ? ` · ${o.phone}` : ''}</div></div>
                <b style={{ color: '#C8FF00' }}>{tab === 'abandoned' ? `£${o.total.toFixed(2)} not paid` : `£${o.total.toFixed(2)}`}</b>
              </div>
              <div style={{ margin: '8px 0', fontSize: 13 }}>{o.lines.map((l, i) => <div key={i}>{l.qty}× {l.name}</div>)}</div>
              {tab !== 'abandoned' && <pre style={{ fontSize: 12, color: '#aaa', margin: '6px 0', whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{addr(o) || 'No shipping address'}</pre>}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                {tab === 'ship' && <>
                  <select style={inp} value={d.carrier} onChange={e => setDraft(x => ({ ...x, [o.id]: { ...d, carrier: e.target.value } }))}>{CARRIERS.map(c => <option key={c}>{c}</option>)}</select>
                  <input style={{ ...inp, width: 200 }} placeholder="Tracking number (optional)" value={d.tracking} onChange={e => setDraft(x => ({ ...x, [o.id]: { ...d, tracking: e.target.value } }))} />
                  <button style={btn} onClick={() => mark(o, true)}>Mark as shipped</button>
                  <button style={ghost} onClick={() => navigator.clipboard?.writeText(addr(o))}>Copy address</button>
                </>}
                {tab === 'shipped' && <>
                  <span style={{ fontSize: 12, color: '#888' }}>Shipped {f?.shippedAt ? new Date(f.shippedAt).toLocaleDateString('en-GB') : ''} · {f?.carrier} {f?.tracking}</span>
                  <button style={ghost} onClick={() => navigator.clipboard?.writeText(trackMsg(o))}>Copy tracking message</button>
                  <button style={ghost} onClick={() => mark(o, false)}>Undo</button>
                </>}
                {tab === 'abandoned' && <>
                  {o.email && <a style={{ ...ghost, textDecoration: 'none' }} href={`mailto:${o.email}?subject=${encodeURIComponent('You left something in your basket')}&body=${encodeURIComponent(remind(o))}`}>Email reminder</a>}
                  <button style={ghost} onClick={() => navigator.clipboard?.writeText(remind(o))}>Copy message</button>
                </>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
