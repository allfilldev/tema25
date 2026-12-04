import Link from 'next/link'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { units } from '@/content/units'
import { generalWaUrl } from '@/lib/whatsapp'
import { BookingLink } from './booking/BookingLink'
import { Logo } from './Logo'

const linkCls = 'text-white/70 no-underline transition-colors hover:text-white'

/** Footer hitam: brand, Unit, Info, Kontak, wordmark, baris copyright. */
export function Footer() {
  return (
    <footer data-tone="dark" className="w-full bg-ink font-sans text-white/70">
      <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 pt-14 pb-6 sm:px-8 lg:gap-16 lg:px-12 lg:pt-20 lg:pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.6fr] lg:gap-x-12">
          <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Logo className="h-8 w-11 text-white" />
              <span className="text-[24px] font-medium tracking-[-0.03em] text-white">{site.name}</span>
            </div>
            <p className="m-0 max-w-[340px] text-[15px] leading-[1.6]">{site.description}</p>
            <BookingLink className="btn min-h-12 self-start bg-white! px-5 text-sm text-ink!">{ui.cta}</BookingLink>
          </div>
          <nav aria-label={ui.footer.unit} className="flex flex-col gap-3 text-[15px]">
            <span className="mono mb-1 text-white/45">{ui.footer.unit}</span>
            {units.map((u) => (
              <Link key={u.id} href={`/unit#${u.slug}`} className={linkCls}>
                {u.name}
              </Link>
            ))}
          </nav>
          <nav aria-label={ui.footer.info} className="flex flex-col gap-3 text-[15px]">
            <span className="mono mb-1 text-white/45">{ui.footer.info}</span>
            {ui.footer.infoLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="col-span-2 flex flex-col gap-3 text-[15px] leading-normal lg:col-span-1">
            <span className="mono mb-1 text-white/45">{ui.footer.contact}</span>
            <a href={generalWaUrl(site)} target="_blank" rel="noopener noreferrer" className="text-white no-underline hover:underline">
              {ui.footer.whatsappPrefix} {site.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} className={linkCls}>
              {site.contact.email}
            </a>
            <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {site.contact.address}
            </a>
            <span>{site.contact.hoursLabel}</span>
            <a href={site.contact.instagram.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {ui.footer.instagramPrefix} {site.contact.instagram.handle}
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="-mb-3 overflow-hidden pb-[0.04em] text-[clamp(72px,21vw,320px)] leading-[0.8] font-medium tracking-[-0.05em] whitespace-nowrap text-white"
        >
          {site.name}
        </div>
        <div className="mono flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 text-[11px] text-white/45">
          <span>
            © {site.copyrightYear} {site.name}. {site.showcase.note}
          </span>
          <span>{site.showcase.credit}</span>
        </div>
      </div>
    </footer>
  )
}
