import { NextResponse } from 'next/server'
import { kvCmd } from '@/lib/kv'
import { buildDraft, cityFromAddress, detectStyles } from '@/lib/studio-draft'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 30
const KEY = 'kong:studio-drafts'

function safeHost(u: URL): boolean {
  if (!/^https?:$/.test(u.protocol)) return false
  const h = u.hostname.toLowerCase()
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || !h.includes('.')) return false
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h) || h.includes(':')) return false
  return true
}

async function getPage(url: string): Promise<string> {
  let u: URL
  try { u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`) } catch { return '' }
  for (let hop = 0; hop < 4; hop++) {
    if (!safeHost(u)) return ''
    const r = await fetch(u.toString(), { redirect: 'manual', signal: AbortSignal.timeout(6000), headers: { 'User-Agent': 'KONG-Studio-Outreach/1.0 (info@kongtattoocareuk.com)', Accept: 'text/html' }, cache: 'no-store' }).catch(() => null)
    if (!r) return ''
    if (r.status >= 300 && r.status < 400) { const l = r.headers.get('location'); if (!l) return ''; try { u = new URL(l, u) } catch { return '' } continue }
    if (!r.ok || !(r.headers.get('content-type') || '').includes('html')) return ''
    return (await r.text()).slice(0, 400_000)
  }
  return ''
}

const BAD_EMAIL = /(\.(png|jpe?g|gif|webp|svg|css|js)$|^(noreply|no-reply|donotreply|sentry|wix|example|user|your)|@(sentry|example|wixpress|domain)\.)/i
function emailsFrom(html: string): string[] {
  const found = new Set<string>()
  Array.from(html.matchAll(/mailto:([^"'?\s>]+)/gi)).forEach(m => { try { found.add(decodeURIComponent(m[1]).trim().toLowerCase()) } catch { /* ignore */ } })
  Array.from(html.matchAll(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi)).forEach(m => found.add(m[0].toLowerCase()))
  return Array.from(found).filter(e => !BAD_EMAIL.test(e)).slice(0, 5)
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b.id !== 'string' || !/^([nwr]\d+|g_[A-Za-z0-9_-]{5,200})$/.test(b.id) || typeof b.name !== 'string') return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const website = typeof b.website === 'string' ? b.website.slice(0, 300) : ''
  const html = website ? await getPage(website) : ''
  const emails = emailsFrom(html)
  // try a contact page if the home page had no email
  if (!emails.length && html) {
    const m = html.match(/href=["']([^"']*contact[^"']*)["']/i)
    if (m) { try { const c = await getPage(new URL(m[1], /^https?:/i.test(website) ? website : `https://${website}`).toString()); emails.push(...emailsFrom(c)) } catch { /* ignore */ } }
  }
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')
  const insta = (html.match(/https?:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._]+\/?/i) || [''])[0]
  const styles = detectStyles(text)
  const city = cityFromAddress(String(b.address || ''))
  const sender = typeof b.sender === 'string' && b.sender.trim() ? b.sender.trim().slice(0, 80) : undefined
  const draft = buildDraft({ name: b.name.slice(0, 120), city, styles, rating: Number(b.rating) || 0, reviews: Number(b.reviews) || 0 }, sender)
  const rec = {
    id: b.id, name: b.name.slice(0, 120), city, website, instagram: insta, emails, styles, subject: draft.subject, body: draft.body,
    to: emails[0] || '', status: 'draft', updated: new Date().toISOString(),
  }
  await kvCmd(['HSET', KEY, b.id, JSON.stringify(rec)])
  return NextResponse.json({ ok: true, draft: rec })
}
