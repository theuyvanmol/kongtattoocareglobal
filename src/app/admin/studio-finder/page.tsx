'use client'
import { useEffect, useMemo, useRef, useState } from 'react'

interface Studio { id: string; name: string; lat: number; lon: number; address: string; phone: string; email: string; website: string; instagram: string; hours: string; km: number }
interface Out { status: string; notes: string }
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global { interface Window { L?: any } }

const STATUS: Record<string, { label: string; color: string }> = {
  new: { label: 'New', color: '#8a8a8a' }, 'to-contact': { label: 'To contact', color: '#ffb020' }, contacted: { label: 'Contacted', color: '#4da3ff' },
  replied: { label: 'Replied', color: '#b66dff' }, partner: { label: 'Partner', color: '#C8FF00' }, 'not-interested': { label: 'Not interested', color: '#E61E32' },
}
const box: React.CSSProperties = { background: '#111', border: '1px solid #222', borderRadius: 10 }
const inp: React.CSSProperties = { background: '#050505', border: '1px solid #2a2a2a', borderRadius: 6, color: '#fff', padding: '8px 10px', fontSize: 13 }
const btn: React.CSSProperties = { background: '#C8FF00', color: '#000', border: 0, borderRadius: 6, padding: '8px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }
const ghost: React.CSSProperties = { ...btn, background: 'transparent', color: '#ccc', border: '1px solid #333' }

function loadLeaflet(): Promise<void> {
  if (window.L) return Promise.resolve()
  return new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css)
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.onload = () => res(); s.onerror = () => rej(new Error('Map failed to load')); document.head.appendChild(s)
  })
}

export default function StudioFinder() {
  const [place, setPlace] = useState('Newcastle upon Tyne')
  const [radius, setRadius] = useState(15)
  const [studios, setStudios] = useState<Studio[]>([])
  const [outreach, setOutreach] = useState<Record<string, Out>>({})
  const [sel, setSel] = useState<string>('')
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const mapEl = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const layer = useRef<any>(null)
  const markers = useRef<Record<string, any>>({})

  useEffect(() => {
    fetch('/api/admin/studio-outreach').then(r => r.json()).then(j => setOutreach(j.outreach || {})).catch(() => {})
    loadLeaflet().then(() => {
      if (!mapEl.current || map.current) return
      const L = window.L
      map.current = L.map(mapEl.current).setView([54.9783, -1.6178], 11)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' }).addTo(map.current)
      layer.current = L.layerGroup().addTo(map.current)
      setMapReady(true)
    }).catch(e => setMsg(e.message))
    search('Newcastle upon Tyne', 15, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function search(p = place, r = radius, uk = false) {
    setBusy(true); setMsg(uk ? 'Searching the whole UK… this can take up to a minute' : 'Searching…')
    try {
      const res = await fetch(`/api/admin/studio-finder?place=${encodeURIComponent(p)}&radius=${r}${uk ? '&scope=uk' : ''}`)
      const j = await res.json()
      if (!res.ok) { setMsg(j.error || 'Search failed'); setBusy(false); return }
      setStudios(j.studios); setSel('')
      setMsg(`${j.count} studios found ${uk ? 'across the UK' : `within ${r} km of ${p}`}`)
      if (map.current && !uk) map.current.setView([j.centre.lat, j.centre.lon], r <= 10 ? 12 : r <= 25 ? 11 : r <= 50 ? 10 : 9)
      else if (map.current) map.current.setView([54.2, -2.5], 6)
    } catch { setMsg('Search failed. Try again in a moment.') }
    setBusy(false)
  }

  const shown = useMemo(() => studios.filter(s => {
    const st = outreach[s.id]?.status || 'new'
    return (filter === 'all' || st === filter) && (!q || `${s.name} ${s.address}`.toLowerCase().includes(q.toLowerCase()))
  }), [studios, outreach, filter, q])

  useEffect(() => {
    if (!mapReady || !layer.current) return
    const L = window.L
    layer.current.clearLayers(); markers.current = {}
    shown.slice(0, 1500).forEach(s => {
      const c = STATUS[outreach[s.id]?.status || 'new'].color
      const m = L.circleMarker([s.lat, s.lon], { radius: s.id === sel ? 11 : 7, color: s.id === sel ? '#fff' : '#000', weight: s.id === sel ? 3 : 1, fillColor: c, fillOpacity: 0.95 })
      m.bindTooltip(s.name).on('click', () => setSel(s.id)); m.addTo(layer.current); markers.current[s.id] = m
    })
  }, [shown, outreach, sel, mapReady])

  async function save(s: Studio, patch: Partial<Out>) {
    const next = { status: outreach[s.id]?.status || 'new', notes: outreach[s.id]?.notes || '', ...patch }
    setOutreach(o => ({ ...o, [s.id]: next }))
    await fetch('/api/admin/studio-outreach', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.id, name: s.name, ...next }) })
  }
  function focus(s: Studio) { setSel(s.id); map.current?.setView([s.lat, s.lon], Math.max(map.current.getZoom(), 14)) }
  function pitch(s: Studio) {
    return `Hi ${s.name} team,\n\nWe're KONG Tattoo Care, a UK tattoo aftercare brand developed with professional artists (Expert Tattoo Glide, Tattoo Balm, Foam Cleanser and more). We'd love to send your studio some samples and set up a studio partner code for your clients.\n\nWould you be open to that? Happy to post a sample pack to you at no cost.\n\nThanks,\nKONG Tattoo Care UK\nwww.kongtattoocareglobal.com`
  }
  const counts = useMemo(() => { const c: Record<string, number> = {}; studios.forEach(s => { const k = outreach[s.id]?.status || 'new'; c[k] = (c[k] || 0) + 1 }); return c }, [studios, outreach])
  const cur = studios.find(s => s.id === sel)

  return (
    <div style={{ color: '#fff' }}>
      <div className="adm-head"><div><h1>Studio Finder</h1><small>Find tattoo studios to reach out to. Starts in Newcastle, then spread across the UK.</small></div></div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <input style={{ ...inp, flex: '1 1 220px' }} value={place} onChange={e => setPlace(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()} placeholder="Town, city or postcode" />
        <select style={inp} value={radius} onChange={e => setRadius(Number(e.target.value))}>{[5, 10, 15, 25, 50, 100].map(r => <option key={r} value={r}>{r} km</option>)}</select>
        <button style={btn} disabled={busy} onClick={() => search()}>Search area</button>
        <button style={ghost} disabled={busy} onClick={() => { setPlace('Newcastle upon Tyne'); search('Newcastle upon Tyne', 15) }}>Newcastle</button>
        <button style={ghost} disabled={busy} onClick={() => search(place, radius, true)}>Whole UK</button>
      </div>
      {msg && <div style={{ fontSize: 13, color: '#aaa', marginBottom: 10 }}>{msg}</div>}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        <button style={{ ...ghost, padding: '5px 10px', ...(filter === 'all' ? { borderColor: '#C8FF00', color: '#C8FF00' } : {}) }} onClick={() => setFilter('all')}>All ({studios.length})</button>
        {Object.entries(STATUS).map(([k, v]) => <button key={k} style={{ ...ghost, padding: '5px 10px', ...(filter === k ? { borderColor: v.color, color: v.color } : {}) }} onClick={() => setFilter(k)}>{v.label} ({counts[k] || 0})</button>)}
        <input style={{ ...inp, marginLeft: 'auto', padding: '5px 10px' }} value={q} onChange={e => setQ(e.target.value)} placeholder="Filter by name or address" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.5fr) minmax(300px,1fr)', gap: 12, alignItems: 'start' }} className="sf-grid">
        <div style={{ ...box, overflow: 'hidden', position: 'sticky', top: 12 }}><div ref={mapEl} style={{ height: 'min(72vh,680px)', background: '#0b0b0b' }} /></div>
        <div style={{ display: 'grid', gap: 8, maxHeight: 'min(72vh,680px)', overflowY: 'auto', paddingRight: 4 }}>
          {shown.length === 0 && <div style={{ ...box, padding: 16, color: '#888', fontSize: 13 }}>{busy ? 'Searching…' : 'No studios match.'}</div>}
          {shown.slice(0, 400).map(s => {
            const o = outreach[s.id], open = s.id === sel
            return (
              <div key={s.id} style={{ ...box, padding: 12, borderColor: open ? '#C8FF00' : '#222' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }} onClick={() => focus(s)}>
                  <span style={{ width: 10, height: 10, borderRadius: 10, background: STATUS[o?.status || 'new'].color, flexShrink: 0 }} />
                  <b style={{ fontSize: 14, flex: 1 }}>{s.name}</b><span style={{ fontSize: 11, color: '#777' }}>{s.km} km</span>
                </div>
                <div style={{ fontSize: 12, color: '#888', margin: '4px 0 0 18px' }}>{s.address || 'No address listed'}</div>
                {open && (
                  <div style={{ marginTop: 10, display: 'grid', gap: 8, fontSize: 13 }}>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {s.website && <a style={{ color: '#C8FF00' }} href={s.website} target="_blank" rel="noreferrer">Website</a>}
                      {s.instagram && <a style={{ color: '#C8FF00' }} href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>}
                      {s.email && <a style={{ color: '#C8FF00' }} href={`mailto:${s.email}`}>{s.email}</a>}
                      {s.phone && <a style={{ color: '#C8FF00' }} href={`tel:${s.phone}`}>{s.phone}</a>}
                      <a style={{ color: '#C8FF00' }} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name + ' ' + s.address)}`} target="_blank" rel="noreferrer">Google Maps</a>
                    </div>
                    {!s.website && !s.instagram && !s.email && !s.phone && <div style={{ color: '#888' }}>No contact details listed. Use the Google Maps link to find them.</div>}
                    {s.hours && <div style={{ color: '#888' }}>Hours: {s.hours}</div>}
                    <select style={inp} value={o?.status || 'new'} onChange={e => save(s, { status: e.target.value })}>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
                    <textarea style={{ ...inp, minHeight: 56 }} placeholder="Notes (who you spoke to, follow-up date…)" defaultValue={o?.notes || ''} onBlur={e => e.target.value !== (o?.notes || '') && save(s, { notes: e.target.value })} />
                    <button style={ghost} onClick={() => { navigator.clipboard?.writeText(pitch(s)); setMsg(`Outreach message for ${s.name} copied`) }}>Copy outreach message</button>
                  </div>
                )}
              </div>
            )
          })}
          {shown.length > 400 && <div style={{ fontSize: 12, color: '#777' }}>Showing the nearest 400. Use the filters or search a smaller area.</div>}
        </div>
      </div>
      <style>{`@media(max-width:1000px){.sf-grid{grid-template-columns:1fr!important}}`}</style>
      <div style={{ fontSize: 11, color: '#555', marginTop: 12 }}>Studio data © OpenStreetMap contributors. Coverage is good but not complete, so check the Google Maps link for studios with missing details.</div>
    </div>
  )
}
