import type { Metadata } from 'next'
import { home } from '@/content/home'
import { seo } from '@/content/ui'
import { pageMetadata } from '@/lib/metadata'
import { Galeri } from '@/sections/home/Galeri'
import { Hero } from '@/sections/home/Hero'
import { InfoPenting } from '@/sections/home/InfoPenting'
import { Tentang } from '@/sections/home/Tentang'
import { Ulasan } from '@/sections/home/Ulasan'
import { UnitCards } from '@/sections/home/UnitCards'
import { CtaSection } from '@/sections/shared/CtaSection'

export const metadata: Metadata = pageMetadata({ ...seo.home, path: '/' })

export default function HomePage() {
  return (
    <>
      <Hero />
      <Tentang />
      <UnitCards />
      <Galeri />
      <Ulasan />
      <InfoPenting />
      <CtaSection title={home.cta.title} lead={home.cta.lead} photo={home.cta.photo} />
    </>
  )
}
