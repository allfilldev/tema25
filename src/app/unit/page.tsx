import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { unitPage } from '@/content/pages'
import { site } from '@/content/site'
import { seo } from '@/content/ui'
import { units } from '@/content/units'
import { pageMetadata } from '@/lib/metadata'
import { breadcrumbJsonLd } from '@/lib/schema'
import { CtaSection } from '@/sections/shared/CtaSection'
import { PageIntro } from '@/sections/shared/PageIntro'
import { Harga } from '@/sections/unit/Harga'
import { UnitDetail } from '@/sections/unit/UnitDetail'

export const metadata: Metadata = pageMetadata({ ...seo.unit, path: '/unit' })

export default function UnitPage() {
  const i = unitPage.intro
  return (
    <>
      <PageIntro
        eyebrow={i.eyebrow}
        title={i.title}
        lead={{ text: i.lead }}
        jumpLabel={i.jumpLabel}
        chips={[...units.map((u) => ({ label: u.name, href: `#${u.slug}` })), { label: i.priceChip, href: '#harga' }]}
      />
      {units.map((u, k) => (
        <UnitDetail key={u.id} unit={u} reverse={k % 2 === 1} />
      ))}
      <Harga />
      <CtaSection title={{ text: unitPage.ctaSection.title }} lead={unitPage.ctaSection.lead} />
      {site.seo.structuredData && <JsonLd data={breadcrumbJsonLd(i.eyebrow, '/unit')} />}
    </>
  )
}
