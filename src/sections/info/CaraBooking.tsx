import { SectionHeading } from '@/components/SectionHeading'
import { info } from '@/content/info'

const badge: React.CSSProperties = {
  background: 'var(--bb)',
  color: 'var(--bf)',
  border: 'var(--bd)',
  boxShadow: 'var(--bs)',
  backdropFilter: 'var(--bblur)',
  WebkitBackdropFilter: 'var(--bblur)',
  textShadow: 'var(--bts)',
}

/** Empat langkah booking bernomor (PRD 3.4 no. 4). */
export function CaraBooking() {
  const s = info.steps
  return (
    <section id="cara-booking" className="py-10 lg:py-[104px]">
      <div className="wrap flex flex-col gap-[18px] lg:gap-8">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} />
        <ol className="m-0 flex list-none flex-col gap-2 p-0 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(230px,1fr))] lg:gap-4">
          {s.items.map((it, i) => (
            <li
              key={it.title}
              className="grid grid-cols-[32px_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5 rounded-2xl bg-lt p-3.5 lg:flex lg:flex-col lg:items-start lg:gap-2.5 lg:rounded-[20px] lg:p-[22px]"
            >
              <span
                aria-hidden="true"
                style={badge}
                className="row-span-2 grid size-8 place-items-center rounded-full font-display text-sm font-extrabold lg:size-10 lg:text-base"
              >
                {i + 1}
              </span>
              <strong className="text-[15px] lg:text-[17px]">{it.title}</strong>
              <span className="text-[13px] text-body lg:text-[15px] lg:leading-normal">
                {it.short ? (
                  <>
                    <span className="lg:hidden">{it.short}</span>
                    <span className="hidden lg:inline">{it.text}</span>
                  </>
                ) : (
                  it.text
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
