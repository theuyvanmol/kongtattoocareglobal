import type { MetadataRoute } from 'next'
import { getProducts } from '@/lib/catalog'
import { BLOG_POSTS } from '@/lib/blog-posts'
import { CITIES } from '@/lib/uk-cities'

const BASE = 'https://www.kongtattoocareglobal.com'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/shop`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${BASE}/bundle`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/best-sellers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/artist-favourites`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/care-by-stage`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/caught-on-camera`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/archive`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/artists`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/kong-kingdom`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/login`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ...['contact','shipping-policy','returns-policy','privacy-policy','terms-of-service'].map((x) => ({ url: `${BASE}/${x}`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.4 })),
    { url: `${BASE}/guides`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/tools/tattoo-cost-calculator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/tools/tattoo-healing-tracker`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    ...CITIES.map((c) => ({ url: `${BASE}/tattoo-studios/${c.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...BLOG_POSTS.map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'monthly' as const, priority: 0.75 })),
  ]

  let productPages: MetadataRoute.Sitemap = []
  try {
    const products = await getProducts(100)
    productPages = products.map((node) => ({
      url: `${BASE}/products/${node.handle}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  } catch {}

  return [...staticPages, ...productPages]
}
