/*
  Test run only: ten logo ideas built around the word "Magnitude" (size,
  scale, strength), to pick from. Each is plain SVG markup in a 32 x 32 box.
  Colours come from the site theme so they work in dark mode too:
  A = accent blue, W = white on accent, H = heading colour.
*/
const A = 'var(--c-accent)'
const W = 'var(--c-on-accent)'
const H = 'var(--c-head)'
const tile = `<rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="${A}"/>`
const disc = `<circle cx="16" cy="16" r="15.5" fill="${A}"/>`
const line = `fill="none" stroke="${W}" stroke-linecap="round" stroke-linejoin="round"`

// Wave whose height grows from left to right.
const wave = (() => {
  const amps = [1.2, 2.4, 3.8, 5.2, 6.6, 8.2, 9.8, 11.2]
  let d = 'M5 16'
  amps.forEach((a, i) => {
    const x0 = 5 + i * 2.75
    d += ` Q${(x0 + 1.375).toFixed(2)} ${i % 2 ? 16 + a : 16 - a} ${(x0 + 2.75).toFixed(2)} 16`
  })
  return d
})()

// Rays of two lengths around a centre, like a burst.
const rays = Array.from({ length: 12 }, (_, i) => {
  const t = (i * Math.PI) / 6 - Math.PI / 2
  const r1 = 5
  const r2 = i % 2 ? 9.5 : 12.5
  const p = (r) => `${(16 + r * Math.cos(t)).toFixed(2)} ${(16 + r * Math.sin(t)).toFixed(2)}`
  return `M${p(r1)} L${p(r2)}`
}).join(' ')

export const LOGO_OPTIONS = [
  {
    name: 'Ripple',
    svg: `${disc}<circle cx="16" cy="16" r="2.8" fill="${W}"/>
      <circle cx="16" cy="16" r="7" ${line} stroke-width="2" opacity="0.8"/>
      <circle cx="16" cy="16" r="11.4" ${line} stroke-width="1.7" opacity="0.45"/>`,
  },
  {
    name: 'Growing wave',
    svg: `${tile}<path d="${wave}" ${line} stroke-width="2.2"/>`,
  },
  {
    name: 'Orders of magnitude',
    svg: `${tile}<rect x="8" y="8" width="16" height="16" rx="2.6" ${line} stroke-width="1.7" opacity="0.5"/>
      <rect x="8" y="14.5" width="9.5" height="9.5" rx="1.8" ${line} stroke-width="1.7" opacity="0.8"/>
      <rect x="8" y="19.5" width="4.5" height="4.5" rx="1" fill="${W}"/>`,
  },
  {
    name: 'Vector arrow',
    svg: `${tile}<circle cx="8.5" cy="23.5" r="2.4" fill="${W}"/>
      <path d="M10.5 21.5 23.5 8.5M16.2 8.5h7.3v7.3" ${line} stroke-width="2.6"/>`,
  },
  {
    name: 'Burst',
    svg: `${tile}<path d="${rays}" ${line} stroke-width="2"/>
      <circle cx="16" cy="16" r="2.6" fill="${W}"/>`,
  },
  {
    name: 'Seismograph',
    svg: `${tile}<path d="M5 17h4.5l1.2-2.5 1.3 4 1.3-6 2.2 13 2.4-20 1.8 16 1.3-7 1.2 3.5H27" ${line} stroke-width="2"/>`,
  },
  {
    name: 'Rising M',
    svg: `${tile}<path d="M7.5 24v-9l5.5 5 11.5-12v16" ${line} stroke-width="3"/>`,
  },
  {
    name: 'Magnitude sign |M|',
    svg: `<rect x="1.25" y="1.25" width="29.5" height="29.5" rx="8.5" fill="none" stroke="${H}" stroke-width="1.8"/>
      <path d="M7.5 9v14M24.5 9v14" stroke="${H}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M11.5 22V10.5l4.5 6 4.5-6V22" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    name: 'Growing dots',
    svg: `${tile}<circle cx="7.5" cy="21.2" r="1.8" fill="${W}" opacity="0.55"/>
      <circle cx="13.5" cy="19.5" r="3.5" fill="${W}" opacity="0.8"/>
      <circle cx="23" cy="17.2" r="5.8" fill="${W}"/>`,
  },
  {
    name: 'Magnifier',
    svg: `${tile}<circle cx="14" cy="14" r="6.5" ${line} stroke-width="2.6"/>
      <path d="M19 19l5.5 5.5" ${line} stroke-width="3.2"/>
      <path d="M14 11v6M11 14h6" ${line} stroke-width="2"/>`,
  },
]
