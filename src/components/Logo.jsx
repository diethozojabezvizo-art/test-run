import { m } from 'framer-motion'
import { useMotionTokens } from './motion.js'

/*
  Magnitude mark: |▁▃▆| — the two bars of the maths "magnitude" sign |x|,
  holding three rising bars, like a loan being paid down from the other side.
  The inner bars grow in on load, one after another.
*/
export default function Logo({ className = 'size-8' }) {
  const t = useMotionTokens()
  const bars = [
    { x: 11, h: 7 },
    { x: 15.25, h: 12 },
    { x: 19.5, h: 17 },
  ]
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="var(--c-accent)" />
      <rect x="6" y="7" width="2.4" height="18" rx="1.2" fill="var(--c-on-accent)" />
      <rect x="23.6" y="7" width="2.4" height="18" rx="1.2" fill="var(--c-on-accent)" />
      {bars.map((b, i) => (
        <m.rect key={i} x={b.x} y={24 - b.h} width="2.6" height={b.h} rx="1.3" fill="var(--c-on-accent)"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
          initial={{ scaleY: t.reduce ? 1 : 0, opacity: t.reduce ? 1 : 0.4 }}
          animate={{ scaleY: 1, opacity: i === 2 ? 1 : 0.75 }}
          transition={t.reduce ? t.spring : { ...t.soft, delay: 0.15 + i * 0.12 }} />
      ))}
    </svg>
  )
}
