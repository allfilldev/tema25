import { Photo } from '@/components/Photo'
import { home } from '@/content/home'
import { reviews } from '@/content/reviews'
import { site } from '@/content/site'

/** Ulasan tamu: empat kolom foto 4:5, kutipan pendek, nama. */
export function ReviewGrid() {
  const t = home.reviews
  return (
    <section id="ulasan" aria-labelledby="ulasan-title" className="py-16 lg:py-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-6 lg:mb-12 lg:pb-8">
          <h2 id="ulasan-title" className="h2">
            {t.heading}
          </h2>
          <p className="m-0 flex items-baseline gap-3">
            <span className="text-[40px] leading-none font-medium tracking-[-0.04em] text-ink lg:text-[48px]">{site.rating.value}</span>
            <span className="mono text-meta">
              {site.rating.count} ulasan {site.rating.source}
            </span>
          </p>
        </div>
        <ul className="slider -mx-5 m-0 list-none px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {reviews.map((r, k) => (
            <li key={r.name} data-reveal="" style={{ transitionDelay: `${k * 80}ms` }} className="flex w-[72vw] flex-none flex-col gap-4 sm:w-[44vw] lg:w-auto">
              <Photo photo={r.photo} sizes="(min-width: 1024px) 25vw, 72vw" className="zoom-hover aspect-[4/5]" />
              <blockquote className="m-0 text-[18px] leading-[1.4] tracking-[-0.01em] text-ink">“{r.quote}”</blockquote>
              <p className="mono m-0 text-meta">
                {r.name} · {r.unit}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
