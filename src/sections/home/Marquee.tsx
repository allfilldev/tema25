import { Fragment } from 'react'
import { site } from '@/content/site'

function Items({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex gap-5 pr-5 whitespace-nowrap lg:gap-7 lg:pr-7">
      {site.marquee.map((m) => (
        <Fragment key={m.text}>
          <span className={m.hp === false ? 'hidden lg:inline' : undefined}>{m.text}</span>
          <span aria-hidden="true" className={m.hp === false ? 'hidden lg:inline' : undefined}>
            ✦
          </span>
        </Fragment>
      ))}
    </div>
  )
}

/** Pita marquee aksen di bawah hero. Dua salinan isi, salinan kedua `aria-hidden`; CSS saja. */
export function Marquee() {
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-[4] overflow-hidden border-t border-white/35 py-[13px] font-display text-sm font-bold lg:py-[17px] lg:text-[17px]"
      style={{
        background: 'var(--bb)',
        color: 'var(--bf)',
        backdropFilter: 'var(--bblur)',
        WebkitBackdropFilter: 'var(--bblur)',
        textShadow: 'var(--bts)',
      }}
    >
      <div className="mq">
        <Items />
        <Items hidden />
      </div>
    </div>
  )
}
