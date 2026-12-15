import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
const KEY = 'kong:studio-outreach'
const STATUSES = ['new', 'to-contact', 'contacted', 'replied', 'partner', 'not-interested']

export async function GET() {
  const raw = (await kvCmd(['HGETALL', KEY])) as string[] | null
  const out: Record<string, unknown> = {}
  if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) { try { out[raw[i]] = JSON.parse(raw[i + 1]) } catch { /* skip */ } }
  return NextResponse.json({ outreach: out })
}

export async function PUT(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b.id !== 'string' || !/^([nwr]\d+|g_[A-Za-z0-9_-]{5,200})$/.test(b.id)) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const status = STATUSES.includes(b.status) ? b.status : 'new'
  const val = { status, notes: String(b.notes || '').slice(0, 1000), name: String(b.name || '').slice(0, 120), updated: new Date().toISOString() }
  await kvCmd(['HSET', KEY, b.id, JSON.stringify(val)])
  return NextResponse.json({ ok: true, outreach: val })
}
