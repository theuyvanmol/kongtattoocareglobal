import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  try {
    const { email, website } = await req.json()
    if (website) return NextResponse.json({ ok: true }) // honeypot
    const e = String(email || '').trim().toLowerCase()
    if (!RE.test(e) || e.length > 120) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    // Hash: email -> signup date. Duplicates simply overwrite.
    await kvCmd(['HSET', 'kong:subscribers', e, new Date().toISOString()])
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
