import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'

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


// ── Google Places (New) — used automatically when GOOGLE_PLACES_API_KEY is set in Vercel ──
interface GPlace { id: string; displayName?: { text: string }; formattedAddress?: string; location?: { latitude: number; longitude: number }; nationalPhoneNumber?: string; websiteUri?: string; googleMapsUri?: string; rating?: number; userRatingCount?: number; businessStatus?: string }
// Hard monthly cap so Google usage can never go past the free allowance (Text Search Enterprise = 1,000 free/month).
const MONTHLY_CAP = 900
class CapReached extends Error {}
async function takeBudget(): Promise<void> {
  const key = `kong:places-usage:${new Date().toISOString().slice(0, 7)}`
  const n = Number(await kvCmd(['INCR', key]))
  if (!Number.isFinite(n)) throw new CapReached('Usage counter unavailable, so Google search is paused to protect you from charges')
  if (n === 1) await kvCmd(['EXPIRE', key, 3600 * 24 * 40])
  if (n > MONTHLY_CAP) throw new CapReached(`Monthly free Google limit reached (${MONTHLY_CAP} searches)`)
}
async function googleSearch(key: string, lat: number, lon: number, radiusKm: number, place: string): Promise<GPlace[]> {
  const found = new Map<string, GPlace>()
  const queries = [`tattoo studio in ${place}`, `tattoo shop near ${place}`]
  for (const textQuery of queries) {
    let pageToken = ''
    for (let page = 0; page < 3; page++) {
      await takeBudget()
      const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST', cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.rating,places.userRatingCount,places.businessStatus,nextPageToken' },
        body: JSON.stringify({ textQuery, includedType: 'tattoo_shop', strictTypeFiltering: false, regionCode: 'GB', pageSize: 20, ...(pageToken ? { pageToken } : {}), locationBias: { circle: { center: { latitude: lat, longitude: lon }, radius: Math.min(radiusKm * 1000, 50000) } } }),
      })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error?.message || `Google Places ${r.status}`)
      for (const p of (j.places || []) as GPlace[]) found.set(p.id, p)
      if (!j.nextPageToken) break
      pageToken = j.nextPageToken
    }
  }
  return Array.from(found.values())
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

    const gkey = process.env.GOOGLE_PLACES_API_KEY || ''
    let capMsg = ''
    if (gkey && !tile) {
      let gp: GPlace[] | null = null
      try { gp = await googleSearch(gkey, lat, lon, radius, place) } catch (e) { capMsg = e instanceof Error ? e.message : 'Google search unavailable' }
      if (gp) {
      const gs = gp.filter(p => p.location && p.businessStatus !== 'CLOSED_PERMANENTLY').map(p => ({
        id: `g_${p.id}`, name: p.displayName?.text || 'Tattoo studio', lat: p.location!.latitude, lon: p.location!.longitude,
        address: p.formattedAddress || '', phone: p.nationalPhoneNumber || '', email: '', website: p.websiteUri || '', instagram: '', hours: '',
        mapsUrl: p.googleMapsUri || '', rating: p.rating || 0, reviews: p.userRatingCount || 0,
        km: Math.round(hav(lat, lon, p.location!.latitude, p.location!.longitude) * 10) / 10,
      })).filter(x => x.km <= radius * 1.3)
      gs.sort((a, b) => a.km - b.km)
      return NextResponse.json({ source: 'google', centre: { lat, lon, name: cname }, count: gs.length, studios: gs })
      }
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
    return NextResponse.json({ source: 'osm', note: capMsg, centre: { lat, lon, name: cname }, count: studios.length, studios })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 502 })
  }
}
