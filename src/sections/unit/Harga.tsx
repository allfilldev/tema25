import { Eyebrow } from '@/components/Eyebrow'
import { booking } from '@/content/booking'
import { unitPage } from '@/content/pages'
import { units } from '@/content/units'
import { capacityLabel, rupiah, rupiahCard } from '@/lib/format'

/** Tabel harga dan catatan cara harga dihitung (PRD 3.3 no. 3). */
export function Harga() {
  const p = unitPage.pricing
  const notes = p.notes.filter((n) => !n.longStay || booking.longStay)
  const th = 'px-4 py-[18px] font-semibold'
  return (
    <section id="harga" className="mt-2 bg-lt py-10 lg:mt-14 lg:py-[104px]">
      <div className="wrap flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:gap-x-14 lg:gap-y-10">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-[2_1_640px] lg:gap-7">
          <div className="flex flex-col gap-3 lg:gap-3.5">
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h2 className="h2">{p.title}</h2>
          </div>

          {/* Desktop: tabel lengkap. */}
          <div tabIndex={0} aria-label={p.title} className="hidden overflow-x-auto rounded-[22px] border border-line bg-white lg:block">
            <table className="w-full min-w-[560px] border-collapse text-[15px]">
              <thead>
                <tr className="text-left text-[13px] text-body">
                  <th scope="col" className={`${th} pl-[22px]`}>
                    {p.columns.unit}
                  </th>
                  {(['weekday', 'weekend', 'peak'] as const).map((k) => (
                    <th key={k} scope="col" className={`${th} ${k === 'peak' ? 'pr-[22px]' : ''}`}>
                      {p.columns[k].label}
                      <br />
                      <span className="font-normal">{p.columns[k].sub}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {units.map((u) => (
                  <tr key={u.id} className="border-t border-line">
                    <th scope="row" className="py-[18px] pr-4 pl-[22px] text-left font-bold">
                      {u.name}
                      <div className="text-[13px] font-normal text-meta">{capacityLabel(u)}</div>
                    </th>
                    <td className="px-4 py-[18px] font-semibold">{rupiah(u.prices.weekday)}</td>
                    <td className="px-4 py-[18px] font-semibold">{rupiah(u.prices.weekend)}</td>
                    <td className="py-[18px] pr-[22px] pl-4 font-semibold">{rupiah(u.prices.peak)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* HP: tabel ringkas 3 kolom. */}
          <table className="w-full overflow-hidden rounded-[18px] bg-white text-sm lg:hidden">
            <thead>
              <tr className="text-left text-xs font-semibold text-meta">
                <th scope="col" className="w-[38%] px-3.5 py-3 font-semibold">
                  {p.columns.unit}
                </th>
                <th scope="col" className="px-3.5 py-3 font-semibold">
                  {p.columns.weekday.label}
                </th>
                <th scope="col" className="px-3.5 py-3 font-semibold">
                  {p.columns.weekend.label}
                </th>
              </tr>
            </thead>
            <tbody>
              {units.map((u) => (
                <tr key={u.id} className="border-t border-line">
                  <th scope="row" className="px-3.5 py-3 text-left font-bold">
                    {u.name}
                  </th>
                  <td className="px-3.5 py-3">{rupiahCard(u.prices.weekday)}</td>
                  <td className="px-3.5 py-3">{rupiahCard(u.prices.weekend)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <details open className="faq rounded-2xl bg-white px-4 py-3.5 lg:hidden">
            <summary className="flex min-h-11 items-center justify-between text-[15px] font-bold">
              {p.detailsTitle}
              <span aria-hidden="true" className="faq-icon text-xl text-tint-ink" />
            </summary>
            <ul className="mt-2.5 mb-0 pl-[18px] text-sm leading-[1.6] text-body">
              {notes.map((n) => (
                <li key={n.strong}>
                  <strong className="text-ink">{n.strong}</strong>
                  {n.text}
                </li>
              ))}
            </ul>
          </details>
        </div>

        <ul className="m-0 hidden list-none flex-col gap-3.5 self-end p-0 lg:flex lg:flex-[1_1_340px]">
          {notes.map((n) => (
            <li key={n.strong} className="rounded-[18px] bg-white px-5 py-[18px] text-[15px] leading-[1.55]">
              <strong>{n.strong}</strong>
              {n.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
