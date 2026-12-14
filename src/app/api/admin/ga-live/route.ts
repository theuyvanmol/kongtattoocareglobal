import { NextResponse } from 'next/server'
import { getGaLive } from '@/lib/ga'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// Protected by middleware (/api/admin/*).
export async function GET() {
  try {
    return NextResponse.json(await getGaLive())
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'GA error' }, { status: 500 })
  }
}
