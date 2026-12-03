import { booking } from '@/content/booking'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import { units } from '@/content/units'
import { info } from '@/content/info'

const abs = (path: string) => new URL(path, site.url).toString()
const time = (t: string) => t.replace('.', ':')

/** JSON-LD LodgingBusiness dari site.ts dan units.ts, tanpa alamat jalan dan tanpa rating (PRD 7.2). */
export function lodgingJsonLd() {
  const prices = units.flatMap((u) => [u.prices.weekday, u.prices.peak])
  const fmt = (n: number) => `Rp${n.toLocaleString('id-ID')}`
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: site.name,
    description: site.description,
    url: site.url,
    image: abs(photos.heroPoster.src),
    telephone: `+${site.contact.whatsapp}`,
    email: site.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.label,
      addressRegion: site.location.region,
      addressCountry: 'ID',
    },
    checkinTime: time(booking.checkInTime),
    checkoutTime: time(booking.checkOutTime),
    petsAllowed: false,
    priceRange: `${fmt(Math.min(...prices))} - ${fmt(Math.max(...prices))}`,
    amenityFeature: info.facilities.list.map((f) => ({ '@type': 'LocationFeatureSpecification', name: f.text, value: true })),
    containsPlace: units.map((u) => ({
      '@type': 'Accommodation',
      name: u.name,
      description: u.desc,
      url: abs(`/unit#${u.slug}`),
      occupancy: { '@type': 'QuantitativeValue', minValue: 1, maxValue: u.capacity.max },
    })),
  }
}

/** BreadcrumbList untuk /unit dan /info. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: abs('/') },
      { '@type': 'ListItem', position: 2, name, item: abs(path) },
    ],
  }
}
