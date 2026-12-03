import type { Metadata } from 'next'
import { site } from '@/content/site'
import { seo } from '@/content/ui'

/** Metadata satu halaman: title, description, canonical, Open Graph, dan Twitter (PRD 7.2). */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: seo.ogAlt }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: 'id_ID',
      type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
