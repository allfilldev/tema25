import { Eyebrow } from '@/components/Eyebrow'
import { info } from '@/content/info'

/** Aturan menginap: 8 aturan, teks lengkap di semua ukuran (PRD 3.4 no. 5, 0.2 no. 9). */
export function Aturan() {
  const r = info.rules
  return (
    <section id="aturan" className="bg-lt py-10 lg:py-[104px]">
      <div className="wrap flex flex-col gap-[18px] lg:gap-9">
        <div className="flex max-w-[720px] flex-col gap-3 lg:gap-3.5">
          <Eyebrow>
            <span className="lg:hidden">{r.eyebrow.short}</span>
            <span className="hidden lg:inline">{r.eyebrow.text}</span>
          </Eyebrow>
          <h2 className="h2">{r.title}</h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 p-0 text-sm leading-normal lg:text-[15px] lg:leading-[1.55]">
          {r.items.map((it) => (
            <li key={it.title} className="border-t border-rule py-3.5 lg:py-[18px]">
              <strong className="mb-0.5 block text-[15px] lg:mb-1">{it.title}</strong>
              <span className="text-body">{it.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
