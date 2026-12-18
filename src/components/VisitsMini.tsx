'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface V { id: string; first: number; last: number; cc: string; city: string; device: string; browser: string; source: string; landing: string }
const flag = (cc: string) => cc.length === 2 ? String.fromCodePoint(...cc.toUpperCase().split('').map(c => 127397 + c.charCodeAt(0))) : '🌐'
const ago = (t: number) => { const s = Math.max(0, Math.floor(Date.now() / 1000 - t)); if (s < 60) return 'just now'; if (s < 3600) return `${Math.floor(s / 60)}m ago`; if (s < 86400) return `${Math.floor(s / 3600)}h ago`; return `${Math.floor(s / 86400)}d ago` }

export default function VisitsMini() {
  const [v, setV] = useState<V[]>([])
  useEffect(() => {
    const load = () => fetch('/api/admin/visits', { cache: 'no-store' }).then(r => r.json()).then(d => setV(d.visits || [])).catch(() => {})
    load(); const t = setInterval(load, 30000); return () => clearInterval(t)
  }, [])
  const now = Date.now() / 1000
  const live = v.filter(x => now - x.last < 300).length
  const today = v.filter(x => now - x.first < 86400).length
  return (
    <div className="adm-card" style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div className="adm-card-title" style={{ margin: 0 }}>Last visits <span className="adm-muted" style={{ fontWeight: 400 }}>· {live} on site now · {today} in 24h</span></div>
        <Link href="/admin/visits" className="adm-btn" style={{ padding: '6px 14px', fontSize: 12 }}>Open Last Visits</Link>
      </div>
      {v.length === 0 ? <div className="adm-muted" style={{ marginTop: 10 }}>No visits yet. They appear here as people arrive.</div> : v.slice(0, 5).map(x => (
        <div key={`${x.id}-${x.first}`} style={{ display: 'flex', gap: 10, justifyContent: 'space-between', alignItems: 'baseline', padding: '9px 0', borderTop: '1px solid #ffffff14', fontSize: 13, flexWrap: 'wrap' }}>
          <span>{flag(x.cc)} {x.city || x.cc || 'Unknown'}</span>
          <span className="adm-muted">{x.device} · {x.browser}</span>
          <span className="adm-muted">{x.source}</span>
          <span className="adm-muted" style={{ overflowWrap: 'anywhere' }}>{x.landing}</span>
          <span style={{ color: now - x.last < 300 ? '#baff39' : undefined }}>{now - x.last < 300 ? 'Live' : ago(x.last)}</span>
        </div>
      ))}
    </div>
  )
}
