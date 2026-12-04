'use client'

import Link from 'next/link'
import { useState } from 'react'
import { BookingLink } from '@/components/booking/BookingLink'
import { Photo } from '@/components/Photo'
import { home } from '@/content/home'
import type { UnitId } from '@/content/types'
import { units } from '@/content/units'
import { rupiahCard } from '@/lib/format'

/** Daftar unit bernomor. Hover atau klik baris membuka fotonya lebih lebar (desktop). */
export function UnitRows() {
  const t = home.units
  const [active, setActive] = useState<UnitId>(units[0].id)

  return (
    <section id="unit" aria-labelledby="unit-title" className="py-16 lg:py-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-ink pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-8">
          <h2 id="unit-title" className="h2">
            {t.title}
          </h2>
          <p className="lead max-w-[380px]">{t.lead}</p>
        </div>

        <ol className="m-0 list-none p-0">
          {units.map((u, i) => {
            const on = active === u.id
            return (
              <li
                key={u.id}
                data-active={on}
                onMouseEnter={() => setActive(u.id)}
                className="urow grid grid-cols-1 gap-5 border-b border-line py-7 lg:grid-cols-[150px_minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:py-9"
              >
                <span aria-hidden="true" className="urow-num hidden text-[120px] leading-[0.8] font-light tracking-[-0.06em] lg:block">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex min-w-0 flex-col gap-4">
                  <span className="mono text-meta lg:hidden">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => setActive(u.id)}
                      aria-expanded={on}
                      className="cursor-pointer border-0 bg-transparent p-0 text-left text-[34px] leading-none font-medium tracking-[-0.04em] text-ink lg:text-[48px]"
                    >
                      {u.name}
                    </button>
                  </h3>
                  <p className="m-0 max-w-[460px] text-[15px] leading-[1.6] text-body lg:text-[16px]">{u.desc}</p>
                  <p className="mono m-0 flex flex-wrap gap-x-5 gap-y-1 text-meta">
                    <span>{u.typeShort ?? u.type}</span>
                    <span>{u.capacity.normal} tamu</span>
                    <span>{u.chips[0]}</span>
                    <span className="text-ink">
                      {t.from} {rupiahCard(u.prices.weekday)}
                    </span>
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <BookingLink unit={u.id} className="btn btn-ink min-h-11 px-5 text-sm">
                      {t.book}
                    </BookingLink>
                    <Link href={`/unit#${u.slug}`} className="btn-outline min-h-11 px-5 text-sm">
                      {t.detail}
                    </Link>
                  </div>
                </div>
                <Photo
                  photo={u.photos.main}
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="urow-img zoom-hover max-lg:order-first max-lg:aspect-[4/3] max-lg:w-full"
                />
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
