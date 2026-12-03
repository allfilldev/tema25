import { info } from '@/content/info'
import { site } from '@/content/site'

/** Peta ilustrasi area (SVG dari canvas). Penanda memakai --ac, tanpa alamat jalan. */
export function AreaMap() {
  const m = info.location.map
  const p = m.places
  return (
    <svg viewBox="0 0 560 480" width="100%" className="block" role="img" aria-label={m.label}>
      <rect width="560" height="480" fill="#EEF1F3" />
      <path d="M0 130 C110 95 190 165 300 135 S470 60 560 95 V0 H0Z" fill="#D5E0D8" />
      <path d="M340 320 C390 275 470 300 560 268 V480 H330Z" fill="#D5E0D8" />
      <ellipse cx="120" cy="250" rx="100" ry="58" fill="#DFE7E1" />
      <path d="M286 480 C292 400 252 340 272 270 S330 160 300 40" stroke="#FFFFFF" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M272 272 C340 262 400 230 470 238" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M266 350 C200 340 120 330 30 360" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g fontFamily="var(--font-inter), Inter, sans-serif" fontSize="13" fill="#334155" fontWeight="600">
        <circle cx="300" cy="52" r="7" fill="#0F172A" />
        <text x="314" y="57">{p.tangkuban}</text>
        <circle cx="405" cy="196" r="7" fill="#0F172A" />
        <text x="330" y="182">{p.orchid}</text>
        <circle cx="120" cy="250" r="7" fill="#0F172A" />
        <text x="70" y="232">{p.farmhouse}</text>
        <circle cx="80" cy="352" r="7" fill="#0F172A" />
        <text x="40" y="384">{p.floating}</text>
        <text x="200" y="410">{p.lembang}</text>
        <text x="298" y="462">{p.toll}</text>
      </g>
      <circle cx="470" cy="238" r="22" style={{ fill: 'var(--ac)' }} opacity="0.25" />
      <circle cx="470" cy="238" r="11" style={{ fill: 'var(--ac)' }} stroke="#FFFFFF" strokeWidth="3" />
      <rect x="404" y="262" width="132" height="34" rx="17" fill="#0F172A" />
      <text x="470" y="284" textAnchor="middle" fontFamily="var(--font-pjs), sans-serif" fontSize="15" fontWeight="800" fill="#FFFFFF">
        {site.name}
      </text>
    </svg>
  )
}
