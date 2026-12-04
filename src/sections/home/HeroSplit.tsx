import { Photo } from '@/components/Photo'
import { home } from '@/content/home'
import { unitById } from '@/content/units'
import { BookingBar } from './BookingBar'

/** Hero split: teks dan foto kecil di kiri, foto besar di kanan dengan clip reveal. Bar booking hitam di bawahnya. */
export function HeroSplit() {
  const h = home.hero
  const [l1, l2] = splitTitle(h.title)
  return (
    <section aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[max(600px,calc(100svh-256px))] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between gap-10 px-5 pt-10 pb-10 sm:px-8 lg:px-12 lg:pt-12 lg:pb-10">
          <div className="flex flex-col gap-6 lg:gap-8">
            <p className="eb">{h.eyebrow}</p>
            <h1
              id="hero-title"
              className="m-0 text-[48px] leading-[0.96] font-medium tracking-[-0.045em] text-ink sm:text-[60px] lg:text-[clamp(56px,5.4vw,80px)]"
            >
              <span className="hero-line">
                <span>{l1}</span>
              </span>
              <span className="hero-line">
                <span>{l2}</span>
              </span>
            </h1>
            <p className="fade-late m-0 max-w-[360px] text-[16px] leading-[1.55] text-body lg:text-[17px]">{h.lead.text}</p>
          </div>
          <div className="fade-late hidden items-end gap-5 lg:flex">
            <Photo photo={h.inset} sizes="180px" className="zoom-hover h-[220px] w-[180px] flex-none" />
            <div className="flex flex-col gap-1 pb-1">
              <span className="text-[40px] leading-none font-medium tracking-[-0.04em] text-ink">{h.climate[0]}</span>
              <span className="mono text-meta">{h.climate[1]}</span>
            </div>
          </div>
        </div>
        <div className="hero-wipe relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:aspect-auto">
          <Photo photo={h.main} sizes="(min-width: 1024px) 58vw, 100vw" priority className="absolute! inset-0" />
          <span className="mono absolute bottom-4 left-4 bg-white px-2.5 py-1.5 text-ink lg:bottom-6 lg:left-6">{unitById('pinus').name}</span>
        </div>
      </div>
      <BookingBar />
    </section>
  )
}

/** "Tiga rumah di hutan pinus." -> ["Tiga rumah", "di hutan pinus."] */
function splitTitle(t: string): [string, string] {
  const w = t.split(' ')
  const cut = Math.ceil(w.length / 2) - 1
  return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')]
}
