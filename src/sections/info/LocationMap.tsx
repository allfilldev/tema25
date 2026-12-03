import { Icon } from '@/components/Icon'
import { info } from '@/content/info'

const q = encodeURIComponent(info.location.map.query)

/** URL embed Google Maps tanpa API key. */
export const mapEmbedUrl = `https://www.google.com/maps?q=${q}&z=${info.location.map.zoom}&hl=id&output=embed`
/** URL untuk membuka lokasi di aplikasi atau situs Google Maps. */
export const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${q}`

/** Peta Google Maps (iframe lazy) + link "Buka di Google Maps". */
export function LocationMap() {
  const m = info.location.map
  return (
    <div className="flex flex-col">
      <div className="relative aspect-[4/3] w-full bg-photo lg:aspect-[7/6]">
        <iframe
          src={mapEmbedUrl}
          title={m.title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 block size-full border-0"
        />
      </div>
      <a
        href={mapOpenUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-between gap-3 border-t border-line px-4 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-lt lg:px-5"
      >
        {m.openLabel}
        <Icon name="arrowUpRight" />
      </a>
    </div>
  )
}
