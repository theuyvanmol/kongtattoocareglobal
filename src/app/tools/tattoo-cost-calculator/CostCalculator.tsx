'use client'
import { useState } from 'react'

const SIZES = [
  { id: 'xs', label: 'Tiny (under 5 cm)', hours: 0.5 },
  { id: 's', label: 'Small (5 to 10 cm)', hours: 1.25 },
  { id: 'm', label: 'Medium (10 to 20 cm)', hours: 3 },
  { id: 'l', label: 'Large (half sleeve, thigh, calf)', hours: 8 },
  { id: 'xl', label: 'Extra large (full sleeve, back piece)', hours: 20 },
]
const DETAIL = [
  { id: 'simple', label: 'Simple lines or lettering', mult: 0.85 },
  { id: 'standard', label: 'Standard detail and shading', mult: 1 },
  { id: 'high', label: 'Highly detailed or realism', mult: 1.4 },
]
const COLOUR = [
  { id: 'bg', label: 'Black and grey', mult: 1 },
  { id: 'col', label: 'Colour', mult: 1.2 },
]
const PLACE = [
  { id: 'easy', label: 'Easier area (outer arm, thigh, calf)', mult: 1 },
  { id: 'tricky', label: 'Trickier area (ribs, hands, feet, neck, spine)', mult: 1.2 },
]
const REGION = [
  { id: 'uk', label: 'Most of the UK', rate: [80, 140] },
  { id: 'big', label: 'Major city (e.g. Manchester, Birmingham, Glasgow)', rate: [90, 160] },
  { id: 'ldn', label: 'London', rate: [110, 200] },
]
const gbp = (n: number) => '£' + Math.round(n / 10) * 10

export default function CostCalculator() {
  const [size, setSize] = useState('s')
  const [detail, setDetail] = useState('standard')
  const [colour, setColour] = useState('bg')
  const [place, setPlace] = useState('easy')
  const [region, setRegion] = useState('uk')

  const s = SIZES.find((x) => x.id === size)!
  const d = DETAIL.find((x) => x.id === detail)!
  const c = COLOUR.find((x) => x.id === colour)!
  const p = PLACE.find((x) => x.id === place)!
  const r = REGION.find((x) => x.id === region)!
  const hours = s.hours * d.mult * c.mult * p.mult
  const min = r.id === 'ldn' ? 80 : 60
  const lo = Math.max(min, hours * r.rate[0])
  const hi = Math.max(min * 1.6, hours * r.rate[1])
  const sessions = hours > 6 ? Math.ceil(hours / 6) : 1

  const Group = ({ label, value, set, opts }: { label: string; value: string; set: (v: string) => void; opts: { id: string; label: string }[] }) => (
    <fieldset className="calc-group">
      <legend>{label}</legend>
      {opts.map((o) => (
        <label key={o.id} className={value === o.id ? 'on' : ''}>
          <input type="radio" name={label} checked={value === o.id} onChange={() => set(o.id)} />
          {o.label}
        </label>
      ))}
    </fieldset>
  )

  return (
    <div className="calc">
      <style>{`
        .calc{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;margin:28px 0;align-items:start}
        .calc-group{border:0;padding:0;margin:0 0 18px;display:grid;gap:8px}
        .calc-group legend{font-weight:bold;margin-bottom:8px}
        .calc-group label{display:block;border:1px solid #323232;border-radius:8px;padding:12px 14px;cursor:pointer;color:#d4cec3}
        .calc-group label.on{border-color:#baff39;color:#f5f2ea;background:#10150a}
        .calc-group input{margin-right:10px;accent-color:#baff39}
        .calc-out{position:sticky;top:96px;border:1px solid #323232;border-radius:12px;padding:24px;background:#0b0b0b}
        .calc-out b{display:block;font-size:clamp(34px,5vw,54px);letter-spacing:-.05em;margin:6px 0 10px;color:#baff39}
        .calc-out p{color:#b6b1a9;line-height:1.5;margin:6px 0}
        @media(max-width:760px){.calc{grid-template-columns:1fr}.calc-out{position:static}}
      `}</style>
      <div>
        {Group({ label: "Size", value: size, set: setSize, opts: SIZES })}
        {Group({ label: "Detail", value: detail, set: setDetail, opts: DETAIL })}
        {Group({ label: "Colour", value: colour, set: setColour, opts: COLOUR })}
        {Group({ label: "Placement", value: place, set: setPlace, opts: PLACE })}
        {Group({ label: "Where in the UK", value: region, set: setRegion, opts: REGION })}
      </div>
      <aside className="calc-out" aria-live="polite">
        <small>Estimated price range</small>
        <b>{gbp(lo)} to {gbp(hi)}</b>
        <p>About {hours < 1 ? 'under an hour' : `${hours.toFixed(1)} hours`} of tattooing{sessions > 1 ? `, likely across ${sessions} sessions` : ''}.</p>
        <p>This is a rough guide based on typical UK minimum charges and hourly rates. Your artist’s quote may be higher or lower.</p>
      </aside>
    </div>
  )
}
