import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/unit', '/info'].map((p) => ({
    url: new URL(p, site.url).toString(),
    changeFrequency: 'weekly',
    priority: p === '/' ? 1 : 0.8,
  }))
}
