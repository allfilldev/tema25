import { Eyebrow } from '@/components/Eyebrow'
import { faq } from '@/content/faq'

/** FAQ accordion `<details>`, item pertama terbuka, teks lengkap di semua ukuran (PRD 4.10). */
export function Faq() {
  return (
    <section id="faq" className="py-10 lg:py-[104px]">
      <div className="wrap flex flex-col gap-3.5 lg:flex-row lg:flex-wrap lg:gap-x-16 lg:gap-y-8">
        <div className="flex flex-col gap-3.5 lg:flex-[1_1_320px]">
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 className="h2 lg:text-[38px]!">{faq.title}</h2>
          <p className="lead hidden lg:block lg:text-[15px]!">{faq.lead}</p>
        </div>
        <div className="flex min-w-0 flex-col lg:flex-[2_1_560px]">
          {faq.items.map((it, i) => (
            <details key={it.q} open={i === 0} className="faq border-t border-line py-3.5 last:border-b lg:py-5">
              <summary className="flex min-h-11 items-center justify-between gap-2.5 text-[15px] font-bold lg:gap-4 lg:text-[17px]">
                {it.q}
                <span aria-hidden="true" className="faq-icon flex-none text-[22px] leading-none text-hi" />
              </summary>
              <p className="mt-2 mb-0 text-sm leading-[1.55] text-body lg:mt-2.5 lg:text-[15px] lg:leading-[1.6]">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
