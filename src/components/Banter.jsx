import { useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { useMotionTokens } from './motion.js'

/*
  A friendly one-liner under the result (test run). A new line is picked at
  random when the situation changes; tapping it shows another one.
*/
export default function Banter({ pick }) {
  const t = useMotionTokens()
  const { key, lines } = pick
  const [taps, setTaps] = useState({ key, n: 0 })
  const n = taps.key === key ? taps.n : 0
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const start = useMemo(() => Math.floor(Math.random() * lines.length), [key])
  const i = (start + n) % lines.length
  const text = lines[i]

  return (
    <button type="button" onClick={() => setTaps({ key, n: n + 1 })}
      title="Tap for another line" aria-live="polite"
      className="mb-6 flex w-full items-start gap-3 rounded-2xl border border-accent/25 bg-accent/10 px-4 py-3 text-left transition-colors duration-200 hover:bg-accent/15">
      <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" />
        <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.6" />
      </svg>
      <span className="relative min-h-[1.25rem] flex-1 overflow-hidden text-sm leading-snug text-head">
        <AnimatePresence mode="wait" initial={false}>
          <m.span key={`${key}-${i}`} className="block"
            initial={t.reduce ? false : { opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: t.reduce ? t.spring : { duration: 0.32, ease: [0.22, 1, 0.36, 1] } }}
            exit={t.reduce ? { opacity: 1 } : { opacity: 0, y: -8, transition: { duration: 0.16 } }}>
            {text}
          </m.span>
        </AnimatePresence>
      </span>
    </button>
  )
}
