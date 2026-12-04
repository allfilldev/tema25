import type { Metadata } from 'next'
import { seo } from '@/content/ui'
import { pageMetadata } from '@/lib/metadata'
import { BookingRequest } from '@/sections/home/BookingRequest'
import { FaqHome } from '@/sections/home/FaqHome'
import { GallerySlider } from '@/sections/home/GallerySlider'
import { HeroSplit } from '@/sections/home/HeroSplit'
import { ReviewGrid } from '@/sections/home/ReviewGrid'
import { StatementBand } from '@/sections/home/StatementBand'
import { UnitRows } from '@/sections/home/UnitRows'

export const metadata: Metadata = pageMetadata({ ...seo.home, path: '/' })

/** Beranda versi Ruang (Opsi C): hero split, bar booking, unit bernomor, band foto, galeri, ulasan, FAQ, form booking. */
export default function HomePage() {
  return (
    <>
      <HeroSplit />
      <UnitRows />
      <StatementBand />
      <GallerySlider />
      <ReviewGrid />
      <FaqHome />
      <BookingRequest />
    </>
  )
}
