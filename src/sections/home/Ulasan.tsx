import { Photo } from '@/components/Photo'
import { Eyebrow } from '@/components/Eyebrow'
import { home } from '@/content/home'
import { reviews } from '@/content/reviews'
import { site } from '@/content/site'

/** Ulasan tamu: slider di HP, grid 4 di desktop (PRD 3.2 no. 5). */
export function Ulasan() {
  const t = home.reviews
  return (
    <section id="ulasan" className="py-11 lg:py-28">
      <div className="wrap flex items-end justify-between gap-3 lg:flex-wrap lg:gap-6">
        <div className="flex flex-col gap-3 lg:gap-3.5">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="h2">
            <span className="lg:hidden">{t.title.short}</span>
            <span className="hidden lg:inline">{t.title.text}</span>
          </h2>
        </div>
        <div className="text-right text-[13px] text-body lg:flex lg:items-baseline lg:gap-3 lg:text-left lg:text-sm">
          <strong className="block font-display text-[28px] leading-none font-extrabold text-ink lg:text-[56px]">{site.rating.value}</strong>
          <span className="lg:hidden">{t.ratingSuffix.short}</span>
          <span className="hidden lg:inline">{t.ratingSuffix.text}</span>
        </div>
      </div>
      <div
        tabIndex={0}
        aria-label={t.title.text}
        className="slider mx-auto max-w-[1280px] px-5 pt-5 pb-1 sm:grid sm:grid-cols-2 sm:gap-5 sm:px-8 lg:grid-cols-4 lg:pt-9"
      >
        {reviews.map((r, i) => (
          <figure key={r.name} data-reveal={i % 2 ? '2' : ''} className="m-0 flex w-60 flex-none flex-col gap-3 sm:w-auto lg:gap-3.5">
            <Photo photo={r.photo} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 240px" className="aspect-[4/5] rounded-[18px] lg:rounded-[20px]" />
            <blockquote className="m-0 text-[15px] leading-normal lg:text-base">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="text-[13px] text-body">
              <strong className="text-ink">{r.name}</strong> · {r.unit}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
