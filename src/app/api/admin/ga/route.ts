import { NextResponse } from 'next/server'
import { getGaOverview } from '@/lib/ga'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// Protected by middleware (/api/admin/*).
export async function GET(req: Request) {
  const d = Number(new URL(req.url).searchParams.get('days') || 28)
  const days = [7, 28, 90].includes(d) ? d : 28
  try {
    return NextResponse.json(await getGaOverview(days))
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'GA error' }, { status: 500 })
  }
}
