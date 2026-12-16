'use client'
import { useState } from 'react'
import Link from 'next/link'

const STAGES = [
  { from: 0, to: 3, name: 'The fresh wound', todo: 'Keep it clean. Wash gently with lukewarm water and mild fragrance-free soap, pat dry and follow your artist’s advice on wrapping and moisturiser.', shop: ['foam-cleanser', 'Foam Cleanser'] },
  { from: 4, to: 7, name: 'Tight, dry and flaking', todo: 'Flaking and itching are normal. Do not pick or scratch. Moisturise lightly if your artist says so.', shop: ['tattoo-balm-10g', 'Tattoo Balm 10g'] },
  { from: 8, to: 21, name: 'Peeling and the cloudy phase', todo: 'Let flakes fall off on their own. The tattoo can look dull for a while, which is normal. Keep it moisturised and out of the sun, pools and the sea.', shop: ['tattoo-butter-150g', 'Tattoo Butter 150g'] },
  { from: 22, to: 42, name: 'Settling in', todo: 'The surface is usually healed. Colours and lines should look better each week. Start using a suitable SPF in the sun once fully healed.', shop: ['hydrating-suncream-spf30', 'Hydrating Suncream SPF30'] },
  { from: 43, to: 99999, name: 'Healed', todo: 'Keep skin moisturised and use SPF on exposed tattoos to keep ink looking fresh. Ask your artist about a touch-up if any area looks patchy.', shop: ['hydrating-suncream-spf30', 'Hydrating Suncream SPF30'] },
]

export default function HealingTracker() {
  const today = new Date().toISOString().slice(0, 10)
  const [date, setDate] = useState('')
  let day: number | null = null
  if (date) {
    const d = Math.floor((new Date(today).getTime() - new Date(date).getTime()) / 86400000)
    if (d >= 0) day = d
  }
  const st = day === null ? null : STAGES.find((s) => day! >= s.from && day! <= s.to)!
  return (
    <div className="track">
      <style>{`
        .track{margin:26px 0;max-width:640px}
        .track label{display:block;font-weight:bold;margin-bottom:10px}
        .track input{font:inherit;padding:14px;border-radius:8px;border:1px solid #444;background:#0b0b0b;color:#f5f2ea;color-scheme:dark;width:100%;max-width:300px}
        .track-out{margin-top:22px;border:1px solid #323232;border-radius:12px;padding:24px;background:#0b0b0b}
        .track-out b{display:block;font-size:clamp(28px,4vw,44px);letter-spacing:-.04em;color:#baff39;margin:6px 0 10px}
        .track-out p{color:#d4cec3;line-height:1.55}
      `}</style>
      <label htmlFor="tdate">Date you were tattooed</label>
      <input id="tdate" type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} />
      {st && day !== null && (
        <div className="track-out" aria-live="polite">
          <small>Day {day}</small>
          <b>{st.name}</b>
          <p>{st.todo}</p>
          <p>Helpful: <Link className="under" href={`/products/${st.shop[0]}`}>{st.shop[1]}</Link></p>
          <p style={{ fontSize: 13, color: '#8b857b' }}>Healing varies by person and placement. See a doctor if redness spreads, the area is hot and very swollen, there is pus, or you have a fever.</p>
        </div>
      )}
    </div>
  )
}
