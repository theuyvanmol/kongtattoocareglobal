export interface StudioInfo {
  name: string
  city?: string
  address?: string
  website?: string
  styles?: string[]
  piercing?: boolean
  rating?: number
  reviews?: number
}

const STYLE_WORDS: [string, RegExp][] = [
  ['realism', /\brealis[mt]/i], ['black and grey', /black\s*(and|&|n)\s*gr[ae]y/i], ['traditional', /\btraditional\b/i],
  ['neo-traditional', /neo[\s-]*traditional/i], ['blackwork', /\bblackwork\b/i], ['fine line', /fine[\s-]*line/i],
  ['colour work', /\bcolou?r (work|tattoo|realism)/i], ['Japanese', /\bjapanese|irezumi/i], ['custom work', /\bcustom (design|work|tattoo)/i],
  ['cover-ups', /cover[\s-]*ups?/i], ['dotwork', /\bdotwork\b/i], ['script and lettering', /\blettering|script\b/i],
]

export function detectStyles(text: string): string[] {
  return STYLE_WORDS.filter(([, re]) => re.test(text)).map(([s]) => s).slice(0, 3)
}

export function cityFromAddress(address = ''): string {
  const parts = address.split(',').map(s => s.trim()).filter(Boolean)
  const nonPost = parts.filter(p => !/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(p) && !/^(united kingdom|uk|england|scotland|wales)$/i.test(p))
  return nonPost.length ? nonPost[nonPost.length - 1] : ''
}

const SKIP = new Set(['2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2026-12-28'])
function blocked(d: Date): boolean {
  const iso = d.toISOString().slice(0, 10)
  const md = iso.slice(5)
  return SKIP.has(iso) || md >= '12-24' || md <= '01-02' || md === '12-25' || md === '12-26'
}

/** Three weekday slots starting 3 working days from now (UK time), for "reply with a time that suits". */
export function proposeSlots(now = new Date()): string[] {
  const out: string[] = []
  const d = new Date(now)
  let worked = 0
  while (out.length < 3) {
    d.setDate(d.getDate() + 1)
    const wd = d.getDay()
    if (wd === 0 || wd === 6 || blocked(d)) continue
    worked++
    if (worked < 3) continue
    const label = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' })
    out.push(`${label} at ${out.length === 1 ? '2:00pm' : '11:00am'}`)
  }
  return out
}

export function buildDraft(s: StudioInfo, sender = 'The KONG Tattoo Care team'): { subject: string; body: string } {
  const first = s.name.replace(/\s+(tattoo(s)?|studio|ltd|limited).*$/i, '').trim() || s.name
  const city = s.city ? ` in ${s.city}` : ''
  const styles = (s.styles || []).filter(Boolean)
  const styleLine = styles.length
    ? `We saw that your artists work in ${styles.length > 1 ? `${styles.slice(0, -1).join(', ')} and ${styles[styles.length - 1]}` : styles[0]}, and that is exactly the kind of work our aftercare is made to protect.`
    : 'We admire the work coming out of your studio and think our aftercare would suit your clients.'
  const reviewLine = (s.rating || 0) >= 4.5 && (s.reviews || 0) >= 20 ? ` Your reviews speak for themselves, so we know your clients care about how their tattoos heal.` : ''
  const slots = proposeSlots()
  const subject = `Partnering with ${s.name} on tattoo aftercare`
  const body = `Hi ${first} team,

I'm writing from KONG Tattoo Care UK, a tattoo aftercare brand developed with professional tattoo artists. We make a cleanser, balms, butter, sealant spray, suncream and an artist glide for the studio.

${styleLine}${reviewLine}

We're looking to partner with a small number of studios${city} and would love to talk about how we could work together, for example studio pricing, samples for your artists, and aftercare your clients can take home.

Would you be open to a short call or a visit? I can do any of these, or tell me a time that suits you better:
- ${slots[0]}
- ${slots[1]}
- ${slots[2]}

You can see the range at https://www.kongtattoocareglobal.com. If this isn't relevant, just reply "no thanks" and I won't contact you again.

Thanks for your time,
${sender}
KONG Tattoo Care UK
info@kongtattoocareuk.com`
  return { subject, body }
}
