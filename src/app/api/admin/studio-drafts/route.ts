import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const KEY = 'kong:studio-drafts'
const ID = /^([nwr]\d+|g_[A-Za-z0-9_-]{5,200})$/

export async function GET() {
  const raw = (await kvCmd(['HGETALL', KEY])) as string[] | null
  const out: Record<string, unknown> = {}
  if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) { try { out[raw[i]] = JSON.parse(raw[i + 1]) } catch { /* skip */ } }
  return NextResponse.json({ drafts: out })
}

export async function PUT(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b.id !== 'string' || !ID.test(b.id)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const cur = (await kvCmd(['HGET', KEY, b.id])) as string | null
  if (!cur) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const rec = JSON.parse(cur)
  if (typeof b.subject === 'string') rec.subject = b.subject.slice(0, 200)
  if (typeof b.body === 'string') rec.body = b.body.slice(0, 5000)
  if (typeof b.to === 'string') rec.to = b.to.slice(0, 200)
  if (typeof b.status === 'string' && ['draft', 'sent', 'skip'].includes(b.status)) rec.status = b.status
  rec.updated = new Date().toISOString()
  await kvCmd(['HSET', KEY, b.id, JSON.stringify(rec)])
  return NextResponse.json({ ok: true, draft: rec })
}

export async function DELETE(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b.id !== 'string' || !ID.test(b.id)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  await kvCmd(['HDEL', KEY, b.id])
  return NextResponse.json({ ok: true })
}
