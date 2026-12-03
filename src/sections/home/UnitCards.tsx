import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { RoundLinkButton } from '@/components/RoundLinkButton'
import { SectionHeading } from '@/components/SectionHeading'
import { home } from '@/content/home'
import { units } from '@/content/units'
import { rupiahCard, unitMeta } from '@/lib/format'

/** Kartu tiga unit: slider di HP, grid 2 kolom di tablet, grid 3 di desktop (PRD 3.2 no. 3). */
export function UnitCards() {
  const t = home.units
  return (
    <section id="unit" className="pt-2 pb-11 lg:pt-0 lg:pb-[120px]">
      <div className="wrap">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} action={<RoundLinkButton href="/unit" label={t.more} className="hidden lg:inline-flex" />} />
      </div>
      <div
        tabIndex={0}
        aria-label={t.title}
        className="slider mx-auto max-w-[1280px] px-5 pt-5 pb-1 sm:grid sm:grid-cols-2 sm:gap-5 sm:px-8 lg:grid-cols-3 lg:pt-10"
      >
        {units.map((u, i) => (
          <Link
            key={u.id}
            href={`/unit#${u.slug}`}
            data-reveal={i % 2 ? '2' : ''}
            className="flex w-[272px] flex-none flex-col gap-3 text-inherit no-underline sm:w-auto lg:gap-4"
          >
            <Photo photo={u.photos.main} sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 272px" className="aspect-[4/5] rounded-[20px] lg:rounded-[24px]" />
            <div className="flex items-end justify-between gap-2 lg:gap-3">
              <div>
                <span className="text-xs font-semibold text-body lg:text-[13px]">{unitMeta(u)}</span>
                <h3 className="mt-0.5 mb-0 font-display text-[22px] font-extrabold tracking-[-0.02em] lg:mt-1 lg:text-[26px]">{u.name}</h3>
              </div>
              <span className="text-[13px] whitespace-nowrap text-body lg:text-sm">
                {t.from} <strong className="text-[15px] text-ink lg:text-[17px]">{rupiahCard(u.prices.weekday)}</strong>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="wrap lg:hidden">
        <Link
          href="/unit"
          className="mt-[18px] flex min-h-[52px] items-center justify-between rounded-full bg-ink px-5 text-[15px] font-semibold text-white no-underline"
        >
          {t.more}
          <Icon name="arrow" />
        </Link>
      </div>
    </section>
  )
}
