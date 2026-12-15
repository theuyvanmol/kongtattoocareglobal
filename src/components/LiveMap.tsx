'use client'
import { useEffect, useMemo, useState } from 'react'
import { LAND, LAND_HOLES, locate } from '@/lib/geo'

interface Live { liveNow: number; places: { country: string; city: string; users: number }[] }

const W = 720, H = 360
const px = (lon: number) => ((lon + 180) / 360) * W
const py = (lat: number) => ((90 - lat) / 180) * H
const inBox = (b: number[], lat: number, lon: number) => lat >= b[0] && lat <= b[1] && lon >= b[2] && lon <= b[3]

export default function LiveMap() {
  const [data, setData] = useState<Live | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    let off = false
    const load = () => fetch('/api/admin/ga-live').then(r => r.json()).then(d => {
      if (off) return
      if (d.error) setErr(d.error); else { setErr(''); setData(d) }
    }).catch(e => !off && setErr(String(e)))
    load()
    const t = setInterval(() => { if (!document.hidden) load() }, 60000)
    return () => { off = true; clearInterval(t) }
  }, [])

  const land = useMemo(() => {
    const dots: [number, number][] = []
    for (let lat = 82; lat >= -56; lat -= 3)
      for (let lon = -178; lon <= 178; lon += 3)
        if (LAND.some(b => inBox(b, lat, lon)) && !LAND_HOLES.some(b => inBox(b, lat, lon))) dots.push([px(lon), py(lat)])
    return dots
  }, [])

  const markers = (data?.places || []).map(p => ({ ...p, pos: locate(p.country, p.city) })).filter(p => p.pos)
  const box: React.CSSProperties = { background: '#161616', border: '1px solid #222', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }

  return (
    <div style={box}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid #1e1e1e' }}>
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#C8FF00', boxShadow: '0 0 8px #C8FF00' }} />
        <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Live visitors map</span>
        <span style={{ marginLeft: 'auto', color: '#C8FF00', fontWeight: 700, fontSize: 20 }}>{data?.liveNow ?? '–'}</span>
        <span style={{ color: '#777', fontSize: 12 }}>on the site now · Google Analytics</span>
      </div>
      {err ? <div style={{ padding: 18, color: '#e88', fontSize: 13 }}>Google Analytics: {err}</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(200px,1fr)' }} className="livemap-grid">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of current website visitors" style={{ width: '100%', height: 'auto', display: 'block', background: '#0d0d0d' }}>
            {land.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.4} fill="#2b2b2b" />)}
            {markers.map((m, i) => {
              const [lat, lon] = m.pos as [number, number]
              const r = 4 + Math.min(8, m.users * 1.5)
              return (
                <g key={i}>
                  <circle cx={px(lon)} cy={py(lat)} r={r} fill="#E61E32" opacity={0.25}><animate attributeName="r" values={`${r};${r + 9};${r}`} dur="2.4s" repeatCount="indefinite" /></circle>
                  <circle cx={px(lon)} cy={py(lat)} r={3.2} fill="#E61E32" stroke="#fff" strokeWidth={0.8} />
                </g>
              )
            })}
          </svg>
          <div style={{ padding: '12px 18px', maxHeight: 360, overflow: 'auto' }}>
            <div style={{ fontSize: 10, letterSpacing: 1.3, textTransform: 'uppercase', color: '#555', marginBottom: 8 }}>Where they are</div>
            {(data?.places.length ?? 0) === 0 && <div style={{ color: '#666', fontSize: 13 }}>{data ? 'No one on the site right now.' : 'Loading…'}</div>}
            {data?.places.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13, color: '#ccc', padding: '6px 0', borderBottom: '1px solid #1a1a1a' }}>
                <span>{p.city && p.city !== '(not set)' ? `${p.city}, ` : ''}{p.country}</span><b style={{ color: '#fff' }}>{p.users}</b>
              </div>
            ))}
          </div>
        </div>
      )}
      <style>{'@media(max-width:720px){.livemap-grid{grid-template-columns:1fr!important}}'}</style>
    </div>
  )
}
