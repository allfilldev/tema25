import clsx from 'clsx'
import { CtaButton } from '@/components/CtaButton'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { unitPage } from '@/content/pages'
import type { NightKind, Unit } from '@/content/types'
import { rupiahCard, unitChips } from '@/lib/format'

const KINDS: NightKind[] = ['weekday', 'weekend', 'peak']

/** Satu unit di halaman Unit: dua foto, tipe, nama, deskripsi, chip, fasilitas, strip harga, tombol (PRD 3.3 no. 2). */
export function UnitDetail({ unit, reverse }: { unit: Unit; reverse: boolean }) {
  return (
    <section id={unit.slug} className="pt-7 pb-9 lg:py-14">
      <div className={clsx('wrap flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-16', reverse && 'lg:flex-row-reverse')}>
        <div className="grid min-w-0 grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start gap-2.5 lg:flex-[1.1_1_0] lg:gap-4">
          <Photo photo={unit.photos.main} sizes="(min-width: 1024px) 400px, 60vw" className="aspect-[3/4] rounded-[18px] lg:rounded-[24px]" />
          <Photo
            photo={unit.photos.second}
            sizes="(min-width: 1024px) 270px, 40vw"
            className="mt-12 aspect-[3/4] rounded-[18px] lg:mt-24 lg:rounded-[24px]"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_0] lg:gap-[22px]">
          <span className="mt-1 text-[13px] font-semibold text-body lg:mt-0 lg:text-sm">{unit.type}</span>
          <h2 className="h2 -mt-2 text-[32px]! lg:mt-0 lg:text-[52px]!">{unit.name}</h2>
          <p className="lead">{unit.desc}</p>
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0 text-[13px] font-semibold lg:gap-2 lg:text-sm">
            {unitChips(unit).map((c) => (
              <li key={c} className="rounded-full bg-lt px-3 py-2 lg:px-3.5 lg:py-[9px]">
                {c}
              </li>
            ))}
          </ul>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-2 p-0 text-sm lg:gap-x-5 lg:gap-y-2.5 lg:text-[15px]">
            {unit.facilities.map((f) => (
              <li key={f} className="flex items-center gap-2 lg:gap-2.5">
                <Icon name="check" strokeWidth={2.2} className="flex-none text-tint-ink" />
                {f}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-line lg:rounded-[20px]">
            {KINDS.map((k, i) => (
              <div key={k} className={clsx('p-3 lg:px-[18px] lg:py-4', i && 'border-l border-line')}>
                <div className="text-[11px] font-semibold text-meta lg:text-xs">{unitPage.priceLabels[k]}</div>
                <div className="mt-0.5 font-display text-base font-extrabold lg:mt-1 lg:text-xl">{rupiahCard(unit.prices[k])}</div>
              </div>
            ))}
          </div>
          <CtaButton unit={unit.id} className="w-full lg:w-auto lg:self-start">
            {unitPage.cta} {unit.name}
          </CtaButton>
        </div>
      </div>
    </section>
  )
}
