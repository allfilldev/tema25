import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

/** Selalu boleh di-crawl; bila `seo.indexable` false, halaman memakai meta robots `noindex, follow` (layout). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', site.url).toString(),
  }
}
