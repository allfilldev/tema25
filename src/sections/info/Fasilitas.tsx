import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { SectionHeading } from '@/components/SectionHeading'
import { info } from '@/content/info'

/** Fasilitas: tile foto + daftar ikon di desktop, foto kolam + daftar ringkas di HP (PRD 3.4 no. 2). */
export function Fasilitas() {
  const f = info.facilities
  return (
    <section id="fasilitas" className="pt-3 pb-10 lg:pt-14 lg:pb-[104px]">
      <div className="wrap flex flex-col gap-4 lg:gap-10">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} className="lg:max-w-[720px]" />

        {/* HP */}
        <Photo photo={f.hero.photo} sizes="100vw" className="aspect-[16/10] rounded-[18px] lg:hidden" />
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 text-sm font-medium lg:hidden">
          {f.listShort.map((t) => (
            <li key={t} className="rounded-xl border border-line p-3">
              {t}
            </li>
          ))}
        </ul>

        {/* Desktop */}
        <div className="hidden flex-wrap gap-5 lg:flex">
          <div className="relative min-h-[460px] flex-[2_1_560px] overflow-hidden rounded-[24px]">
            <Photo photo={f.hero.photo} sizes="760px" className="absolute! inset-0" />
            <span className="absolute top-5 left-5 rounded-full bg-white px-4 py-2.5 text-[15px] font-bold text-ink">{f.hero.label}</span>
          </div>
          <div className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-5">
            {f.tiles.map((t) => (
              <div key={t.label} className="relative min-h-[220px] overflow-hidden rounded-[20px]">
                <Photo photo={t.photo} sizes="300px" className="absolute! inset-0" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-3 py-[7px] text-[13px] font-bold text-ink">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ul className="m-0 hidden list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3 p-0 text-[15px] font-medium lg:grid">
          {f.list.map((it) => (
            <li key={it.text} className="flex items-center gap-2.5 rounded-[14px] border border-line px-4 py-3.5">
              <Icon name={it.icon} size={20} />
              {it.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
