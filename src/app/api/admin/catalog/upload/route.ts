import { NextResponse } from 'next/server'
import { putImage } from '@/lib/catalog-admin'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const f = (await req.formData()).get('file')
    if (!(f instanceof File)) return NextResponse.json({ error: 'No file' }, { status: 400 })
    if (!/^image\/(jpeg|png|webp|gif)$/.test(f.type)) return NextResponse.json({ error: 'Use a JPG, PNG, WebP or GIF image' }, { status: 400 })
    if (f.size > 8 * 1024 * 1024) return NextResponse.json({ error: 'Image is over 8MB' }, { status: 400 })
    return NextResponse.json({ url: await putImage(await f.arrayBuffer(), f.type, f.name.replace(/\.[^.]+$/, '')) })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
  }
}
