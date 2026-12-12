import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { loanSummary, stepUpEmi, formatINR } from '../lib/finance.js'
import { Field, Headline, Reveal, RollingINR, Row, ToolLayout } from '../components/ui.jsx'
import { LoanRing, YearBars } from '../components/visuals.jsx'
import { useMotionTokens } from '../components/motion.js'
import LoanFields from './LoanFields.jsx'

function StepUp({ loan }) {
  const [growth, setGrowth] = useState(5)
  const s = stepUpEmi(loan.amount, loan.rate, loan.years, growth)
  const extra = s.totalInterest - s.flatInterest
  return (
    <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
      <div className="card self-start px-5 py-4 sm:px-8 sm:py-6">
        <h3 className="pt-2 text-lg font-semibold tracking-tight">Step-up EMI</h3>
        <p className="mt-1 text-sm">Start with a smaller EMI that rises every year as your salary grows. The loan still ends on time.</p>
        <Field label="EMI rises each year by" value={growth} onChange={setGrowth} min={0} max={15} step={1} kind="percent" hint="5–10% is common" />
      </div>
      <div className="card self-start p-5 sm:p-8">
        <p className="text-sm">First-year EMI</p>
        <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"><RollingINR value={s.firstEmi} /></p>
        <p className="mt-2 text-sm">instead of {formatINR(s.flatEmi)} with a flat EMI</p>
        <div className="mt-6 border-t border-line pt-6">
          <YearBars values={s.emis} />
          <p className="mt-2 text-xs">EMI in each year of the loan.</p>
        </div>
        <dl className="mt-4">
          <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"><dt>Last-year EMI</dt><dd className="num font-semibold">{formatINR(s.lastEmi)}</dd></div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"><dt>Total interest (step-up)</dt><dd className="num font-medium">{formatINR(s.totalInterest)}</dd></div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"><dt>Total interest (flat EMI)</dt><dd className="num font-medium">{formatINR(s.flatInterest)}</dd></div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"><dt>Extra interest for the lighter start</dt><dd className="num font-semibold">{formatINR(extra)}</dd></div>
        </dl>
        <p className="mt-2 text-xs">Paying less early on means more interest overall. Not every bank offers step-up EMIs; ask yours.</p>
      </div>
    </div>
  )
}

export default function EmiTool({ loan, setLoan }) {
  const [open, setOpen] = useState(false)
  const t = useMotionTokens()
  const s = loanSummary(loan.amount, loan.rate, loan.years)
  return (
    <>
      <ToolLayout
        title="Monthly EMI"
        intro="Work out the monthly instalment for a home, car, personal or education loan."
        inputs={<LoanFields loan={loan} setLoan={setLoan} />}
        results={
          <>
            <Headline label="Monthly EMI"><RollingINR value={s.emi} /></Headline>
            <Reveal className="flex items-center gap-6 border-t border-line py-6 sm:gap-8">
              <LoanRing principal={s.principal} interest={s.totalInterest} />
              <dl className="min-w-0 flex-1 space-y-4">
                <div>
                  <dt className="flex items-center gap-2 text-sm"><i className="size-2.5 rounded-full bg-accent" />Principal amount</dt>
                  <dd className="num mt-1 font-medium">{formatINR(s.principal)}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm"><i className="size-2.5 rounded-full bg-body" />Total interest</dt>
                  <dd className="num mt-1 font-medium">{formatINR(s.totalInterest)}</dd>
                </div>
              </dl>
            </Reveal>
            <dl>
              <Row label="Total amount payable" value={formatINR(s.totalPayable)} strong />
            </dl>
          </>
        }
      />
      <div className="mt-8 flex justify-center">
        <m.button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
          whileTap={{ scale: t.reduce ? 1 : 0.96 }}
          className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[15px] font-medium text-head transition-colors duration-200 hover:border-accent hover:text-accent">
          {open ? 'Hide step-up EMI' : 'Try a step-up EMI'}
          <m.svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
            animate={{ rotate: open ? 180 : 0 }} transition={t.spring} aria-hidden="true"><path d="M5 8l5 5 5-5" /></m.svg>
        </m.button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <m.div key="stepup" initial={{ opacity: 0, y: t.reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0, transition: t.enter }}
            exit={{ opacity: 0, y: t.reduce ? 0 : -6, transition: t.exit }}>
            <StepUp loan={loan} />
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
