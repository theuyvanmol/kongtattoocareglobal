'use client'
import { useEffect, useState } from 'react'

interface GA {
  days: number; liveNow: number
  liveCountries: { country: string; users: number }[]
  totals: { users: number; sessions: number; views: number; engagement: number; avgDuration: number; purchases: number; revenue: number }
  daily: { date: string; users: number; sessions: number }[]
  pages: { path: string; views: number }[]
  sources: { channel: string; sessions: number }[]
  countries: { country: string; users: number }[]
}

const card: React.CSSProperties = { background: '#141414', border: '1px solid #222', borderRadius: 12, padding: 18 }
const lbl: React.CSSProperties = { fontSize: 11, color: '#777', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 6 }

function List({ title, items }: { title: string; items: [string, number][] }) {
  const max = Math.max(1, ...items.map(i => i[1]))
  return (
    <div style={card}>
      <div style={lbl}>{title}</div>
      {items.length === 0 && <div style={{ color: '#555', fontSize: 13 }}>No data yet</div>}
      {items.map(([k, v]) => (
        <div key={k} style={{ margin: '8px 0', fontSize: 13, color: '#ccc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{k}</span><b>{v}</b>
          </div>
          <div style={{ height: 3, background: '#222', borderRadius: 2, marginTop: 4 }}>
            <div style={{ height: 3, width: `${(v / max) * 100}%`, background: '#E61E32', borderRadius: 2 }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function GaPanel() {
  const [days, setDays] = useState(28)
  const [data, setData] = useState<GA | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    let off = false
    const load = () =>
      fetch(`/api/admin/ga?days=${days}`).then(r => r.json()).then(d => {
        if (off) return
        if (d.error) setErr(d.error); else { setErr(''); setData(d) }
      }).catch(e => !off && setErr(String(e)))
    load()
    const t = setInterval(() => { if (!document.hidden) load() }, 300000)
    return () => { off = true; clearInterval(t) }
  }, [days])

  if (err) return <div style={{ ...card, color: '#e88', fontSize: 13, marginBottom: 24 }}>Google Analytics: {err}</div>
  if (!data) return <div style={{ ...card, color: '#777', fontSize: 13, marginBottom: 24 }}>Loading Google Analytics…</div>

  const T = data.totals
  const maxD = Math.max(1, ...data.daily.map(d => d.sessions))
  const stat = (l: string, v: string) => (
    <div style={card}><div style={lbl}>{l}</div><div style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>{v}</div></div>
  )

  return (
    <section style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 0 12px', flexWrap: 'wrap', gap: 8 }}>
        <h2 style={{ fontSize: 16, color: '#fff' }}>Website traffic · Google Analytics</h2>
        <div style={{ display: 'flex', gap: 6 }}>
          {[7, 28, 90].map(d => (
            <button key={d} onClick={() => setDays(d)} style={{ padding: '5px 12px', borderRadius: 7, border: '1px solid #2a2a2a', background: days === d ? '#E61E32' : '#141414', color: '#fff', fontSize: 12, cursor: 'pointer' }}>{d}d</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 12 }}>
        <div style={{ ...card, borderColor: '#E61E32' }}>
          <div style={lbl}>● Live now</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>{data.liveNow}</div>
        </div>
        {stat('Visitors', T.users.toLocaleString())}
        {stat('Sessions', T.sessions.toLocaleString())}
        {stat('Page views', T.views.toLocaleString())}
        {stat('Engagement', `${Math.round(T.engagement * 100)}%`)}
        {stat('Avg. time', `${Math.floor(T.avgDuration / 60)}m ${Math.round(T.avgDuration % 60)}s`)}
        {stat('GA purchases', T.purchases.toLocaleString())}
      </div>
      <div style={{ ...card, marginTop: 12 }}>
        <div style={lbl}>Sessions per day</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 90 }}>
          {data.daily.map(d => (
            <div key={d.date} title={`${d.date}: ${d.sessions} sessions`} style={{ flex: 1, minWidth: 1, height: `${Math.max(3, (d.sessions / maxD) * 100)}%`, background: '#E61E32', borderRadius: 2 }} />
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12, marginTop: 12 }}>
        <List title="Live now by country" items={data.liveCountries.map(c => [c.country, c.users])} />
        <List title="Top countries" items={data.countries.map(c => [c.country, c.users])} />
        <List title="Top pages" items={data.pages.map(p => [p.path, p.views])} />
        <List title="Traffic sources" items={data.sources.map(s => [s.channel, s.sessions])} />
      </div>
    </section>
  )
}
