import Link from 'next/link'
import { faq } from '@/content/faq'
import { home } from '@/content/home'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { generalWaUrl } from '@/lib/whatsapp'

/** FAQ dua kolom: judul di kiri, lima pertanyaan di kanan. */
export function FaqHome() {
  const t = home.faqHome
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-16 lg:py-[120px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div className="flex flex-col gap-5">
          <h2 id="faq-title" className="h2">
            {t.heading}
          </h2>
          <p className="lead max-w-[320px]">{t.lead}</p>
          <div className="flex flex-wrap gap-2">
            <a href={generalWaUrl(site)} target="_blank" rel="noopener noreferrer" className="btn btn-ink min-h-11 px-5 text-sm">
              {ui.askWa}
            </a>
            <Link href="/info#aturan" className="btn-outline min-h-11 px-5 text-sm">
              {t.more}
            </Link>
          </div>
        </div>
        <div className="border-t border-ink">
          {faq.items.slice(0, 5).map((f, k) => (
            <details key={f.q} className="faq group border-b border-line">
              <summary className="flex items-start gap-5 py-6 lg:py-7">
                <span className="mono w-6 flex-none pt-1.5 text-meta">{String(k + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-[18px] leading-[1.35] font-medium tracking-[-0.015em] text-ink lg:text-[21px]">{f.q}</span>
                <span aria-hidden="true" className="faq-icon flex-none text-[24px] leading-none text-ink" />
              </summary>
              <p className="m-0 pb-7 pl-11 text-[15px] leading-[1.65] text-body lg:max-w-[620px] lg:text-[16px]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
