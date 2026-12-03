import Link from 'next/link'
import { CtaButton } from '@/components/CtaButton'
import { ui } from '@/content/ui'

export default function NotFound() {
  return (
    <section className="pt-[140px] pb-20 lg:pt-[200px] lg:pb-32">
      <div className="wrap flex flex-col items-start gap-5">
        <p className="eb">404</p>
        <h1 className="m-0 font-display text-[40px] leading-[1.04] font-extrabold tracking-[-0.04em] lg:text-[72px] lg:leading-none">
          {ui.notFound.title}
        </h1>
        <p className="lead max-w-[560px]">{ui.notFound.lead}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-outline">
            {ui.notFound.home}
          </Link>
          <CtaButton />
        </div>
      </div>
    </section>
  )
}
