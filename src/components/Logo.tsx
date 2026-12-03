import { ui } from '@/content/ui'

type LogoProps = { className?: string; decorative?: boolean }

/** Logo All Fill Dev sebagai mask PNG, warna mengikuti currentColor (`.afd-logo-mark`). */
export function Logo({ className = '', decorative = false }: LogoProps) {
  return decorative ? (
    <span aria-hidden="true" className={`afd-logo-mark ${className}`} />
  ) : (
    <span role="img" aria-label={ui.logoAria} className={`afd-logo-mark ${className}`} />
  )
}
