// Server-side admin session. Edge-compatible (Web Crypto). Fails closed when env vars are missing.
export const ADMIN_COOKIE = 'kong_admin'
const MAX_AGE = 60 * 60 * 12 // 12 hours

function enc(s: string): BufferSource {
  return new TextEncoder().encode(s) as unknown as BufferSource
}
function toHex(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf)
  let out = ''
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0')
  return out
}
async function sign(payload: string, secret: string) {
  const key = await crypto.subtle.importKey('raw', enc(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return toHex(await crypto.subtle.sign('HMAC', key, enc(payload)))
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let r = 0
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return r === 0
}

export async function createSessionToken(): Promise<string | null> {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || secret.length < 16) return null
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE
  const payload = `admin.${exp}`
  return `${payload}.${await sign(payload, secret)}`
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!token || !secret || secret.length < 16) return false
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'admin') return false
  const exp = parseInt(parts[1], 10)
  if (!exp || exp < Math.floor(Date.now() / 1000)) return false
  return safeEqual(parts[2], await sign(`${parts[0]}.${parts[1]}`, secret))
}

export function passwordMatches(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD
  if (!pw || pw.length < 8) return false
  return safeEqual(input, pw)
}

export const SESSION_MAX_AGE = MAX_AGE
