import type { MetadataRoute } from 'next'
import { business } from '@/config/business'
import { routes } from '@/data/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: new URL(path, business.siteUrl).toString(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : path.startsWith('/films') ? 0.8 : 0.6,
  }))
}
