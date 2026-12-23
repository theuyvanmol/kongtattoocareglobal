import { NextRequest, NextResponse } from 'next/server'
import { trackHit } from '@/lib/analytics'
import { kvPipe } from '@/lib/kv'

// Bot patterns to filter
const BOT_RE = /bot|crawl|spider|slurp|search|fetch|curl|wget|python|java|go-http|cfnetwork|dataprovider|mediapartners|adsbot|facebookexternalhit|twitterbot|rogerbot|linkedinbot|embedly|quora|outbrain|screaming|ahrefs|moz|semrush|majestic|sistrix/i

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get('user-agent') || ''
    if (BOT_RE.test(ua)) return NextResponse.json({ ok: false })

    // Only accept same-origin
    const origin = req.headers.get('origin') || ''
    const host = req.headers.get('host') || ''
    if (origin && !origin.includes(host)) return NextResponse.json({ ok: false })

    const body = await req.json()
    const { v, p, r, beat, u } = body

    if (!v || !p) return NextResponse.json({ ok: false })

    // Cart update: remember what this visitor has in their cart (no personal details)
    if (typeof body.cart === 'string') {
      const id = String(v).slice(0, 40).replace(/[^a-zA-Z0-9]/g, '')
      if (!id) return NextResponse.json({ ok: false })
      const items = body.cart.slice(0, 240)
      const val = Math.max(0, Math.min(Number(body.cv) || 0, 100000))
      await kvPipe([
        ['HSET', `kg:v:${id}`, 'cart', items, 'cartv', String(val), 'cartat', String(Math.floor(Date.now() / 1000))],
        ['EXPIRE', `kg:v:${id}`, 60 * 60 * 24 * 30],
      ])
      return NextResponse.json({ ok: true })
    }

    // Skip admin and api paths
    if (p.startsWith('/admin') || p.startsWith('/api')) return NextResponse.json({ ok: false })

    // Vercel geo headers
    const cc = req.headers.get('x-vercel-ip-country') || undefined
    const city = req.headers.get('x-vercel-ip-city') || undefined
    const latStr = req.headers.get('x-vercel-ip-latitude')
    const lonStr = req.headers.get('x-vercel-ip-longitude')
    const lat = latStr ? parseFloat(latStr) : undefined
    const lon = lonStr ? parseFloat(lonStr) : undefined

    const mobile = /mobile|android|iphone|ipad|ipod/i.test(ua)
    const device = /ipad|tablet/i.test(ua) ? 'tablet' : mobile ? 'mobile' : 'desktop'
    const browser = /edg\//i.test(ua) ? 'Edge' : /opr\/|opera/i.test(ua) ? 'Opera' : /samsungbrowser/i.test(ua) ? 'Samsung Internet' : /firefox|fxios/i.test(ua) ? 'Firefox' : /chrome|crios/i.test(ua) ? 'Chrome' : /safari/i.test(ua) ? 'Safari' : 'Other'
    const os = /iphone|ipad|ipod/i.test(ua) ? 'iOS' : /android/i.test(ua) ? 'Android' : /windows/i.test(ua) ? 'Windows' : /mac os|macintosh/i.test(ua) ? 'macOS' : /linux|cros/i.test(ua) ? 'Linux' : 'Other'

    await trackHit({ v, p, r, cc, city: city ? decodeURIComponent(city) : undefined, lat, lon, mobile, device, browser, os, utm: typeof u === 'string' ? u.slice(0, 40) : undefined, beat: beat === true })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false })
  }
}
