/*
  Test run only: eight logo ideas to pick from. Each is plain SVG markup in a
  32 x 32 box. Colours come from the site theme so they work in dark mode too:
  A = accent blue, W = white on accent, H = heading colour.
*/
const A = 'var(--c-accent)'
const W = 'var(--c-on-accent)'
const H = 'var(--c-head)'
const tile = `<rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="${A}"/>`
const disc = `<circle cx="16" cy="16" r="15.5" fill="${A}"/>`

const keys = [0, 1, 2]
  .flatMap((r) => [0, 1, 2].map((c) => {
    const last = r === 2 && c === 2
    return `<rect x="${10.5 + c * 4}" y="${14.4 + r * 3.9}" width="3" height="2.9" rx="0.9" fill="${A}" opacity="${last ? 1 : 0.4}"/>`
  }))
  .join('')

export const LOGO_OPTIONS = [
  {
    name: 'Calculator',
    svg: `${tile}<rect x="8" y="4.8" width="16" height="22.4" rx="3.6" fill="${W}"/>
      <rect x="10.5" y="7.4" width="11" height="5" rx="1.4" fill="${A}"/>
      <rect x="16.2" y="9.4" width="3.6" height="1" rx="0.5" fill="${W}"/>
      ${keys}`,
  },
  {
    name: 'Monthly calendar',
    svg: `${tile}<rect x="7" y="8" width="18" height="17.5" rx="3" fill="${W}"/>
      <path d="M7 13V11a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2z" fill="${A}" opacity="0.35"/>
      <rect x="10.8" y="5.4" width="2.4" height="5" rx="1.2" fill="${W}" stroke="${A}" stroke-width="1"/>
      <rect x="18.8" y="5.4" width="2.4" height="5" rx="1.2" fill="${W}" stroke="${A}" stroke-width="1"/>
      <path d="M12.3 15.4h7.4M12.3 18h7.4M12.3 15.4h2.1a2.6 2.6 0 0 1 0 5.2h-2.1l4.8 3.1" fill="none" stroke="${A}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Home with percent',
    svg: `${tile}<path d="M6.5 15.2 16 7.2l9.5 8V24a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" fill="${W}" stroke="${W}" stroke-width="1" stroke-linejoin="round"/>
      <circle cx="13" cy="16.6" r="1.7" fill="${A}"/>
      <circle cx="19" cy="22.2" r="1.7" fill="${A}"/>
      <path d="M19.6 15.6 12.4 23.2" stroke="${A}" stroke-width="1.7" stroke-linecap="round"/>`,
  },
  {
    name: 'Principal and interest',
    svg: `${tile}<path d="M15 17V9A8 8 0 1 0 23 17z" fill="${W}" opacity="0.6"/>
      <path d="M16.8 15.2V7.2a8 8 0 0 1 8 8z" fill="${W}"/>`,
  },
  {
    name: 'Paid off',
    svg: `${tile}<path d="M6 7.5h4.5v5h4.5v5h4.5v5H26v2.5H6z" fill="${W}" stroke="${W}" stroke-width="0.6" stroke-linejoin="round"/>
      <path d="M18.6 10.4l2.5 2.5 4.6-5" fill="none" stroke="${W}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Coin that calculates',
    svg: `${disc}<circle cx="16" cy="16" r="10.6" fill="none" stroke="${W}" stroke-width="1.3" opacity="0.5"/>
      <circle cx="16" cy="16" r="8.2" fill="${W}"/>
      <rect x="12" y="12.9" width="8" height="2.2" rx="1.1" fill="${A}"/>
      <rect x="12" y="16.9" width="8" height="2.2" rx="1.1" fill="${A}"/>`,
  },
  {
    name: 'Affordability meter',
    svg: `${tile}<path d="M7 21a9 9 0 0 1 18 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
      <path d="M7 21a9 9 0 0 1 13.09-8.02" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
      <path d="M16 21l3.1-5.9" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="16" cy="21" r="2.1" fill="${W}"/>`,
  },
  {
    name: 'M monogram',
    svg: `<rect x="1.25" y="1.25" width="29.5" height="29.5" rx="8.5" fill="none" stroke="${H}" stroke-width="1.8"/>
      <path d="M9.5 23V9.5l6.5 8 6.5-8V23" fill="none" stroke="${A}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
]
