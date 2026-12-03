import { home } from '@/content/home'
import { site } from '@/content/site'
import { WordFill } from './WordFill'

/** Tentang Singgah: kalimat pembuka word fill + tiga kartu statistik (PRD 3.2 no. 2). */
export function Tentang() {
  return (
    <section aria-label={home.about.eyebrow} className="pt-[52px] pb-11 lg:pt-[120px] lg:pb-28">
      <div className="wrap flex flex-col">
        <p className="eb lg:hidden">{home.about.eyebrow}</p>
        <WordFill
          text={site.intro}
          className="m-0 mt-[18px] max-w-[1080px] font-display text-[26px] leading-[1.26] font-bold tracking-[-0.025em] text-ink lg:mt-0 lg:text-[46px] lg:leading-[1.2] lg:tracking-[-0.03em]"
        >
          <span aria-hidden="true" className="eb mr-5 hidden align-[0.45em] lg:inline-flex">
            {home.about.eyebrow}
          </span>
        </WordFill>
        <div className="mt-7 grid grid-cols-3 gap-2 lg:mt-[72px] lg:gap-4">
          {site.stats.map((s, i) => (
            <div
              key={s.unit}
              data-reveal={i % 2 ? '2' : ''}
              className="flex flex-col gap-2 rounded-[18px] border border-line bg-white px-3 py-3.5 lg:min-h-[190px] lg:justify-between lg:gap-6 lg:rounded-[24px] lg:p-7"
            >
              <div className="font-display text-[34px] leading-none font-extrabold tracking-[-0.04em] text-ink lg:text-[80px] lg:leading-[0.95] lg:tracking-[-0.045em]">
                {s.value}
                <span className="block text-[19px] tracking-normal text-hi lg:ml-2 lg:inline lg:text-[26px] lg:tracking-[-0.01em]">
                  {s.unit}
                </span>
              </div>
              <p className="m-0 hidden text-[15px] leading-normal text-body lg:block">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
