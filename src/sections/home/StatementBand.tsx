import Link from 'next/link'
import { Photo } from '@/components/Photo'
import { home } from '@/content/home'
import { photos } from '@/content/photos'
import { HeroVideo } from './HeroVideo'

/**
 * Band video penuh dengan satu kalimat besar. Memakai video loop yang sama dengan hero versi lama:
 * poster tampil dulu, video dimuat saat band terlihat (tidak dimuat untuk Save-Data, koneksi lambat,
 * atau reduced motion). Rasio mengikuti video: 16:9 di desktop, potret di HP. Media mengecil pelan saat discroll.
 */
export function StatementBand() {
  const t = home.statement
  return (
    <section
      data-tone="dark"
      aria-label={t.lines.join(' ')}
      className="relative aspect-[9/16] max-h-[88svh] w-full overflow-hidden text-white sm:aspect-[4/5] lg:aspect-video lg:max-h-none"
    >
      <div className="band-zoom absolute inset-0">
        <Photo photo={photos.videoPosterHp} sizes="100vw" className="absolute! inset-0 lg:hidden" />
        <Photo photo={photos.videoPoster} sizes="100vw" className="absolute! inset-0 hidden lg:block" />
        <HeroVideo />
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-[2] bg-[rgba(20,32,26,0.45)]" />
      <div className="absolute inset-0 z-[3]">
        <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-end gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-20">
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
      </div>
    </section>
  )
}
