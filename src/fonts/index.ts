import localFont from 'next/font/local'

/** Plus Jakarta Sans variable self-host (subset latin), heading. */
export const plusJakarta = localFont({
  src: [{ path: './PlusJakartaSans-Variable.woff2', weight: '200 800', style: 'normal' }],
  variable: '--font-pjs',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

/** Inter variable self-host (subset latin), body. */
export const inter = localFont({
  src: [{ path: './InterVariable.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})
