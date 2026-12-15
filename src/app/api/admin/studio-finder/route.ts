import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 60

// Finds tattoo studios from OpenStreetMap (free, no key). All /api/admin/* is behind admin login.
const UA = 'KONG-Tattoo-Care-Studio-Finder/1.0 (info@kongtattoocareuk.com)'
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']

interface El { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> }

function address(t: Record<string, string>) {
  const street = [t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' ')
  return [t['addr:unit'], street, t['addr:city'] || t['addr:suburb'], t['addr:postcode']].filter(Boolean).join(', ')
}
const insta = (t: Record<string, string>) => {
  const v = t['contact:instagram'] || t.instagram || ''
  if (!v) return ''
  return v.startsWith('http') ? v : `https://www.instagram.com/${v.replace(/^@/, '')}/`
}
const hav = (a: number, b: number, c: number, d: number) => {
  const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r
  const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(h))
}

async function overpass(q: string): Promise<El[]> {
  let last = 'Overpass unavailable'
  for (const url of OVERPASS) {
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), cache: 'no-store' })
      if (r.ok) return ((await r.json()) as { elements: El[] }).elements
      last = `Map data service returned ${r.status}`
    } catch (e) { last = e instanceof Error ? e.message : String(e) }
  }
  throw new Error(last)
}

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams
  const place = (sp.get('place') || 'Newcastle upon Tyne').trim()
  const radius = Math.min(Math.max(Number(sp.get('radius') || 15), 1), 100)
  const bbox = (sp.get('bbox') || '').split(',').map(Number)
  const tile = bbox.length === 4 && bbox.every(n => Number.isFinite(n)) ? bbox : null
  try {
    // Centre point (also used to sort by distance)
    let lat = Number(sp.get('clat')), lon = Number(sp.get('clon')), cname = place
    if (!(tile && Number.isFinite(lat) && Number.isFinite(lon) && sp.get('clat'))) {
      const g = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=gb&q=${encodeURIComponent(place)}`, { headers: { 'User-Agent': UA }, cache: 'no-store' })
      const geo = (await g.json()) as { lat: string; lon: string; display_name: string }[]
      if (!geo[0]) return NextResponse.json({ error: `Couldn't find "${place}" in the UK` }, { status: 404 })
      lat = Number(geo[0].lat); lon = Number(geo[0].lon); cname = geo[0].display_name
    }

    const q = tile
      ? `[out:json][timeout:45];nwr["shop"="tattoo"](${tile.join(',')});out center tags;`
      : `[out:json][timeout:40];nwr["shop"="tattoo"](around:${Math.round(radius * 1000)},${lat},${lon});out center tags;`
    const els = await overpass(q)
    const studios = els.map(e => {
      const t = e.tags || {}
      const la = e.lat ?? e.center?.lat, lo = e.lon ?? e.center?.lon
      if (la == null || lo == null) return null
      return {
        id: `${e.type[0]}${e.id}`, name: t.name || 'Unnamed tattoo studio', lat: la, lon: lo,
        address: address(t), phone: t.phone || t['contact:phone'] || '', email: t.email || t['contact:email'] || '',
        website: t.website || t['contact:website'] || '', instagram: insta(t), hours: t.opening_hours || '',
        km: Math.round(hav(lat, lon, la, lo) * 10) / 10,
      }
    }).filter(Boolean) as { km: number; name: string }[]
    studios.sort((a, b) => a.km - b.km)
    return NextResponse.json({ centre: { lat, lon, name: cname }, count: studios.length, studios })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 502 })
  }
}
