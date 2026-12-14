'use client'
import { useEffect, useState } from 'react'

interface Customer {
  id: number
  email: string
  name: string
  ordersCount: number
  totalSpent: number
  created: string
  acceptsMarketing: boolean
  phone?: string
  country?: string
  city?: string
  lastOrder?: string
  codes?: string[]
}

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [subs, setSubs] = useState<{ email: string; date: string }[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch('/api/admin/subscribers').then(r => r.json()).then(d => setSubs(d.subscribers || [])).catch(() => {})
    fetch('/api/admin/customers').then(r => r.json()).then(d => {
      setCustomers(d.customers || [])
      if (d.error) setErr(d.error)
      setLoading(false)
    })
  }, [])

  const filtered = customers.filter(c => {
    if (search) {
      const q = search.toLowerCase()
      if (!c.email?.toLowerCase().includes(q) && !c.name?.toLowerCase().includes(q)) return false
    }
    if (filter === 'marketing') return c.acceptsMarketing
    if (filter === 'repeat') return c.ordersCount > 1
    return true
  })

  const fmtDate = (s: string) => new Date(s).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  const totalSpentAll = customers.reduce((s, c) => s + c.totalSpent, 0)
  const marketingCount = customers.filter(c => c.ordersCount > 1).length

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Customers</h1>
          <small>{filtered.length} of {customers.length} customers</small>
        </div>
      </div>

      <div className="adm-stats" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
        <div className="adm-stat">
          <b>{customers.length}</b>
          <span>Total customers</span>
        </div>
        <div className="adm-stat lime">
          <b>{marketingCount}</b>
          <span>Repeat buyers</span>
        </div>
        <div className="adm-stat red">
          <b>£{totalSpentAll.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b>
          <span>Total lifetime revenue</span>
        </div>
      </div>

      <div className="adm-filters">
        <input
          placeholder="Search by name or email…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1 }}
        />
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All customers</option>
          <option value="repeat">Repeat buyers</option>
        </select>
      </div>

      {err && <div className="adm-empty" style={{ color: '#e88' }}>Stripe: {err}</div>}
      {loading ? (
        <div className="adm-loading">Loading customers…</div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Codes used</th>
                <th>First order</th>
                <th>Orders</th>
                <th>Total spent</th>
                
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8}><div className="adm-empty">No customers found</div></td></tr>
              ) : filtered.map(c => (
                <tr key={c.id}>
                  <td style={{ color: '#fff', fontWeight: 500 }}>{c.name || 'Guest'}</td>
                  <td className="adm-muted">{c.email}</td>
                  <td className="adm-muted">{c.phone || '—'}</td>
                  <td className="adm-muted">{[c.city, c.country].filter(Boolean).join(', ') || '—'}</td>
                  <td className="adm-muted">{c.codes && c.codes.length ? c.codes.join(', ') : '—'}</td>
                  <td className="adm-muted">{fmtDate(c.created)}</td>
                  <td style={{ color: c.ordersCount > 1 ? '#C8FF00' : '#ccc' }}>{c.ordersCount}</td>
                  <td style={{ color: '#C8FF00', fontWeight: 600 }}>£{c.totalSpent.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="adm-card" style={{ marginTop: 24 }}>
        <div className="adm-card-title">Newsletter subscribers ({subs.length})</div>
        {subs.length === 0 ? <div className="adm-muted">No sign-ups yet.</div> : (
          <>
            <div style={{ maxHeight: 260, overflow: 'auto', fontSize: 13 }}>
              {subs.map(x => <div key={x.email} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #1a1a1a' }}><span>{x.email}</span><span className="adm-muted">{fmtDate(x.date)}</span></div>)}
            </div>
            <button className="adm-btn ghost small" style={{ marginTop: 10 }} onClick={() => navigator.clipboard?.writeText(subs.map(x => x.email).join(', '))}>Copy all emails</button>
          </>
        )}
      </div>
    </>
  )
}
