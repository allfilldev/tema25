import Link from 'next/link'
import { Photo } from '@/components/Photo'
import { home } from '@/content/home'

/** Band foto penuh dengan satu kalimat besar. Foto mengecil pelan saat discroll. */
export function StatementBand() {
  const t = home.statement
  return (
    <section data-tone="dark" aria-label={t.lines.join(' ')} className="relative overflow-hidden text-white">
      <Photo photo={t.photo} sizes="100vw" className="band-zoom absolute! inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(20,32,26,0.5)]" />
      <div className="relative mx-auto flex min-h-[520px] max-w-[1440px] flex-col justify-end gap-8 px-5 py-14 sm:px-8 lg:min-h-[720px] lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-20">
        <p className="m-0 text-[44px] leading-[0.98] font-medium tracking-[-0.045em] lg:text-[84px]">
          {t.lines.map((l) => (
            <span key={l} data-reveal="" className="block">
              {l}
            </span>
          ))}
        </p>
        <Link href="#galeri" className="btn self-start bg-white! text-ink! lg:self-end">
          {t.link} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
