import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// Protected by middleware (/api/admin/*).
export async function GET() {
  const raw = (await kvCmd(['HGETALL', 'kong:subscribers'])) as string[] | null
  const subs: { email: string; date: string }[] = []
  for (let i = 0; raw && i + 1 < raw.length; i += 2) subs.push({ email: raw[i], date: raw[i + 1] })
  subs.sort((a, b) => b.date.localeCompare(a.date))
  return NextResponse.json({ subscribers: subs })
}
