import { NextResponse } from 'next/server'
import { kvPipe, kvCmd } from '@/lib/kv'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const ids = ((await kvCmd(['ZREVRANGE', 'kg:visits', 0, 299])) as string[] | null) || []
    if (!ids.length) return NextResponse.json({ visits: [] })
    const cmds: (string | number)[][] = []
    for (const id of ids) { cmds.push(['HGETALL', `kg:v:${id}`]); cmds.push(['LRANGE', `kg:vp:${id}`, 0, -1]) }
    const res = await kvPipe(cmds)
    const visits = ids.map((id, i) => {
      const raw = res[i * 2]
      const h: Record<string, string> = {}
      if (Array.isArray(raw)) for (let k = 0; k < raw.length; k += 2) h[String(raw[k])] = String(raw[k + 1])
      else if (raw && typeof raw === 'object') Object.assign(h, raw)
      const pages = ((res[i * 2 + 1] as string[] | null) || []).map(x => { const [t, ...p] = x.split('|'); return { t: Number(t), p: p.join('|') } })
      return {
        id: id.slice(0, 6), first: Number(h.first || 0), last: Number(h.last || h.first || 0), cc: h.cc || '', city: h.city || '',
        device: h.device || '', browser: h.browser || '', os: h.os || '', source: h.source || 'Direct', medium: h.medium || 'Direct',
        ref: h.ref || '', landing: h.landing || '/', pv: Number(h.pv || 1), pages, cart: h.cart || '', cartv: Number(h.cartv || 0), cartat: Number(h.cartat || 0),
      }
    }).filter(v => v.first)
    return NextResponse.json({ visits })
  } catch (e) {
    return NextResponse.json({ visits: [], error: String(e) })
  }
}
