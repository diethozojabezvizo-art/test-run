/*
  Test run only: logo ideas for "Magnitude", to pick from. Each is plain
  SVG markup. Gradient and filter ids start with "lg-" and are unique on the
  page, because inline SVG ids share one namespace.
*/
const H = 'var(--c-head)'
const grad = (id, stops, a = 'x1="0" y1="0" x2="1" y2="1"') =>
  `<linearGradient id="${id}" ${a}>${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const peaks = 'M5.5 24.5 12 11.5l4 6.5 4.5-10.5 6 17z'
const mOutline = 'M7 24V9h4l5 6.5L21 9h4v15h-3.5v-9L16 21.5 10.5 15v9z'

// Five bars of different heights, standing on one line (the current logo, reworked).
const bars = (hs, fill, ops = []) => hs.map((h, i) =>
  `<rect x="${5.7 + i * 4.5}" y="${25 - h}" width="2.6" height="${h}" rx="1.3" fill="${fill}" opacity="${ops[i] ?? 1}"/>`).join('')

export const LOGO_OPTIONS = [
  {
    name: 'Current logo, reworked',
    svg: `<rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#1f6feb"/>
      ${bars([12, 6.5, 11, 18, 14.5], '#fff')}`,
  },
  {
    name: 'Current logo, reworked with gradient',
    svg: `<defs>${grad('lg-0', ['#2563eb', '#7c3aed'])}</defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-0)"/>
      ${bars([10, 6, 12, 18, 15], '#fff', [0.75, 0.75, 0.85, 1, 0.9])}`,
  },
  {
    name: 'Twin peaks',
    svg: `<defs>${grad('lg-1', ['#2563eb', '#7c3aed'])}</defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-1)"/>
      <circle cx="9" cy="8.5" r="1.7" fill="#fff" opacity="0.75"/>
      <path d="${peaks}" fill="#fff" stroke="#fff" stroke-width="0.8" stroke-linejoin="round"/>`,
  },
  {
    name: 'Bloom',
    svg: `<rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#0b1220"/>
      <g style="isolation:isolate">
        <circle cx="20" cy="13" r="8.5" fill="#8b5cf6" style="mix-blend-mode:screen"/>
        <circle cx="15.5" cy="17" r="6.5" fill="#3b82f6" style="mix-blend-mode:screen"/>
        <circle cx="11" cy="21" r="4.2" fill="#2dd4bf" style="mix-blend-mode:screen"/>
      </g>`,
  },
  {
    name: 'M that takes off',
    svg: `<defs>${grad('lg-3', ['#14b8a6', '#2563eb', '#7c3aed'], 'gradientUnits="userSpaceOnUse" x1="5" y1="27" x2="27" y2="5"')}</defs>
      <path d="M6 26V8.5l9 10.5L26.5 5.8M20 5.5h6.6v6.6" fill="none" stroke="url(#lg-3)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Seal',
    svg: `<defs>${grad('lg-4', ['#1f6feb', '#14b8a6'], 'gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="32" y2="32"')}</defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-4)"/>
      <circle cx="16" cy="16" r="12.6" fill="none" stroke="#fff" stroke-width="0.8" opacity="0.45"/>
      <circle cx="16" cy="16" r="10.4" fill="#fff"/>
      <path d="M10.6 21V11.5l5.4 6.4 5.4-6.4V21" fill="none" stroke="url(#lg-4)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Glow ring',
    svg: `<defs>${grad('lg-5', ['#22d3ee', '#3b82f6', '#a855f7'])}
        <filter id="lg-5f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#0b1220"/>
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="url(#lg-5)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="46 60" transform="rotate(-90 16 16)" filter="url(#lg-5f)" opacity="0.9"/>
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="url(#lg-5)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="46 60" transform="rotate(-90 16 16)"/>
      <path d="M12.2 19.8v-7.4l3.8 4.4 3.8-4.4v7.4" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Solid M with depth',
    svg: `<defs>${grad('lg-6', ['#0f172a', '#1e3a8a'])}${grad('lg-6b', ['#ffffff', '#bfdbfe'], 'x1="0" y1="0" x2="0" y2="1"')}</defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-6)"/>
      <path d="${mOutline}" fill="#3b82f6" stroke="#3b82f6" stroke-width="0.6" stroke-linejoin="round" transform="translate(1.6 1.6)"/>
      <path d="${mOutline}" fill="url(#lg-6b)" stroke="#fff" stroke-width="0.6" stroke-linejoin="round"/>`,
  },
  {
    name: 'Bright star',
    svg: `<defs><radialGradient id="lg-7" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#1e40af"/><stop offset="1" stop-color="#0b1220"/></radialGradient>
        <filter id="lg-7f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-7)"/>
      <path d="M16 5c.8 7.5 3.5 10.2 11 11-7.5.8-10.2 3.5-11 11-.8-7.5-3.5-10.2-11-11 7.5-.8 10.2-3.5 11-11z" fill="#93c5fd" filter="url(#lg-7f)"/>
      <path d="M16 5c.8 7.5 3.5 10.2 11 11-7.5.8-10.2 3.5-11 11-.8-7.5-3.5-10.2-11-11 7.5-.8 10.2-3.5 11-11z" fill="#fff"/>
      <circle cx="24.5" cy="7.5" r="1" fill="#fff" opacity="0.8"/>
      <circle cx="8" cy="24.5" r="0.7" fill="#fff" opacity="0.6"/>`,
  },
  {
    name: 'Overlapping peaks',
    svg: `<g stroke-linejoin="round" stroke-width="2">
        <path d="M4.5 25.5 11.5 7l7 18.5z" fill="#2563eb" stroke="#2563eb" opacity="0.92"/>
        <path d="M13.5 25.5 20.5 7l7 18.5z" fill="#8b5cf6" stroke="#8b5cf6" opacity="0.82"/>
      </g>`,
  },
  {
    name: 'Mark with name',
    vb: '0 0 104 32',
    svg: `<defs>${grad('lg-10', ['#2563eb', '#7c3aed'])}</defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#lg-10)"/>
      <path d="${peaks}" fill="#fff" stroke="#fff" stroke-width="0.8" stroke-linejoin="round"/>
      <text x="37" y="21" font-size="14.5" font-weight="650" letter-spacing="-0.3" fill="${H}" style="font-family:inherit">magnitude</text>`,
  },
]
