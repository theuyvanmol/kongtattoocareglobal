import { zsForTitle } from './zs'

export interface ProductContent {
  seoTitle: string
  seoDescription: string
  about: string[]
  howTo: string[]
  goodFor: string
}

const PACK = 'Always follow the directions printed on your pack, and patch test a small area first if you have sensitive skin.'

const C: Record<string, ProductContent> = {
  'glow-foam-cleanser-185ml': {
    seoTitle: 'Foam Cleanser 185ml: Gentle Tattoo Cleanser UK',
    seoDescription: 'KONG Glow Foam Cleanser 185ml, a foaming tattoo cleanser for new and healed ink. Free UK delivery over £50.',
    about: [
      'KONG Glow Foam Cleanser is a foaming cleanser made for tattooed skin. It comes in a 185 ml pump bottle that makes it easy to cleanse without rubbing.',
      'Washing is the first step of tattoo aftercare, so a cleanser that is easy to use with clean hands and no scrubbing is a handy part of your routine from the first wash onwards.',
    ],
    howTo: ['Wash your hands first.', 'Pump a small amount of foam onto clean fingers.', 'Spread it gently over the tattoo without scrubbing.', 'Rinse with lukewarm water and pat dry with a clean paper towel.', PACK],
    goodFor: 'The first wash of a new tattoo and daily cleansing while it heals.',
  },
  'numb-rapid-cream-15g': {
    seoTitle: 'Rapid Numbing Cream 15g for Tattoos UK',
    seoDescription: 'KONG Numb Rapid Cream 15g, a topical numbing cream for tattoo sessions. Ask your artist first. Free UK delivery over £50.',
    about: [
      'KONG Numb Rapid Cream is a topical numbing cream in a 15 g tube, made for use before a tattoo session.',
      'It is designed to reduce sensation in the surface of the skin. Effects vary from person to person, and you should check with your tattoo artist before using any numbing product.',
    ],
    howTo: ['Ask your tattoo artist whether they are happy for you to use a numbing cream.', 'Wash and dry the area.', 'Apply as directed on the pack and keep to the timings given.', 'Do not use on broken skin.', PACK],
    goodFor: 'Taking the edge off longer or more sensitive sessions.',
  },
  'defend-hydrating-suncream-50g': {
    seoTitle: 'Hydrating Suncream SPF30 for Tattoos UK',
    seoDescription: 'KONG Defend Hydrating Suncream SPF30, a 50g suncream to help protect healed tattoos from the sun. Free UK delivery over £50.',
    about: [
      'KONG Defend Hydrating Suncream is an SPF30 suncream in a 50 g tube, made to help protect healed tattoos from the sun.',
      'UV light is one of the main reasons tattoos fade. Using suncream on healed ink is a simple way to help keep colour looking sharp.',
    ],
    howTo: ['Use only once the tattoo has fully healed, unless your artist advises otherwise.', 'Apply generously to the tattoo before going outside.', 'Reapply as directed, especially after swimming or sweating.', 'Add shade and clothing for extra protection.', PACK],
    goodFor: 'Everyday sun protection for healed ink, in the UK and abroad.',
  },
  'renew-relief-cream-30g': {
    seoTitle: 'Relief Cream 30g for Tattoo Aftercare UK',
    seoDescription: 'KONG Renew Relief Cream 30g, an aftercare cream for tattooed skin. Free UK delivery over £50.',
    about: [
      'KONG Renew Relief Cream is a 30 g cream from the Renew range, made for the aftercare stage of a new tattoo.',
      'It sits alongside the Tattoo Butter and Repair Serum in the Renew collection, so you can build a routine that suits how your skin feels.',
    ],
    howTo: ['Wash and dry the tattoo.', 'Apply a thin layer and let it absorb.', 'Repeat as directed during the healing period.', 'Wear clean, loose clothing over the area.', PACK],
    goodFor: 'The healing weeks after a new tattoo.',
  },
  'glow-tattoo-balm-50g': {
    seoTitle: 'Tattoo Balm 50g: Daily Tattoo Care UK',
    seoDescription: 'KONG Glow Tattoo Balm 50g, a daily balm for tattooed skin. Free UK delivery over £50.',
    about: [
      'KONG Glow Tattoo Balm comes in a 50 g tin and is made for everyday care of tattooed skin.',
      'Used regularly, a balm helps keep skin feeling comfortable and ink looking its best.',
    ],
    howTo: ['Make sure the skin is clean and dry.', 'Warm a small amount between your fingers.', 'Smooth a thin layer over the tattoo.', PACK],
    goodFor: 'Day-to-day moisturising of healed or healing tattoos.',
  },
  'renew-repair-serum-60ml': {
    seoTitle: 'Repair Serum 60ml for Tattoo Aftercare UK',
    seoDescription: 'KONG Renew Repair Serum 60ml, a lightweight serum from the Renew range for tattooed skin. Free UK delivery over £50.',
    about: [
      'KONG Renew Repair Serum is a 60 ml pump-bottle serum from the Renew range, made for tattooed skin.',
      'It is a lightweight option to use alongside your cleanser and a heavier balm or butter.',
    ],
    howTo: ['Cleanse and dry the skin.', 'Pump a small amount onto your fingertips.', 'Smooth over the tattoo.', 'Follow with your balm or butter if you use one.', PACK],
    goodFor: 'A lightweight step in a healing and long-term care routine.',
  },
  'expert-tattoo-care-stick-50ml': {
    seoTitle: 'Tattoo Care Stick 50ml: Roll-On Tattoo Care UK',
    seoDescription: 'KONG Tattoo Care Stick, a 50ml roll-on for easy, mess-free tattoo care. Free UK delivery over £50.',
    about: [
      'KONG Tattoo Care Stick is a 50 ml roll-on that makes it easy to apply care without using your fingers.',
      'It is handy for studio use and for on-the-go top-ups, because you can apply it directly to the skin.',
    ],
    howTo: ['Clean and dry the skin.', 'Roll over the tattoo.', 'Smooth in gently if needed.', PACK],
    goodFor: 'Mess-free application in the studio or on the go.',
  },
  'glow-tattoo-balm-10g': {
    seoTitle: 'Tattoo Balm 10g: Travel Size Tattoo Care UK',
    seoDescription: 'KONG Glow Tattoo Balm 10g, a pocket-sized balm for tattooed skin. Free UK delivery over £50.',
    about: [
      'KONG Glow Tattoo Balm in a small 10 g tin. It is easy to carry, so you can look after your tattoo wherever you are.',
      'It is also a good size to try the balm, or to give to a client after a session.',
    ],
    howTo: ['Make sure the skin is clean and dry.', 'Take a small amount and warm it between your fingers.', 'Smooth a thin layer over the tattoo.', PACK],
    goodFor: 'Carrying in a bag, travelling and trying the balm.',
  },
  'defend-piercing-aftercare-60ml': {
    seoTitle: 'Piercing Aftercare Spray 60ml UK',
    seoDescription: 'KONG Defend Piercing Aftercare Spray 60ml, an easy spray for looking after new piercings. Free UK delivery over £50.',
    about: [
      'KONG Defend Piercing Aftercare Spray is a 60 ml spray for looking after new piercings.',
      'A spray lets you apply care without touching the area, which suits the aftercare advice most piercers give.',
    ],
    howTo: ['Wash your hands first.', 'Spray onto the piercing as directed.', 'Pat dry with a clean paper towel if needed.', 'Follow the aftercare advice from your piercer.', PACK],
    goodFor: 'No-touch care for a new piercing.',
  },
  'expert-tattoo-glide-150g': {
    seoTitle: 'Expert Tattoo Glide 150g for Tattoo Artists UK',
    seoDescription: 'KONG Expert Tattoo Glide 150g, a glide for the studio workstation. Free UK delivery over £50.',
    about: [
      'KONG Expert Tattoo Glide is a 150 g jar from the Expert range, made for the tattoo studio workstation.',
      'It is the product artists reach for during a session, in a jar size that suits a busy studio.',
    ],
    howTo: ['Use during a session as your studio practice recommends.', 'Apply a small amount to the skin as needed.', 'Keep the lid closed when not in use.', PACK],
    goodFor: 'Tattoo artists and busy studios.',
  },
  'renew-tattoo-sealant-110ml': {
    seoTitle: 'Tattoo Sealant Spray 110ml UK',
    seoDescription: 'KONG Renew Tattoo Sealant Spray 110ml, a spray from the Renew range for tattoo care. Free UK delivery over £50.',
    about: [
      'KONG Renew Tattoo Sealant Spray comes in a 110 ml bottle and is part of the Renew range.',
      'A spray is quick to apply and means you do not need to touch the tattoo with your hands.',
    ],
    howTo: ['Clean and dry the tattoo.', 'Hold the bottle at a distance and spray as directed.', 'Allow it to dry before covering with clothing.', PACK],
    goodFor: 'Quick, no-touch care for tattooed skin.',
  },
  'renew-tattoo-butter-150g': {
    seoTitle: 'Tattoo Butter 150g: Tattoo Aftercare UK',
    seoDescription: 'KONG Renew Tattoo Butter 150g, a rich tattoo aftercare butter for new and healed ink. Free UK delivery over £50.',
    about: [
      'KONG Renew Tattoo Butter is a rich aftercare butter in a 150 g tin. It is the centrepiece of the Renew range for healing tattoos.',
      'A little goes a long way, which makes the large tin good value for the whole healing period and for long-term care of healed ink.',
    ],
    howTo: ['Wash your hands, then cleanse and dry the tattoo.', 'Take a small amount and warm it between your fingers.', 'Smooth a thin layer over the tattoo.', 'Repeat a few times a day as your artist advises.', PACK],
    goodFor: 'Healing a new tattoo and keeping healed ink moisturised.',
  },
}

const GENERIC: ProductContent = {
  seoTitle: '',
  seoDescription: '',
  about: ['A KONG Tattoo Care product made for tattooed skin.'],
  howTo: [PACK],
  goodFor: 'Tattoo care.',
}

const RAPID_8: ProductContent = {
  ...C['numb-rapid-cream-15g'],
  seoTitle: 'Numb Rapid Cream 15g 8%: Stronger Tattoo Numbing Cream UK',
  seoDescription: 'KONG Numb Rapid Cream 15g 8%, a stronger-strength topical numbing cream for tattoo sessions. Ask your artist first. Free UK delivery over £50.',
  about: [
    'KONG Numb Rapid Cream 15g 8% is a stronger-strength topical numbing cream in a discreet 15 g tube, made for use before a tattoo session.',
    'The 5% version suits most sessions. The 8% is for people who want the stronger option. Effects vary from person to person, and you should check with your tattoo artist before using any numbing product.',
  ],
}

const NUMB_SPRAY: ProductContent = {
  seoTitle: 'Numb Instant Spray for Tattoos UK',
  seoDescription: 'KONG Numb Instant Spray, a topical numbing spray for tattoo sessions. Ask your artist first. Free UK delivery over £50.',
  about: [
    'KONG Numb Instant Spray is a topical numbing spray made for use around a tattoo session.',
    'A spray is quick to apply. As with any numbing product, ask your tattoo artist first and follow the directions on the pack.',
  ],
  howTo: ['Ask your tattoo artist whether they are happy for you to use a numbing product.', 'Apply as directed on the pack.', 'Do not use on broken skin.', PACK],
  goodFor: 'Quick numbing for shorter sessions or touch-ups.',
}

export function contentForTitle(title: string): ProductContent {
  const z = zsForTitle(title)
  if (z && C[z.slug]) return C[z.slug]
  const t = title.toLowerCase()
  if (t.includes('rapid') && t.includes('8%')) return RAPID_8
  if (t.includes('instant spray') || t.includes('numb')) return NUMB_SPRAY
  return { ...GENERIC, seoTitle: `${title} | Tattoo Care UK`, seoDescription: `KONG ${title} for tattooed skin. Free UK delivery over £50.` }
}
