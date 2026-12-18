'use client'
import { useEffect, useMemo, useState } from 'react'

interface Studio { id: string; name: string; address: string; phone: string; email: string; website: string; instagram: string; km: number; rating?: number; reviews?: number }
interface Draft { id: string; name: string; city: string; website: string; instagram: string; emails: string[]; styles: string[]; subject: string; body: string; to: string; status: string; updated: string }

const box: React.CSSProperties = { background: '#111', border: '1px solid #222', borderRadius: 10, padding: 14 }
const inp: React.CSSProperties = { background: '#050505', border: '1px solid #2a2a2a', borderRadius: 6, color: '#fff', padding: '8px 10px', fontSize: 13, width: '100%' }
const btn: React.CSSProperties = { background: '#baff39', color: '#000', border: 0, borderRadius: 6, padding: '8px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }
const ghost: React.CSSProperties = { ...btn, background: 'transparent', color: '#ccc', border: '1px solid #333' }

export default function StudioOutreach() {
  const [place, setPlace] = useState('Newcastle upon Tyne')
  const [radius, setRadius] = useState(15)
  const [studios, setStudios] = useState<Studio[]>([])
  const [drafts, setDrafts] = useState<Record<string, Draft>>({})
  const [sender, setSender] = useState('')
  const [busy, setBusy] = useState(false)
  const [working, setWorking] = useState('')
  const [msg, setMsg] = useState('')
  const [open, setOpen] = useState('')
  const [show, setShow] = useState('all')

  useEffect(() => {
    try { setSender(localStorage.getItem('kong_outreach_sender') || '') } catch { /* ignore */ }
    fetch('/api/admin/studio-drafts').then(r => r.json()).then(j => setDrafts(j.drafts || {})).catch(() => {})
  }, [])

  async function search() {
    setBusy(true); setMsg('Searching…')
    try {
      const j = await fetch(`/api/admin/studio-finder?place=${encodeURIComponent(place)}&radius=${radius}`).then(r => r.json())
      if (j.error) throw new Error(j.error)
      setStudios(j.studios || []); setMsg(`${j.count} studios found${j.source === 'google' ? ' (Google Maps)' : ' (OpenStreetMap, may be incomplete)'}`)
    } catch (e) { setMsg(e instanceof Error ? e.message : 'Search failed') }
    setBusy(false)
  }

  async function enrich(s: Studio) {
    setWorking(s.id)
    try {
      const j = await fetch('/api/admin/studio-enrich', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.id, name: s.name, website: s.website, address: s.address, rating: s.rating, reviews: s.reviews, sender }) }).then(r => r.json())
      if (j.draft) { const d = j.draft as Draft; if (!d.to && s.email) d.to = s.email; setDrafts(x => ({ ...x, [s.id]: d })); setOpen(s.id) }
      else setMsg(j.error || 'Could not draft')
    } catch { setMsg('Could not draft') }
    setWorking('')
  }

  async function all() {
    const todo = studios.filter(s => !drafts[s.id]).slice(0, 25)
    if (!todo.length) { setMsg('Every studio in this search already has a draft'); return }
    setMsg(`Drafting ${todo.length} studios…`)
    for (let i = 0; i < todo.length; i++) { await enrich(todo[i]); setMsg(`Drafted ${i + 1} of ${todo.length}`) }
    setMsg(`Done: ${todo.length} drafts ready to review`)
  }

  async function patch(id: string, p: Partial<Draft>) {
    setDrafts(x => ({ ...x, [id]: { ...x[id], ...p } }))
    await fetch('/api/admin/studio-drafts', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...p }) }).catch(() => {})
  }

  async function markSent(s: { id: string; name: string }) {
    await patch(s.id, { status: 'sent' })
    await fetch('/api/admin/studio-outreach', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.id, name: s.name, status: 'contacted', notes: 'Outreach email sent' }) }).catch(() => {})
  }

  const rows = useMemo(() => {
    const ids = new Set(studios.map(s => s.id))
    const extra = Object.values(drafts).filter(d => !ids.has(d.id)).map(d => ({ id: d.id, name: d.name, address: d.city, phone: '', email: '', website: d.website, instagram: d.instagram, km: 0 } as Studio))
    const list = [...studios, ...extra]
    return list.filter(s => show === 'all' ? true : show === 'drafted' ? !!drafts[s.id] && drafts[s.id].status === 'draft' : show === 'sent' ? drafts[s.id]?.status === 'sent' : !drafts[s.id])
  }, [studios, drafts, show])

  const mailto = (d: Draft) => `mailto:${encodeURIComponent(d.to || '')}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`

  return (
    <div style={{ color: '#fff' }}>
      <div className="adm-head"><div><h1>Studio Outreach</h1><small>Find UK tattoo studios, collect their details and get a tailored partnership email ready to review. Nothing is sent automatically.</small></div></div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <input style={{ ...inp, flex: '1 1 220px', width: 'auto' }} value={place} onChange={e => setPlace(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()} placeholder="Town, city or postcode" />
        <select style={{ ...inp, width: 'auto' }} value={radius} onChange={e => setRadius(Number(e.target.value))}>{[5, 10, 15, 25, 50].map(r => <option key={r} value={r}>{r} km</option>)}</select>
        <button style={btn} disabled={busy} onClick={search}>Find studios</button>
        <button style={ghost} disabled={busy || !studios.length} onClick={all}>Draft emails for up to 25</button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
        <input style={{ ...inp, flex: '1 1 220px', width: 'auto' }} value={sender} onChange={e => { setSender(e.target.value); try { localStorage.setItem('kong_outreach_sender', e.target.value) } catch { /* ignore */ } }} placeholder="Sign emails as (your name), applies to new drafts" />
        {(['all', 'new', 'drafted', 'sent'] as const).map(k => <button key={k} style={show === k ? btn : ghost} onClick={() => setShow(k)}>{k === 'all' ? 'All' : k === 'new' ? 'No draft' : k === 'drafted' ? 'To review' : 'Sent'}</button>)}
      </div>
      {msg && <div style={{ fontSize: 13, color: '#baff39', marginBottom: 10 }}>{msg}</div>}

      <div style={{ display: 'grid', gap: 8 }}>
        {rows.length === 0 && <div style={{ ...box, color: '#777' }}>Search an area to list studios. Drafts you make stay saved here.</div>}
        {rows.slice(0, 200).map(s => {
          const d = drafts[s.id]
          return (
            <div key={s.id} style={box}>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ minWidth: 0 }}>
                  <strong>{s.name}</strong> {d?.status === 'sent' && <span className="adm-badge">Sent</span>}
                  <div style={{ fontSize: 12, color: '#888', overflowWrap: 'anywhere' }}>{s.address}{s.km ? ` · ${s.km} km` : ''}{s.rating ? ` · ${s.rating}★ (${s.reviews})` : ''}</div>
                  <div style={{ fontSize: 12, color: '#888', overflowWrap: 'anywhere' }}>
                    {s.website ? <a href={s.website} target="_blank" rel="noopener noreferrer" style={{ color: '#baff39' }}>{s.website.replace(/^https?:\/\/(www\.)?/, '')}</a> : 'No website listed'}
                    {d?.emails?.length ? ` · ${d.emails[0]}` : d ? ' · no email found' : ''}
                    {d?.styles?.length ? ` · ${d.styles.join(', ')}` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button style={d ? ghost : btn} disabled={working === s.id} onClick={() => d ? setOpen(open === s.id ? '' : s.id) : enrich(s)}>{working === s.id ? 'Working…' : d ? (open === s.id ? 'Hide draft' : 'View draft') : 'Find details and draft'}</button>
                </div>
              </div>
              {d && open === s.id && (
                <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                  <input style={inp} value={d.to} onChange={e => setDrafts(x => ({ ...x, [s.id]: { ...d, to: e.target.value } }))} onBlur={e => patch(s.id, { to: e.target.value })} placeholder="To (add the studio's email if none was found)" />
                  <input style={inp} value={d.subject} onChange={e => setDrafts(x => ({ ...x, [s.id]: { ...d, subject: e.target.value } }))} onBlur={e => patch(s.id, { subject: e.target.value })} />
                  <textarea style={{ ...inp, minHeight: 300, lineHeight: 1.5 }} value={d.body} onChange={e => setDrafts(x => ({ ...x, [s.id]: { ...d, body: e.target.value } }))} onBlur={e => patch(s.id, { body: e.target.value })} />
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <a style={{ ...btn, textDecoration: 'none' }} href={mailto(d)}>Open in my email</a>
                    <button style={ghost} onClick={() => { navigator.clipboard?.writeText(`Subject: ${d.subject}\n\n${d.body}`).then(() => setMsg('Draft copied')).catch(() => {}) }}>Copy</button>
                    {d.instagram && <a style={{ ...ghost, textDecoration: 'none' }} href={d.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
                    <button style={ghost} onClick={() => markSent(s)}>Mark as sent</button>
                    <button style={ghost} onClick={() => enrich(s)}>Redraft</button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div style={{ fontSize: 11, color: '#555', marginTop: 12 }}>Check each email before sending. Many studios are sole traders, so keep messages relevant and always honour &quot;no thanks&quot; replies (UK PECR and GDPR).</div>
    </div>
  )
}
