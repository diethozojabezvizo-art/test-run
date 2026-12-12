import Logo from './Logo.jsx'

/* Test run only: six logo ideas side by side, numbered, so one can be picked. */
const W = 'var(--c-on-accent)'
const Tile = ({ children }) => (
  <svg viewBox="0 0 32 32" className="size-6 sm:size-8" aria-hidden="true">
    <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="var(--c-accent)" />
    {children}
  </svg>
)

// 2. An "M" built from rising bars, like a growth chart.
const BarsM = () => (
  <Tile>
    <rect x="6" y="9" width="3.4" height="15" rx="1.2" fill={W} />
    <rect x="11.2" y="13" width="3.4" height="7" rx="1.2" fill={W} opacity="0.75" />
    <rect x="17.4" y="13" width="3.4" height="7" rx="1.2" fill={W} opacity="0.75" />
    <rect x="22.6" y="6" width="3.4" height="18" rx="1.2" fill={W} />
  </Tile>
)

// 3. A ring split in two, echoing the principal-vs-interest donut.
const SplitRing = () => (
  <Tile>
    <circle cx="16" cy="16" r="8" fill="none" stroke={W} strokeOpacity="0.35" strokeWidth="3.2" />
    <circle cx="16" cy="16" r="8" fill="none" stroke={W} strokeWidth="3.2" strokeLinecap="round"
      strokeDasharray="22 50.3" transform="rotate(-90 16 16)" />
  </Tile>
)

// 4. One line drawing an "M" that climbs and ends in an arrow.
const ClimbM = () => (
  <Tile>
    <path d="M6.5 23 L10.5 11 L16 19 L21 10 L25.5 7" fill="none" stroke={W} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21.5 6.2 L25.8 6.8 L25 11" fill="none" stroke={W} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)

// 5. A calculator: screen on top, keys below.
const Calculator = () => (
  <Tile>
    <rect x="9" y="6" width="14" height="20" rx="3" fill="none" stroke={W} strokeWidth="2" />
    <rect x="11.5" y="8.8" width="9" height="3.6" rx="1" fill={W} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
      <circle key={`${r}${c}`} cx={12.6 + c * 3.4} cy={16 + r * 3.4} r="1.15" fill={W} opacity={r === 2 && c === 2 ? 1 : 0.8} />
    )))}
  </Tile>
)

// 6. The maths magnitude sign around an M: |M|.
const AbsM = () => (
  <Tile>
    <rect x="6" y="7" width="2.2" height="18" rx="1.1" fill={W} />
    <rect x="23.8" y="7" width="2.2" height="18" rx="1.1" fill={W} />
    <path d="M11 22 V10.5 L16 17 L21 10.5 V22" fill="none" stroke={W} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </Tile>
)

const OPTIONS = [<Logo key="1" className="size-6 sm:size-8" />, <BarsM key="2" />, <SplitRing key="3" />, <ClimbM key="4" />, <Calculator key="5" />, <AbsM key="6" />]

export default function LogoOptions() {
  return (
    <div className="flex items-start gap-1.5 sm:gap-3" aria-label="Logo options 1 to 6">
      {OPTIONS.map((logo, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          {logo}
          <span className="num text-[10px] leading-none">{i + 1}</span>
        </div>
      ))}
    </div>
  )
}
