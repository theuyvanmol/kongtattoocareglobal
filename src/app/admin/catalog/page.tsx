'use client'
import { useEffect, useState } from 'react'

interface P {
  id?: string; name: string; handle: string; description: string; price: number; compareAt: number
  images: string[]; tags: string; type: string; collection: string; sku: string
  inStock: boolean; active: boolean; seoTitle: string; seoDescription: string
}
const blank: P = { name: '', handle: '', description: '', price: 0, compareAt: 0, images: [], tags: '', type: '', collection: 'renew', sku: '', inStock: true, active: true, seoTitle: '', seoDescription: '' }
const COLLECTIONS = ['renew', 'numb', 'glow', 'defend', 'expert']

const box: React.CSSProperties = { background: '#0e0e0e', border: '1px solid #222', borderRadius: 10, padding: 16 }
const inp: React.CSSProperties = { width: '100%', background: '#050505', border: '1px solid #2a2a2a', borderRadius: 6, color: '#fff', padding: '8px 10px', fontSize: 13, boxSizing: 'border-box' }
const lbl: React.CSSProperties = { display: 'block', fontSize: 11, color: '#888', margin: '10px 0 4px' }
const btn: React.CSSProperties = { background: '#C8FF00', color: '#000', border: 0, borderRadius: 6, padding: '9px 16px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }
const ghost: React.CSSProperties = { ...btn, background: 'transparent', color: '#ccc', border: '1px solid #333' }

export default function CatalogAdmin() {
  const [list, setList] = useState<P[]>([])
  const [source, setSource] = useState('')
  const [edit, setEdit] = useState<P | null>(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [imp, setImp] = useState<{ handle: string; title: string; done: boolean }[] | null>(null)

  async function load() {
    const r = await fetch('/api/admin/catalog'); const j = await r.json()
    if (!r.ok) { setMsg(j.error || 'Could not load products'); return }
    setList(j.products); setSource(j.source)
  }
  useEffect(() => { load() }, [])

  async function save() {
    if (!edit) return
    setBusy(true); setMsg('')
    const r = await fetch('/api/admin/catalog', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(edit) })
    const j = await r.json(); setBusy(false)
    if (!r.ok) { setMsg(j.error || 'Save failed'); return }
    setMsg('Saved to Stripe'); setEdit(null); load()
  }
  async function archive(id: string) {
    if (!confirm('Hide this product from the shop? Sales history is kept in Stripe.')) return
    await fetch(`/api/admin/catalog?id=${id}`, { method: 'DELETE' }); load()
  }
  async function upload(files: FileList | null) {
    if (!files || !edit) return
    setBusy(true); setMsg('')
    const urls: string[] = []
    for (const f of Array.from(files)) {
      const fd = new FormData(); fd.append('file', f)
      const r = await fetch('/api/admin/catalog/upload', { method: 'POST', body: fd }); const j = await r.json()
      if (!r.ok) { setMsg(j.error || 'Upload failed'); break }
      urls.push(j.url)
    }
    setEdit(e => e && { ...e, images: [...e.images, ...urls] }); setBusy(false)
  }
  async function loadImport() {
    const r = await fetch('/api/admin/catalog/import'); const j = await r.json()
    if (!r.ok) { setMsg(j.error || 'Could not read the Shopify catalogue'); return }
    setImp(j.products)
  }
  async function runImport() {
    if (!imp) return
    setBusy(true); setMsg('')
    for (const p of imp.filter(x => !x.done)) {
      setMsg(`Copying ${p.title}…`)
      const r = await fetch('/api/admin/catalog/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ handle: p.handle }) })
      const j = await r.json()
      if (!r.ok) { setMsg(`${p.title}: ${j.error}`); setBusy(false); return }
      setImp(cur => cur && cur.map(x => x.handle === p.handle ? { ...x, done: true } : x))
    }
    setMsg('All products copied to Stripe'); setBusy(false); load()
  }
  const set = <K extends keyof P>(k: K, v: P[K]) => setEdit(e => e && { ...e, [k]: v })

  return (
    <div style={{ color: '#fff', maxWidth: 980 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22 }}>Products</h1>
          <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
            Saved to Stripe. The shop is currently reading from <b style={{ color: source === 'stripe' ? '#C8FF00' : '#ffb020' }}>{source === 'stripe' ? 'Stripe' : 'Shopify (switch pending)'}</b>.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={ghost} onClick={loadImport}>Copy from Shopify</button>
          <button style={btn} onClick={() => setEdit({ ...blank })}>+ New product</button>
        </div>
      </div>
      {msg && <div style={{ ...box, marginTop: 12, fontSize: 13 }}>{msg}</div>}

      {imp && (
        <div style={{ ...box, marginTop: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Copy products from Shopify into Stripe</div>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 10 }}>Copies name, price, description, tags and photos (photos are saved to KONG storage). Products already in Stripe are skipped, so this is safe to run twice.</div>
          {imp.map(p => <div key={p.handle} style={{ fontSize: 13, padding: '3px 0' }}>{p.done ? '✓' : '•'} {p.title}</div>)}
          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            <button style={btn} disabled={busy || imp.every(p => p.done)} onClick={runImport}>{imp.every(p => p.done) ? 'All copied' : busy ? 'Copying…' : 'Copy now'}</button>
            <button style={ghost} onClick={() => setImp(null)}>Close</button>
          </div>
        </div>
      )}

      {edit ? (
        <div style={{ ...box, marginTop: 14 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{edit.id ? 'Edit product' : 'New product'}</div>
          <label style={lbl}>Name</label><input style={inp} value={edit.name} onChange={e => set('name', e.target.value)} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 10 }}>
            <div><label style={lbl}>Price (£)</label><input style={inp} type="number" step="0.01" value={edit.price} onChange={e => set('price', Number(e.target.value))} /></div>
            <div><label style={lbl}>Was price (£, optional)</label><input style={inp} type="number" step="0.01" value={edit.compareAt} onChange={e => set('compareAt', Number(e.target.value))} /></div>
            <div><label style={lbl}>Range</label>
              <select style={inp} value={edit.collection} onChange={e => set('collection', e.target.value)}>{COLLECTIONS.map(c => <option key={c}>{c}</option>)}</select></div>
            <div><label style={lbl}>SKU</label><input style={inp} value={edit.sku} onChange={e => set('sku', e.target.value)} /></div>
          </div>
          <label style={lbl}>Description (blank line = new paragraph)</label>
          <textarea style={{ ...inp, minHeight: 120 }} value={edit.description} onChange={e => set('description', e.target.value)} />
          <label style={lbl}>Photos (first one is the main photo)</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {edit.images.map((u, i) => (
              <div key={u} style={{ position: 'relative' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u} alt="" style={{ width: 84, height: 84, objectFit: 'cover', borderRadius: 6, border: '1px solid #333' }} />
                <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                  {i > 0 && <button style={{ ...ghost, padding: '1px 6px', fontSize: 11 }} onClick={() => set('images', [u, ...edit.images.filter(x => x !== u)])}>main</button>}
                  <button style={{ ...ghost, padding: '1px 6px', fontSize: 11 }} onClick={() => set('images', edit.images.filter(x => x !== u))}>remove</button>
                </div>
              </div>
            ))}
            <label style={{ ...ghost, display: 'flex', alignItems: 'center', height: 84, boxSizing: 'border-box', cursor: 'pointer' }}>
              + Add photos<input type="file" accept="image/*" multiple hidden onChange={e => { upload(e.target.files); e.target.value = '' }} />
            </label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 10 }}>
            <div><label style={lbl}>Tags (comma separated)</label><input style={inp} value={edit.tags} onChange={e => set('tags', e.target.value)} /></div>
            <div><label style={lbl}>URL name</label><input style={inp} value={edit.handle} placeholder="auto from name" onChange={e => set('handle', e.target.value)} /></div>
          </div>
          <label style={lbl}>Google title (optional)</label><input style={inp} value={edit.seoTitle} onChange={e => set('seoTitle', e.target.value)} />
          <label style={lbl}>Google description (optional)</label><textarea style={{ ...inp, minHeight: 60 }} value={edit.seoDescription} onChange={e => set('seoDescription', e.target.value)} />
          <div style={{ display: 'flex', gap: 18, margin: '12px 0', fontSize: 13 }}>
            <label><input type="checkbox" checked={edit.inStock} onChange={e => set('inStock', e.target.checked)} /> In stock</label>
            <label><input type="checkbox" checked={edit.active} onChange={e => set('active', e.target.checked)} /> Visible in shop</label>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={btn} disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save to Stripe'}</button>
            <button style={ghost} onClick={() => { setEdit(null); setMsg('') }}>Cancel</button>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 14, display: 'grid', gap: 8 }}>
          {list.length === 0 && <div style={{ ...box, color: '#888', fontSize: 13 }}>No products in Stripe yet. Use “Copy from Shopify” to bring them across.</div>}
          {list.map(p => (
            <div key={p.id} style={{ ...box, display: 'flex', gap: 12, alignItems: 'center', opacity: p.active ? 1 : 0.5 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.images[0] ? <img src={p.images[0]} alt="" style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 6 }} /> : <div style={{ width: 52, height: 52, background: '#1a1a1a', borderRadius: 6 }} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: '#888' }}>£{p.price.toFixed(2)} · {p.collection || 'no range'} · {p.inStock ? 'in stock' : 'out of stock'}{p.active ? '' : ' · hidden'}</div>
              </div>
              <button style={ghost} onClick={() => setEdit(p)}>Edit</button>
              {p.active && p.id && <button style={ghost} onClick={() => archive(p.id!)}>Hide</button>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
