export interface BlogSection {
  h2: string
  p?: string[]
  list?: string[]
}

export interface BlogFaq {
  q: string
  a: string
}

export interface BlogPost {
  slug: string
  title: string
  seoTitle: string
  description: string
  category: string
  date: string // ISO
  readMinutes: number
  image: string
  imageAlt: string
  intro: string
  sections: BlogSection[]
  faq: BlogFaq[]
  products: { handle: string; label: string }[]
}

export const BLOG_AUTHOR = 'KONG Tattoo Care UK'

import { UK_POSTS } from './blog-posts-uk'

const BASE_POSTS: BlogPost[] = [
  {
    slug: 'complete-tattoo-aftercare-guide',
    title: 'Tattoo Aftercare: The Complete UK Guide to Healing',
    seoTitle: 'Tattoo Aftercare UK: Day-by-Day Healing Guide',
    description:
      'How to look after a new tattoo in the UK: what to do on day one, how to wash and moisturise, what to avoid while it heals, and when to speak to a doctor.',
    category: 'Aftercare',
    date: '2026-12-12',
    readMinutes: 7,
    image: '/media/kong-uk-care-by-stage-renew-tattoo-butter.webp',
    imageAlt: 'KONG Tattoo Butter beside black fabric in a tattoo studio',
    intro:
      'A new tattoo is a fresh wound that you wear for life, so the first few weeks matter. This guide covers the basics most UK tattoo artists recommend. Always follow the specific advice your own artist gives you, because they know your skin and the work they have done.',
    sections: [
      {
        h2: 'The first 24 hours',
        p: [
          'Your artist will cover the tattoo before you leave. Follow their instructions on how long to keep the cover on, because it depends on the type of wrap they used.',
          'When you take it off, wash your hands first, then rinse the tattoo gently with lukewarm water and a mild, fragrance-free soap. Pat it dry with a clean paper towel. Do not rub.',
        ],
      },
      {
        h2: 'Days 2 to 14: the healing phase',
        p: [
          'Over the next two weeks the tattoo may feel tender, look slightly red and start to peel or flake. Light itching is common. Do not pick or scratch it, as that can pull ink out and cause scarring.',
        ],
        list: [
          'Wash gently once or twice a day, then pat dry.',
          'Apply a thin layer of a tattoo aftercare balm or butter. A light layer is enough.',
          'Wear clean, loose clothing over the area.',
          'Keep it out of direct sun, swimming pools, the sea and hot baths until fully healed.',
        ],
      },
      {
        h2: 'What a thin layer of aftercare does',
        p: [
          'Keeping healing skin from drying out helps it feel comfortable and stops flakes from tightening. Cleanse first, then apply a small amount and let it absorb. Too much product can clog the skin, so more is not better.',
        ],
      },
      {
        h2: 'Week 3 onwards: looking after healed ink',
        p: [
          'Once the surface has healed, the work is about keeping colour sharp. Moisturise regularly and protect the tattoo from the sun. UV light is one of the biggest causes of faded ink, so use a suncream every time a healed tattoo is exposed.',
        ],
      },
      {
        h2: 'When to get medical advice',
        p: [
          'Some redness and tenderness is normal. If you notice spreading redness, increasing swelling, pus, a bad smell, heat or a fever, contact your GP or call NHS 111. This guide is general advice and does not replace advice from a medical professional.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long does a tattoo take to heal?',
        a: 'The surface usually settles in about two to three weeks, but the skin underneath can take a few months to fully heal. Your artist can tell you what to expect for your tattoo.',
      },
      {
        q: 'How often should I moisturise a new tattoo?',
        a: 'Most artists suggest a thin layer a few times a day once the tattoo has been washed and dried. Follow your artist’s advice and the directions on your product.',
      },
      {
        q: 'Can I go swimming with a new tattoo?',
        a: 'Avoid swimming pools, the sea and hot tubs until the tattoo has fully healed, as soaking can irritate the skin and raise the risk of infection.',
      },
    ],
    products: [
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
    ],
  },
  {
    slug: 'why-numb-cream-works',
    title: 'Numbing Cream for Tattoos: How It Works and How to Use It',
    seoTitle: 'Numbing Cream for Tattoos: How to Use It',
    description:
      'What tattoo numbing cream is, how topical numbing creams work, how to prepare your skin, and what to talk to your tattoo artist about before you use one.',
    category: 'Numbing',
    date: '2026-12-12',
    readMinutes: 5,
    image: '/media/kong-uk-numb-collection-campaign.webp',
    imageAlt: 'KONG Numb Rapid Cream tube and carton on a dark studio counter',
    intro:
      'Tattoos can be uncomfortable, and many people use a topical numbing cream to take the edge off. Here is how these creams work in general, how to prepare, and why you should talk to your artist first.',
    sections: [
      {
        h2: 'How topical numbing creams work',
        p: [
          'Topical numbing creams are applied to the surface of the skin. They are designed to reduce feeling in the top layers, which can make the sensation of the needle less sharp. They do not remove all sensation, and the effect varies from person to person and from one part of the body to another.',
        ],
      },
      {
        h2: 'Talk to your artist first',
        p: [
          'Not every artist works with numbed skin, and some prefer to know in advance because it can change how skin feels and responds. Ask your artist before your appointment whether they are happy for you to use a numbing cream and what they recommend.',
        ],
      },
      {
        h2: 'How to prepare',
        list: [
          'Read the directions on the pack and follow them exactly, including any age and area limits.',
          'Do a patch test on a small area of skin first, in case you react to the product.',
          'Wash and dry the area, apply as directed and keep to the timings on the pack.',
          'Do not use it on broken skin or on areas the directions say to avoid.',
        ],
      },
      {
        h2: 'Aftercare still matters',
        p: [
          'Numbing the skin does not change how the tattoo heals. Once the numbing has worn off, look after the tattoo as your artist advises: gentle washing, a thin layer of aftercare and no soaking or direct sun.',
        ],
      },
      {
        h2: 'When to get medical advice',
        p: [
          'If you have a skin condition, allergies, or you are pregnant or breastfeeding, speak to a pharmacist or your GP before using a numbing product. If you get a reaction, rinse the area and seek advice.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does numbing cream stop tattoos hurting completely?',
        a: 'No. It is designed to reduce sensation in the skin’s surface, but you may still feel pressure and some discomfort.',
      },
      {
        q: 'Do I need to tell my tattoo artist I use numbing cream?',
        a: 'Yes. Ask before your appointment so your artist can tell you whether they are happy to work on numbed skin.',
      },
      {
        q: 'How long before a tattoo should I apply it?',
        a: 'Follow the timings in the directions on your product, as they differ between products.',
      },
    ],
    products: [
      { handle: 'rapid-cream-15g', label: 'Rapid Cream 15g' },
      { handle: 'rapid-cream-30g', label: 'Rapid Cream 30g' },
      { handle: 'numb-instant-spray', label: 'Numb Instant Spray' },
    ],
  },
  {
    slug: 'spf-for-tattoos',
    title: 'Sun Protection for Tattoos: How to Stop Your Ink Fading',
    seoTitle: 'Tattoo Sun Protection: Stop Ink Fading in the UK',
    description:
      'Why sun exposure fades tattoos, how to use suncream on healed tattoos in the UK, and the habits that keep your colours sharp for longer.',
    category: 'Sun protection',
    date: '2026-12-12',
    readMinutes: 5,
    image: '/media/kong-uk-defend-suncream-outdoor-campaign.webp',
    imageAlt: 'KONG Defend Hydrating Suncream beside a tattooed forearm outdoors',
    intro:
      'Sunlight is one of the biggest reasons tattoos lose their sharpness. You do not need a heatwave for it to matter: UV is present on cloudy UK days too. Here is how to protect healed ink.',
    sections: [
      {
        h2: 'Why sun fades tattoos',
        p: [
          'Ultraviolet light can break down tattoo pigment and irritate the skin over it. Over time that can make black ink look grey and colours look dull. Protection is much easier than trying to restore faded work.',
        ],
      },
      {
        h2: 'Wait until the tattoo has healed',
        p: [
          'Keep a new tattoo out of direct sun while it heals, and cover it with loose clothing instead. Do not put suncream on a tattoo that is still healing unless your artist tells you to. Once the surface has healed, suncream becomes part of your routine.',
        ],
      },
      {
        h2: 'How to use suncream on healed ink',
        list: [
          'Use a broad-spectrum suncream and apply it generously to the tattoo.',
          'Apply before you go outside and reapply as directed on the pack, especially after swimming or sweating.',
          'Use it on cloudy days from spring to autumn, and abroad whenever the UV is high.',
          'Add shade and clothing on top, because suncream is not the only protection.',
        ],
      },
      {
        h2: 'Keep the skin in good condition',
        p: [
          'Healthy, moisturised skin shows ink more clearly. Keep up regular moisturising and cleanse gently, then add suncream on top before going out.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I put suncream on a new tattoo?',
        a: 'Not while it is healing, unless your artist advises it. Keep it covered and out of direct sun until the surface has healed.',
      },
      {
        q: 'What SPF should I use on a tattoo?',
        a: 'Choose a broad-spectrum suncream and follow the directions on the pack. KONG Defend Hydrating Suncream is SPF30.',
      },
      {
        q: 'Do tattoos fade even in the UK?',
        a: 'Yes. UV reaches the skin on cloudy days too, so regular protection helps keep ink looking sharp.',
      },
    ],
    products: [
      { handle: 'hydrating-suncream-spf30', label: 'Hydrating Suncream SPF30' },
      { handle: 'tattoo-sealant-spray', label: 'Tattoo Sealant Spray' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
]

export const BLOG_POSTS: BlogPost[] = [...BASE_POSTS, ...UK_POSTS]

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
