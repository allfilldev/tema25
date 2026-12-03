import Link from 'next/link'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { units } from '@/content/units'
import { generalWaUrl } from '@/lib/whatsapp'
import { BookingLink } from './booking/BookingLink'
import { Logo } from './Logo'

const linkCls = 'text-us no-underline transition-colors hover:text-white'

/** Footer: brand, Unit, Info, Kontak, wordmark dekoratif, baris copyright (PRD 3.1). */
export function Footer() {
  return (
    <footer data-tone="dark" className="w-full bg-u2 font-sans text-us">
      <div className="mx-auto box-border flex max-w-[1280px] flex-col gap-8 px-5 pt-12 pb-6 sm:px-8 lg:gap-12 lg:pt-16 lg:pb-7">
        <div className="flex flex-wrap gap-x-6 gap-y-7 lg:gap-x-14 lg:gap-y-10">
          <div className="flex flex-[1.4_1_300px] flex-col gap-[18px]">
            <div className="flex items-center gap-3.5">
              <Logo className="h-11 w-[62px] text-ac" />
              <span className="font-display text-[26px] font-extrabold tracking-[-0.03em] text-white">{site.name}</span>
            </div>
            <p className="m-0 max-w-[360px] text-[15px] leading-[1.6]">{site.description}</p>
            <BookingLink className="btn min-h-[46px] self-start px-5 text-[15px]">{ui.cta}</BookingLink>
          </div>
          <nav aria-label={ui.footer.unit} className="flex flex-[1_1_130px] flex-col gap-3 text-[15px] lg:flex-[1_1_160px]">
            <span className="font-bold text-white">{ui.footer.unit}</span>
            {units.map((u) => (
              <Link key={u.id} href={`/unit#${u.slug}`} className={linkCls}>
                {u.name}
              </Link>
            ))}
          </nav>
          <nav aria-label={ui.footer.info} className="flex flex-[1_1_130px] flex-col gap-3 text-[15px] lg:flex-[1_1_160px]">
            <span className="font-bold text-white">{ui.footer.info}</span>
            {ui.footer.infoLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-[1.6_1_300px] flex-col gap-3 text-[15px] leading-normal">
            <span className="font-bold text-white">{ui.footer.contact}</span>
            <a href={generalWaUrl(site)} target="_blank" rel="noopener noreferrer" className="font-semibold text-white no-underline hover:underline">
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
          className="-mb-4 overflow-hidden pb-[0.06em] font-display text-[clamp(72px,22vw,300px)] leading-[0.8] font-extrabold tracking-[0.01em] whitespace-nowrap text-white"
        >
          {site.name}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-ul pt-[22px] text-[13px] text-ud">
          <span>
            © {site.copyrightYear} {site.name}. {site.showcase.note}
          </span>
          <span>{site.showcase.credit}</span>
        </div>
      </div>
    </footer>
  )
}
