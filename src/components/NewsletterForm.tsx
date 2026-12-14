'use client'
import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const [err, setErr] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('busy'); setErr('')
    const website = (new FormData(e.currentTarget).get('website') as string) || ''
    try {
      const r = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, website }) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) { setErr(d.error || 'Something went wrong.'); setState('idle'); return }
      setState('done')
    } catch { setErr('Connection problem. Please try again.'); setState('idle') }
  }

  if (state === 'done') return <p className="nl-done" role="status">You&apos;re in. Watch your inbox for aftercare tips and offers.</p>
  return (
    <form className="nl-form" onSubmit={submit} noValidate>
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <input id="nl-email" type="email" autoComplete="email" required placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, opacity: 0 }} />
      <button type="submit" className="button solid" disabled={state === 'busy'}>{state === 'busy' ? 'Joining…' : 'Subscribe'}</button>
      {err && <p className="nl-err" role="alert">{err}</p>}
    </form>
  )
}
