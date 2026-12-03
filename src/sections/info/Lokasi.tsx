import { Eyebrow } from '@/components/Eyebrow'
import { info } from '@/content/info'
import { LocationMap } from './LocationMap'

/** Lokasi dan akses: Google Maps, daftar jarak dan kendaraan, wisata terdekat (PRD 3.4 no. 3). */
export function Lokasi() {
  const l = info.location
  const hpNearby = l.nearby.items
    .filter((i) => i.hp)
    .map((i) => `${i.nameShort ?? i.name} ${i.time}`)
    .join(', ')
  return (
    <section id="lokasi" className="bg-lt py-10 lg:py-[104px]">
      <div className="wrap flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-start lg:gap-x-14 lg:gap-y-10">
        <div className="flex flex-col gap-3 lg:hidden">
          <Eyebrow>{l.eyebrow}</Eyebrow>
          <h2 className="h2">{l.title.short}</h2>
        </div>
        <div className="min-w-0 overflow-hidden rounded-[18px] border border-line bg-white lg:flex-[1_1_520px] lg:rounded-[24px]">
          <LocationMap />
        </div>
        <div className="flex min-w-0 flex-col gap-6 lg:flex-[1_1_480px]">
          <div className="hidden flex-col gap-3.5 lg:flex">
            <Eyebrow>{l.eyebrow}</Eyebrow>
            <h2 className="h2 lg:text-[38px]!">{l.title.text}</h2>
          </div>

          {/* HP: 4 baris ringkas. */}
          <dl className="m-0 grid grid-cols-[96px_minmax(0,1fr)] gap-x-3.5 gap-y-2.5 text-sm leading-normal lg:hidden">
            {l.rows
              .filter((r) => r.short)
              .map((r) => (
                <div key={r.label} className="contents">
                  <dt className="font-bold">{r.labelShort ?? r.label}</dt>
                  <dd className="m-0 text-body">{r.short}</dd>
                </div>
              ))}
            <dt className="font-bold">{l.nearby.labelShort}</dt>
            <dd className="m-0 text-body">{hpNearby}.</dd>
          </dl>

          {/* Desktop */}
          <dl className="m-0 hidden grid-cols-[132px_minmax(0,1fr)] gap-x-5 gap-y-3.5 text-[15px] leading-[1.55] lg:grid">
            {l.rows.map((r) => (
              <div key={r.label} className="contents">
                <dt className="font-bold">{r.label}</dt>
                <dd className="m-0 text-body">{r.text}</dd>
              </div>
            ))}
          </dl>
          <div className="hidden border-t border-line pt-5 lg:block">
            <h3 className="mt-0 mb-3 text-base font-bold">
              {l.nearby.title} <span className="text-sm font-normal text-meta">{l.nearby.note}</span>
            </h3>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-6 gap-y-2 p-0 text-[15px]">
              {l.nearby.items.map((i) => (
                <li key={i.name} className="flex justify-between border-b border-dashed border-rule py-2">
                  <span>{i.name}</span>
                  <strong>{i.time}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
