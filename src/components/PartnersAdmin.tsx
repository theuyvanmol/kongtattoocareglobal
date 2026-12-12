'use client'
import { useEffect, useState } from 'react'

interface Partner {
  id: string; type: 'artist' | 'studio'; name: string; handle?: string; code?: string
  email?: string; phone?: string; city?: string; notes?: string
  stock: { product: string; qty: number }[]
}
type Usage = Record<string, { uses: number; sales: number; discount: number }>

const inp: React.CSSProperties = { background: '#0f0f0f', border: '1px solid #2a2a2a', borderRadius: 8, padding: '8px 10px', color: '#fff', font: '13px DM Sans,Arial', width: '100%', minWidth: 0 }

export default function PartnersAdmin({ type }: { type: 'artist' | 'studio' }) {
  const artist = type === 'artist'
  const label = artist ? 'KONG Artist' : 'Studio partner'
  const [all, setAll] = useState<Partner[]>([])
  const [usage, setUsage] = useState<Usage>({})
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState('')

  useEffect(() => {
    fetch('/api/admin/partners').then(r => r.json()).then(d => {
      setAll(d.partners || []); setUsage(d.usage || {}); setNote(d.usageError || ''); setLoading(false)
    }).catch(e => { setNote(String(e)); setLoading(false) })
  }, [])

  const mine = all.filter(p => p.type === type)
  const upd = (id: string, patch: Partial<Partner>) => setAll(a => a.map(p => p.id === id ? { ...p, ...patch } : p))
  const add = () => setAll(a => [...a, { id: Math.random().toString(36).slice(2, 10), type, name: '', stock: [] }])
  const remove = (id: string) => { if (window.confirm('Remove this partner from the list?')) setAll(a => a.filter(p => p.id !== id)) }
  async function save() {
    setSaved('Saving…')
    const r = await fetch('/api/admin/partners', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partners: all }) })
    setSaved(r.ok ? 'Saved' : 'Could not save'); setTimeout(() => setSaved(''), 2500)
  }

  const totalUses = mine.reduce((n, p) => n + (p.code ? usage[p.code]?.uses || 0 : 0), 0)
  const totalSales = mine.reduce((n, p) => n + (p.code ? usage[p.code]?.sales || 0 : 0), 0)
  const totalStock = mine.reduce((n, p) => n + p.stock.reduce((m, s) => m + s.qty, 0), 0)

  return (
    <>
      <div className="adm-head">
        <div><h1>{artist ? 'KONG Artists' : 'Studio partners'}</h1>
          <small>{mine.length} {artist ? 'artists on the team' : 'studios'} · {totalStock} units of stock held{artist ? ` · ${totalUses} code uses · £${totalSales.toFixed(2)} sales` : ''}</small></div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: '#888', fontSize: 12 }}>{saved}</span>
          <button className="adm-btn ghost" onClick={add}>+ Add {label.toLowerCase()}</button>
          <button className="adm-btn" onClick={save}>Save changes</button>
        </div>
      </div>
      {note && <div className="adm-empty" style={{ color: '#e88' }}>Stripe usage unavailable: {note}</div>}
      {loading ? <div className="adm-loading">Loading…</div> : mine.length === 0 ? (
        <div className="adm-empty">No {artist ? 'artists' : 'studios'} yet. Add one, fill in the details, then press Save changes.</div>
      ) : mine.map(p => {
        const u = p.code ? usage[p.code] : undefined
        return (
          <div key={p.id} className="adm-card" style={{ marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 10 }}>
              <input style={inp} placeholder="Name" value={p.name} onChange={e => upd(p.id, { name: e.target.value })} />
              {artist && <input style={inp} placeholder="Instagram handle" value={p.handle || ''} onChange={e => upd(p.id, { handle: e.target.value })} />}
              {artist && <input style={inp} placeholder="Discount code e.g. DNTKONG10" value={p.code || ''} onChange={e => upd(p.id, { code: e.target.value })} />}
              <input style={inp} placeholder="Email" value={p.email || ''} onChange={e => upd(p.id, { email: e.target.value })} />
              <input style={inp} placeholder="Phone" value={p.phone || ''} onChange={e => upd(p.id, { phone: e.target.value })} />
              <input style={inp} placeholder="City" value={p.city || ''} onChange={e => upd(p.id, { city: e.target.value })} />
            </div>
            {artist && (
              <div style={{ display: 'flex', gap: 22, margin: '14px 0 4px', fontSize: 13, color: '#aaa', flexWrap: 'wrap' }}>
                <span>Code uses <b style={{ color: '#C8FF00' }}>{u?.uses ?? 0}</b></span>
                <span>Sales with code <b style={{ color: '#C8FF00' }}>£{(u?.sales ?? 0).toFixed(2)}</b></span>
                <span>Discount given <b style={{ color: '#fff' }}>£{(u?.discount ?? 0).toFixed(2)}</b></span>
                {!p.code && <span style={{ color: '#777' }}>Add a code to track usage</span>}
              </div>
            )}
            <div className="adm-card-title" style={{ marginTop: 14 }}>Stock held</div>
            {p.stock.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                <input style={inp} placeholder="Product" value={s.product} onChange={e => upd(p.id, { stock: p.stock.map((x, j) => j === i ? { ...x, product: e.target.value } : x) })} />
                <input style={{ ...inp, width: 90 }} type="number" min={0} value={s.qty} onChange={e => upd(p.id, { stock: p.stock.map((x, j) => j === i ? { ...x, qty: Number(e.target.value) } : x) })} />
                <button className="adm-btn ghost small" onClick={() => upd(p.id, { stock: p.stock.filter((_, j) => j !== i) })}>✕</button>
              </div>
            ))}
            <button className="adm-btn ghost small" onClick={() => upd(p.id, { stock: [...p.stock, { product: '', qty: 0 }] })}>+ Add stock line</button>
            <textarea style={{ ...inp, marginTop: 12, minHeight: 54 }} placeholder="Notes" value={p.notes || ''} onChange={e => upd(p.id, { notes: e.target.value })} />
            <div style={{ marginTop: 10, textAlign: 'right' }}><button className="adm-btn ghost small" onClick={() => remove(p.id)}>Remove</button></div>
          </div>
        )
      })}
    </>
  )
}
