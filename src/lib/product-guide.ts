import { zsForTitle } from './zs'

export const STAGES = [
  { key: 'before', label: 'Before your session', short: 'Before' },
  { key: 'during', label: 'During your session', short: 'During' },
  { key: 'wash', label: 'First wash', short: 'First wash' },
  { key: 'healing', label: 'Healing weeks', short: 'Healing' },
  { key: 'healed', label: 'Healed tattoo', short: 'Healed' },
] as const
export type StageKey = (typeof STAGES)[number]['key'] | 'piercing'

export interface ProductGuide {
  stage: StageKey
  also?: StageKey[]
  when: string[]
  why: string[]
  skip: string
  faq: { q: string; a: string }[]
}

const PATCH = { q: 'Should I patch test first?', a: 'Yes, if you have sensitive skin or allergies. Try a small amount on a small area of skin and wait before using it more widely. Stop using it and speak to a doctor or pharmacist if you get a reaction.' }
const ARTIST = { q: 'What does my tattoo artist say about aftercare?', a: 'Always follow your artist’s own aftercare advice first. Our products are made to fit alongside it, and your artist knows your tattoo, your skin and the studio’s process.' }

const NUMB_FAQ = [
  { q: 'Do I need to tell my tattoo artist?', a: 'Yes. Ask your artist before you buy or use any numbing product. Some studios have their own rules and timings, and some prefer you do not use one.' },
  { q: 'Where should I not use it?', a: 'Do not use it on broken, irritated or inflamed skin, or near eyes, mouth or other sensitive areas. Follow the directions and the timings printed on the pack.' },
  { q: 'Will it stop all feeling?', a: 'No product works the same for everyone. It is designed to reduce sensation in the surface of the skin, and results vary from person to person.' },
  PATCH,
]
const NUMB_WHY = ['Many people use a numbing product to feel more comfortable during longer or more sensitive sessions.', 'Easy to bring to your appointment once your artist has agreed.', 'Clear directions and timings on the pack.']

export const GUIDES: Record<string, ProductGuide> = {
  'glow-foam-cleanser-185ml': {
    stage: 'wash', also: ['healing', 'healed'],
    when: ['For the first wash of a new tattoo, after your artist says it is ready.', 'Daily while the tattoo heals.', 'To clean healed ink before moisturiser or suncream.'],
    why: ['A foam is easy to apply with clean hands and no scrubbing.', 'The pump bottle keeps things clean and measured.', 'Makes a simple first step in a routine with the Renew and Glow range.'],
    skip: 'Not needed if your artist has given you a different wash routine.',
    faq: [{ q: 'How often should I wash a new tattoo?', a: 'Follow your artist’s advice. Most people wash gently once or twice a day during healing, then pat dry with a clean paper towel.' }, { q: 'Can I use it on healed tattoos?', a: 'Yes. It is made for tattooed skin, new and healed.' }, PATCH, ARTIST],
  },
  'numb-rapid-cream-15g': { stage: 'before', when: ['Before a tattoo session, once your artist has agreed.', 'For shorter pieces or smaller areas where you want a smaller tube.', 'Follow the timings on the pack.'], why: NUMB_WHY, skip: 'Not for use on broken skin. Skip it if your artist asks you not to use one.', faq: NUMB_FAQ },
  'defend-hydrating-suncream-50g': {
    stage: 'healed',
    when: ['Once your tattoo has fully healed and you are going outside.', 'On holiday, at festivals, in the garden or at the beach.', 'Every day on tattoos that are often in the sun.'],
    why: ['Sun is one of the main reasons tattoos fade, so protecting healed ink helps keep colour looking sharp.', 'SPF30 in a 50 g tube that is easy to carry.', 'Hydrating, so it fits into a tattoo care routine.'],
    skip: 'Not for use on a tattoo that is still healing, unless your artist advises it.',
    faq: [{ q: 'When can I use suncream on a new tattoo?', a: 'Keep a healing tattoo out of direct sun and covered with loose clothing. Use suncream once it has fully healed, unless your artist tells you otherwise.' }, { q: 'Does suncream stop tattoos fading?', a: 'It helps protect against sun exposure, which is a common cause of fading. Reapply as directed on the pack, especially after swimming or sweating.' }, PATCH],
  },
  'renew-relief-cream-30g': {
    stage: 'healing',
    when: ['During the healing weeks, when the skin feels dry or tight.', 'After washing and drying the tattoo.', 'As your artist advises.'],
    why: ['Made for the aftercare stage of a new tattoo.', 'A 30 g tube that is easy to keep in a bag.', 'Sits alongside the Renew Tattoo Butter and Repair Serum.'],
    skip: 'Follow your artist’s advice if they have given you a different aftercare product.',
    faq: [{ q: 'How much should I use?', a: 'A thin layer is enough. Let it absorb, and repeat as directed on the pack during healing.' }, PATCH, ARTIST],
  },
  'glow-tattoo-balm-50g': {
    stage: 'healed', also: ['healing'],
    when: ['Day to day on healed tattoos to keep skin comfortable.', 'During healing if your artist is happy for you to use a balm.', 'After showering and drying.'],
    why: ['A 50 g tin that is good for regular use.', 'Warms between your fingers and smooths on thinly.', 'Helps keep skin feeling comfortable and ink looking its best.'],
    skip: 'If you want something for the very first wash, start with the Foam Cleanser.',
    faq: [{ q: 'Balm or butter: which should I choose?', a: 'The Tattoo Butter is a richer 150 g tin for the healing period. The Glow Balm 50 g suits everyday care and is easier to carry.' }, PATCH],
  },
  'renew-repair-serum-60ml': {
    stage: 'healing', also: ['healed'],
    when: ['After cleansing, as a light step in your routine.', 'Before a heavier balm or butter.', 'In warmer weather, when you want something lightweight.'],
    why: ['Lightweight, so it suits people who dislike heavy products.', 'The pump bottle is quick and tidy.', 'Layers well with the Butter or Balm.'],
    skip: 'If you want one single product for healing, the Tattoo Butter is the simpler pick.',
    faq: [{ q: 'Do I need the serum as well as the butter?', a: 'No. You can use either on its own. The serum is a lighter extra step if you like layering.' }, PATCH],
  },
  'expert-tattoo-care-stick-50ml': {
    stage: 'healing', also: ['healed'],
    when: ['When you are out and about and need a quick top-up.', 'In the studio, to apply care without using fingers.', 'On areas that are hard to reach.'],
    why: ['Roll-on, so there is no mess on your hands.', 'Easy to carry in a bag or pocket.', 'Good for studios who hand products to clients.'],
    skip: 'Not a replacement for washing. Clean the skin first.',
    faq: [{ q: 'Is it hygienic to share?', a: 'We suggest each person has their own stick. If you use one in a studio, follow the studio’s hygiene practice.' }, PATCH],
  },
  'glow-tattoo-balm-10g': {
    stage: 'healed', also: ['healing'],
    when: ['In a bag, pocket or travel kit.', 'To try the balm before buying the larger tin.', 'As a take-home product for clients after a session.'],
    why: ['Pocket-sized 10 g tin.', 'Same balm as the 50 g tin.', 'A low-cost way to start a routine.'],
    skip: 'If you want a lot of coverage, the 50 g tin or the Tattoo Butter gives you more.',
    faq: [{ q: 'Is it the same as the 50 g balm?', a: 'Yes, it is the same Glow Tattoo Balm in a smaller tin.' }, PATCH],
  },
  'defend-piercing-aftercare-60ml': {
    stage: 'piercing',
    when: ['As part of the aftercare routine for a new piercing.', 'When you want to care for the area without touching it.', 'As your piercer advises.'],
    why: ['A spray means no touching, which suits most piercers’ advice.', 'A 60 ml bottle that is easy to carry.', 'Quick to use.'],
    skip: 'This is for piercings. For tattoos, choose the cleanser, butter or balm.',
    faq: [{ q: 'Can I use it on tattoos?', a: 'It is made for piercing aftercare. For tattoo aftercare, see the cleanser, butter and balm.' }, { q: 'What should I follow first?', a: 'Always follow your piercer’s aftercare advice first.' }],
  },
  'expert-tattoo-glide-150g': {
    stage: 'during',
    when: ['During a tattoo session, as your studio practice recommends.', 'At the artist’s workstation.', 'In a busy studio that goes through product.'],
    why: ['A 150 g jar that suits a busy studio.', 'Part of the Expert range for artists.', 'Easy to keep at the workstation.'],
    skip: 'This is an artist product. If you are the client, look at the aftercare range.',
    faq: [{ q: 'Is it for clients?', a: 'It is made for studio use by artists. Clients usually want the cleanser, butter or balm.' }, { q: 'Can studios buy in bulk?', a: 'Yes, get in touch at info@kongtattoocareuk.com and we will help.' }],
  },
  'renew-tattoo-sealant-110ml': {
    stage: 'healing',
    when: ['After washing and drying a tattoo.', 'When you want to avoid touching the area.', 'Before covering the tattoo with clothing.'],
    why: ['Spray means no touching.', 'Quick to apply on larger pieces.', 'A 110 ml bottle that is easy to carry.'],
    skip: 'Let it dry before covering with clothing.',
    faq: [{ q: 'How far should I spray from?', a: 'Hold the bottle at a distance and spray as directed on the pack.' }, PATCH, ARTIST],
  },
  'renew-tattoo-butter-150g': {
    stage: 'healing', also: ['healed'],
    when: ['After washing a new tattoo, as your artist advises.', 'A few times a day through the healing weeks.', 'On healed ink, to keep it moisturised.'],
    why: ['A rich butter in a big 150 g tin, so a little goes a long way.', 'Good value for the whole healing period.', 'The centrepiece of the Renew range.'],
    skip: 'If you want something to carry around, pair it with the 10 g Glow Balm.',
    faq: [{ q: 'How much should I use?', a: 'A small amount warmed between your fingers and smoothed on thinly is enough.' }, { q: 'Can I use it on healed tattoos?', a: 'Yes. It is made for new and healed tattooed skin.' }, PATCH, ARTIST],
  },
}

const RAPID_8: ProductGuide = { ...GUIDES['numb-rapid-cream-15g'], when: ['Before a session, once your artist has agreed, if you want the stronger 8% option.', 'Apply 45 minutes before under cling film, as directed.', 'Follow the timings on the pack.'] }
const NUMB_SPRAY: ProductGuide = { stage: 'before', when: ['Before a short session or a touch-up, once your artist has agreed.', 'When you want a quick-to-apply option.', 'Follow the timings on the pack.'], why: NUMB_WHY, skip: 'Not for use on broken skin. Skip it if your artist asks you not to use one.', faq: NUMB_FAQ }

export function guideForTitle(title: string): ProductGuide | null {
  const z = zsForTitle(title)
  if (z && GUIDES[z.slug]) return GUIDES[z.slug]
  const t = title.toLowerCase()
  if (t.includes('rapid') && t.includes('8%')) return RAPID_8
  if (t.includes('numb')) return NUMB_SPRAY
  return null
}

export function stageOf(title: string): StageKey | null {
  return guideForTitle(title)?.stage ?? null
}

export const HEADLINES: Record<StageKey, { kicker: string; big: string }> = {
  before: { kicker: 'Planning your session', big: 'Plan it before you sit.' },
  during: { kicker: 'In the studio', big: 'Built for the workstation.' },
  wash: { kicker: 'The first step', big: 'Start clean. Heal right.' },
  healing: { kicker: 'The healing weeks', big: 'The weeks that matter most.' },
  healed: { kicker: 'Long-term care', big: 'Keep healed ink sharp.' },
  piercing: { kicker: 'Piercing aftercare', big: 'Hands off. Done right.' },
}
