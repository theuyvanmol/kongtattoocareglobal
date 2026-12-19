import type { ShopifyProduct } from './types'
import catalogueJson from './zs-catalogue.json'

export interface ZsProduct {
  name: string
  size: string
  cat: string
  slug: string
  images: string[]
  boxed?: boolean
  description: string
  galleryLabels: string[]
  alt: string[]
}

export const ZS_CATALOGUE = catalogueJson as ZsProduct[]

export const ZS_TONES: Record<string, string> = {
  Glow: '#baff39',
  Renew: '#59baff',
  Defend: '#ffd33d',
  Numb: '#ff607c',
  Expert: '#baff39',
}

// Words that must ALL appear in the Shopify product title (lowercase) to match a redesign product.
const MATCH: Record<string, string[]> = {
  'glow-foam-cleanser-185ml': ['foam', 'cleanser'],
  'numb-rapid-cream-15g': ['rapid', '5%'],
  'defend-hydrating-suncream-50g': ['suncream'],
  'renew-relief-cream-30g': ['relief'],
  'glow-tattoo-balm-50g': ['balm', '50'],
  'renew-repair-serum-60ml': ['serum'],
  'expert-tattoo-care-stick-50ml': ['stick'],
  'glow-tattoo-balm-10g': ['balm', '10'],
  'defend-piercing-aftercare-60ml': ['piercing'],
  'expert-tattoo-glide-150g': ['glide'],
  'renew-tattoo-sealant-110ml': ['sealant'],
  'renew-tattoo-butter-150g': ['butter'],
}

export function zsForTitle(title: string): ZsProduct | null {
  const t = title.toLowerCase()
  // The 8% tube uses the same packaging as the 5%, so it shares its photos.
  if (t.includes('rapid') && t.includes('8%')) return ZS_CATALOGUE.find((p) => p.slug === 'numb-rapid-cream-15g') ?? null
  for (const p of ZS_CATALOGUE) {
    const words = MATCH[p.slug]
    if (words && words.every((w) => t.includes(w))) return p
  }
  return null
}

export function shopifyForZsSlug(slug: string, products: ShopifyProduct[]): ShopifyProduct | null {
  const words = MATCH[slug]
  if (!words) return null
  return products.find((p) => words.every((w) => p.title.toLowerCase().includes(w))) ?? null
}

export function zsCollection(title: string): string {
  const t = title.toLowerCase()
  const z = zsForTitle(title)
  if (z) return z.cat
  if (t.includes('numb') || t.includes('rapid')) return 'Numb'
  if (t.includes('sun') || t.includes('balm') || t.includes('foam')) return 'Glow'
  if (t.includes('glide') || t.includes('stick') || t.includes('expert')) return 'Expert'
  if (t.includes('piercing')) return 'Defend'
  return 'Renew'
}

/** Rewrite redesign links to the live routes. Product links go to the real Shopify handle. */
export function fixLinks(html: string, products: ShopifyProduct[]): string {
  let out = html.replace(/href="\/products\/([a-z0-9-]+)\/"/g, (_m, slug: string) => {
    const p = shopifyForZsSlug(slug, products)
    const handle = p ? p.handle : KNOWN_HANDLES[slug]
    return handle ? `href="/products/${handle}"` : 'href="/shop"'
  })
  out = out
    .replace(/href="\/shop\/\?/g, 'href="/shop?')
    .replace(/href="\/(shop|best-sellers|artist-favourites|care-by-stage|caught-on-camera|archive)\/"/g, 'href="/$1"')
    .replace(/https:\/\/www\.kongtattoocareglobal\.com\/"/g, '/"')
  return out
}

export const SITE_URL = 'https://www.kongtattoocareglobal.com'

// Live Shopify handles, used only if the Shopify list can't be fetched, so links still reach real product pages.
export const KNOWN_HANDLES: Record<string, string> = {
  'glow-foam-cleanser-185ml': 'foam-cleanser',
  'numb-rapid-cream-15g': 'rapid-cream-15g',
  'defend-hydrating-suncream-50g': 'hydrating-suncream-spf30',
  'renew-relief-cream-30g': 'relief-cream-30g',
  'glow-tattoo-balm-50g': 'tattoo-balm-50g',
  'renew-repair-serum-60ml': 'repair-serum',
  'glow-tattoo-balm-10g': 'tattoo-balm-10g',
  'defend-piercing-aftercare-60ml': 'piercing-aftercare-spray',
  'expert-tattoo-glide-150g': 'expert-tattoo-glide',
  'renew-tattoo-sealant-110ml': 'tattoo-sealant-spray',
  'renew-tattoo-butter-150g': 'tattoo-butter-150g',
}
