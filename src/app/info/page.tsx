import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { infoPage } from '@/content/pages'
import { site } from '@/content/site'
import { seo } from '@/content/ui'
import { pageMetadata } from '@/lib/metadata'
import { breadcrumbJsonLd } from '@/lib/schema'
import { Aturan } from '@/sections/info/Aturan'
import { CaraBooking } from '@/sections/info/CaraBooking'
import { Fasilitas } from '@/sections/info/Fasilitas'
import { Faq } from '@/sections/info/Faq'
import { Lokasi } from '@/sections/info/Lokasi'
import { CtaSection } from '@/sections/shared/CtaSection'
import { PageIntro } from '@/sections/shared/PageIntro'

export const metadata: Metadata = pageMetadata({ ...seo.info, path: '/info' })

export default function InfoPage() {
  const i = infoPage.intro
  return (
    <>
      <PageIntro eyebrow={i.eyebrow} title={i.title} lead={i.lead} jumpLabel={i.jumpLabel} chips={i.chips} />
      <Fasilitas />
      <Lokasi />
      <CaraBooking />
      <Aturan />
      <Faq />
      <CtaSection title={{ text: infoPage.ctaSection.title }} lead={infoPage.ctaSection.lead} />
      {site.seo.structuredData && <JsonLd data={breadcrumbJsonLd(i.eyebrow, '/info')} />}
    </>
  )
}
