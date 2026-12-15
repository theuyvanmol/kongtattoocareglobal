import { createSign } from 'crypto'

// Server-only. Reads the Google Analytics 4 Data API with a service account.
// GA_SERVICE_ACCOUNT_JSON and GA_PROPERTY_ID are Vercel env vars, never sent to the browser.
let cached: { token: string; exp: number } | null = null

function b64url(input: Buffer | string) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

async function accessToken(): Promise<string> {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token
  const raw = process.env.GA_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('GA_SERVICE_ACCOUNT_JSON is not set')
  const key = JSON.parse(raw)
  const now = Math.floor(Date.now() / 1000)
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claim = b64url(JSON.stringify({
    iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }))
  const sig = createSign('RSA-SHA256').update(`${head}.${claim}`).sign(key.private_key)
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${head}.${claim}.${b64url(sig)}`,
    }),
  })
  const j = await res.json()
  if (!res.ok) throw new Error(`Google auth failed: ${j.error_description || j.error}`)
  cached = { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 }
  return cached.token
}

async function call(method: 'runReport' | 'runRealtimeReport', body: object) {
  const id = process.env.GA_PROPERTY_ID || '560748934' // property id is not a secret
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${id}:${method}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  })
  const j = await res.json()
  if (!res.ok) throw new Error(j.error?.message || `GA error ${res.status}`)
  return j
}

type Row = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] }
const rows = (j: { rows?: Row[] }) =>
  (j.rows || []).map(r => ({
    d: (r.dimensionValues || []).map(v => v.value),
    m: (r.metricValues || []).map(v => Number(v.value)),
  }))

async function getGaOverviewRaw(days: number) {
  const range = [{ startDate: `${days}daysAgo`, endDate: 'today' }]
  const [live, liveCountries, totals, daily, pages, sources, countries] = await Promise.all([
    call('runRealtimeReport', { metrics: [{ name: 'activeUsers' }] }),
    call('runRealtimeReport', { dimensions: [{ name: 'country' }], metrics: [{ name: 'activeUsers' }], limit: 10 }),
    call('runReport', { dateRanges: range, metrics: [{ name: 'activeUsers' }, { name: 'sessions' }, { name: 'screenPageViews' }, { name: 'engagementRate' }, { name: 'averageSessionDuration' }, { name: 'ecommercePurchases' }, { name: 'purchaseRevenue' }] }),
    call('runReport', { dateRanges: range, dimensions: [{ name: 'date' }], metrics: [{ name: 'activeUsers' }, { name: 'sessions' }], orderBys: [{ dimension: { dimensionName: 'date' } }] }),
    call('runReport', { dateRanges: range, dimensions: [{ name: 'pagePath' }], metrics: [{ name: 'screenPageViews' }], orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }], limit: 8 }),
    call('runReport', { dateRanges: range, dimensions: [{ name: 'sessionDefaultChannelGroup' }], metrics: [{ name: 'sessions' }], orderBys: [{ metric: { metricName: 'sessions' }, desc: true }], limit: 8 }),
    call('runReport', { dateRanges: range, dimensions: [{ name: 'country' }], metrics: [{ name: 'activeUsers' }], orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }], limit: 8 }),
  ])
  const t = rows(totals)[0]?.m || []
  return {
    days,
    liveNow: Number(live.rows?.[0]?.metricValues?.[0]?.value || 0),
    liveCountries: rows(liveCountries).map(r => ({ country: r.d[0], users: r.m[0] })),
    totals: { users: t[0] || 0, sessions: t[1] || 0, views: t[2] || 0, engagement: t[3] || 0, avgDuration: t[4] || 0, purchases: t[5] || 0, revenue: t[6] || 0 },
    daily: rows(daily).map(r => ({ date: r.d[0], users: r.m[0], sessions: r.m[1] })),
    pages: rows(pages).map(r => ({ path: r.d[0], views: r.m[0] })),
    sources: rows(sources).map(r => ({ channel: r.d[0], sessions: r.m[0] })),
    countries: rows(countries).map(r => ({ country: r.d[0], users: r.m[0] })),
  }
}

async function getGaLiveRaw() {
  const [total, cities] = await Promise.all([
    call('runRealtimeReport', { metrics: [{ name: 'activeUsers' }] }),
    call('runRealtimeReport', { dimensions: [{ name: 'country' }, { name: 'city' }], metrics: [{ name: 'activeUsers' }], orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }], limit: 50 }),
  ])
  return {
    liveNow: Number(total.rows?.[0]?.metricValues?.[0]?.value || 0),
    places: rows(cities).map(r => ({ country: r.d[0], city: r.d[1], users: r.m[0] })),
  }
}


// ── Caching: GA4 has an hourly token quota, so reuse results and fall back to the last good copy ──
const memoStore = new Map<string, { at: number; data: unknown }>()
async function memo<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = memoStore.get(key)
  if (hit && Date.now() - hit.at < ttlMs) return hit.data as T
  try {
    const data = await fn()
    memoStore.set(key, { at: Date.now(), data })
    return data
  } catch (e) {
    if (hit) return hit.data as T // quota/outage: show the last good numbers instead of an error
    throw e
  }
}
export const getGaOverview = (days: number) => memo(`o${days}`, 15 * 60 * 1000, () => getGaOverviewRaw(days))
export const getGaLive = () => memo('live', 60 * 1000, () => getGaLiveRaw())
