import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, SESSION_MAX_AGE, createSessionToken, passwordMatches } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  let password = ''
  try {
    password = String((await req.json()).password || '')
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  // small delay slows down guessing
  await new Promise((r) => setTimeout(r, 400))
  if (!passwordMatches(password)) return NextResponse.json({ ok: false }, { status: 401 })
  const token = await createSessionToken()
  if (!token) return NextResponse.json({ ok: false, error: 'Admin is not configured' }, { status: 503 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, token, { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: SESSION_MAX_AGE })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, '', { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 0 })
  return res
}
