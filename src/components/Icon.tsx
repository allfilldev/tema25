import type { SVGProps } from 'react'

export type IconName =
  | 'calendar'
  | 'arrow'
  | 'arrowUpRight'
  | 'check'
  | 'pause'
  | 'play'
  | 'close'
  | 'menu'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chat'
  | 'drop'
  | 'wifi'
  | 'tv'
  | 'car'
  | 'flame'

type Props = { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, 'name'>

/** Ikon garis inline dari canvas, `stroke="currentColor"`, selalu dekoratif. */
export function Icon({ name, size = 18, ...rest }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    focusable: false,
    ...rest,
  } as const
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  const thin = { ...stroke, strokeWidth: 1.8 } as const

  switch (name) {
    case 'calendar':
      return (
        <svg {...common} {...stroke}>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common} {...stroke} strokeWidth={2.2}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'arrowUpRight':
      return (
        <svg {...common} {...stroke}>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      )
    case 'check':
      return (
        <svg {...common} {...stroke}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      )
    case 'pause':
      return (
        <svg {...common} fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1.2" />
          <rect x="14" y="5" width="4" height="14" rx="1.2" />
        </svg>
      )
    case 'play':
      return (
        <svg {...common} fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common} {...stroke} strokeWidth={2.2}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...common} {...stroke}>
          <path d="M3.5 9h17M10.5 15h10" />
        </svg>
      )
    case 'chevronLeft':
      return (
        <svg {...common} {...stroke}>
          <path d="m15 6-6 6 6 6" />
        </svg>
      )
    case 'chevronRight':
      return (
        <svg {...common} {...stroke}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      )
    case 'chat':
      return (
        <svg {...common} {...stroke}>
          <path d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7z" />
        </svg>
      )
    case 'drop':
      return (
        <svg {...common} {...thin}>
          <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
        </svg>
      )
    case 'wifi':
      return (
        <svg {...common} {...thin}>
          <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a4.5 4.5 0 0 1 6.4 0" />
          <circle cx="12" cy="19.3" r=".9" />
        </svg>
      )
    case 'tv':
      return (
        <svg {...common} {...thin}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M8 21h8" />
        </svg>
      )
    case 'car':
      return (
        <svg {...common} {...thin}>
          <path d="M4 16v-4l2-5h12l2 5v4zM6 16v2M18 16v2M4 12h16" />
        </svg>
      )
    case 'flame':
      return (
        <svg {...common} {...thin}>
          <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.6 2 3 .5-3-1-5.5.5-8z" />
        </svg>
      )
  }
}
