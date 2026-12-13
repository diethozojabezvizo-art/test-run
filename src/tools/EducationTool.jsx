import { useId, useState } from 'react'
import Banter from '../components/Banter.jsx'
import { eduBanter, taxBanter } from '../lib/banter.js'
import { educationLoan, rateForYear, tax80E, formatINR, SUBSIDY_CAP } from '../lib/finance.js'
import { Field, GroupLabel, Headline, Reveal, RollingINR, Row, ToolLayout } from '../components/ui.jsx'
import { LoanTimeline, YearBars } from '../components/visuals.jsx'
import { LIMITS } from '../lib/limits.js'

const boxCls = 'flex h-11 items-center rounded-lg border border-line px-3 transition-colors duration-150 focus-within:border-accent hover:border-body'
const inputCls = 'num w-full min-w-0 bg-transparent text-right font-medium text-body outline-none'
const selectCls = 'h-11 rounded-lg border border-line bg-surface px-2 text-[15px] text-body outline-none transition-colors duration-150 hover:border-body focus:border-accent'

/* A small number box (no slider) for rows that can be added and removed. */
function NumberBox({ value, onChange, min, max, kind = 'money', label, className = '' }) {
  const [draft, setDraft] = useState(null)
  const show = (v) => (kind === 'money' ? formatINR(v) : String(Number(v.toFixed(2))))
  const commit = (text) => {
    const n = parseFloat(String(text).replace(/[^\d.]/g, ''))
    if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, kind === 'money' ? Math.round(n) : n)))
    setDraft(null)
  }
  return (
    <div className={`${boxCls} ${className}`}>
      <input aria-label={label} inputMode="decimal" autoComplete="off" className={inputCls}
        value={draft ?? show(value)}
        onFocus={(e) => { setDraft(show(value)); requestAnimationFrame(() => e.target.select()) }}
        onChange={(e) => setDraft(e.target.value.replace(/[^\d.,₹]/g, ''))}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
      {kind === 'percent' && <span className="pl-1" aria-hidden="true">%</span>}
    </div>
  )
}

function RemoveButton({ onClick, label }) {
  return (
    <button type="button" onClick={onClick} aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-body transition-colors duration-150 hover:text-head">
      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
    </button>
  )
}

function AddButton({ onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className="mt-1 flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent">
      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
      {children}
    </button>
  )
}

function Check({ checked, onChange, children }) {
  const id = useId()
  return (
    <div className="flex items-start gap-3 py-3">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-4 shrink-0 accent-[var(--c-accent)]" />
      <label htmlFor={id} className="text-[15px]">{children}</label>
    </div>
  )
}

function Segmented({ value, onChange, options, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-lg border border-line p-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}
          className={`min-h-9 flex-1 rounded-md px-3 text-sm font-medium transition-colors duration-150 ${value === v ? 'bg-accent text-on-accent' : 'hover:text-head'}`}>
          {text}
        </button>
      ))}
    </div>
  )
}

const monthName = (m) => `Month ${m} (year ${Math.ceil(m / 12)})`

export default function EducationTool({ edu, setEdu }) {
  const set = (key) => (v) => setEdu((e) => ({ ...e, [key]: v }))
  const [slab, setSlab] = useState(30)
  const [incomeWhileStudying, setIncomeWhileStudying] = useState(false)
  const r = educationLoan(edu)
  const t = tax80E(r.years, slab, { incomeWhileStudying })
  const lastYear = r.startYear + edu.repayYears - 1
  const courseMonths = edu.courseYears * 12

  // Rate changes: any number of rows, each "from year N, rate X%".
  const changes = edu.rateChanges
  const setChange = (i, patch) => set('rateChanges')(changes.map((c, j) => (j === i ? { ...c, ...patch } : c)))
  const addChange = () => {
    const prev = changes.at(-1)
    const year = Math.min(lastYear, prev ? prev.year + 1 : 2)
    set('rateChanges')([...changes, { year, rate: rateForYear(edu.rate, changes, year) }])
  }
  // One-off amounts such as term fees.
  const oneOffs = edu.oneOffs
  const setOneOff = (i, patch) => set('oneOffs')(oneOffs.map((o, j) => (j === i ? { ...o, ...patch } : o)))
  const addOneOff = () => {
    const prev = oneOffs.at(-1)
    set('oneOffs')([...oneOffs, { month: Math.min(courseMonths, prev ? prev.month + 6 : 1), amount: 100000 }])
  }
  const sortedChanges = [...changes].sort((a, b) => a.year - b.year)

  return (
    <ToolLayout
      title="Education loan planner"
      intro="For MBA and other study loans: money taken out as you need it, interest while you study, the moratorium, rate changes and the Section 80E tax saving. The ROI tab uses this same loan."
      inputs={
        <>
          <GroupLabel>Course</GroupLabel>
          <Field label="Course length" value={edu.courseYears} onChange={set('courseYears')} min={1} max={5} step={1} kind="years" />
          <p className="text-xs">Moratorium = course + 1 year, so EMIs start in year {r.startYear}. Until then the bank charges simple interest, with no interest on interest.</p>

          <GroupLabel>Money you take out</GroupLabel>
          <div className="pt-4">
            <Segmented label="How often you take money out" value={edu.frequency} onChange={set('frequency')}
              options={[['monthly', 'Every month'], ['fortnightly', 'Every 15 days']]} />
          </div>
          <Field label={edu.frequency === 'fortnightly' ? 'Each time (every 15 days)' : 'Each month'} value={edu.regular} onChange={set('regular')}
            min={0} max={200000} step={1000} kind="money" hint="during the course" />
          <p className="pb-2 text-[15px]">One-off amounts (term fees and so on)</p>
          {oneOffs.map((o, i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <select aria-label="Month" className={`${selectCls} min-w-0 flex-1`} value={o.month}
                onChange={(e) => setOneOff(i, { month: Number(e.target.value) })}>
                {Array.from({ length: Math.max(courseMonths, o.month) }, (_, k) => k + 1).map((m) => <option key={m} value={m}>{monthName(m)}</option>)}
              </select>
              <NumberBox label="Amount" value={o.amount} onChange={(v) => setOneOff(i, { amount: v })} min={0} max={10000000} className="w-36 shrink-0 sm:w-40" />
              <RemoveButton label="Remove this amount" onClick={() => set('oneOffs')(oneOffs.filter((_, j) => j !== i))} />
            </div>
          ))}
          <AddButton onClick={addOneOff}>Add a one-off amount</AddButton>
          <dl className="pt-2"><Row label="Total you take out" value={formatINR(r.taken)} strong /></dl>

          <GroupLabel>Interest rate</GroupLabel>
          <Field label="Rate today (p.a.)" value={edu.rate} onChange={set('rate')} {...LIMITS.rate} kind="percent" hint="floating rate" />
          {sortedChanges.length === 0 && <p className="text-xs">No changes: the same rate for the whole loan. If RBI moves the rate, add the year it changes.</p>}
          {changes.map((c, i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <select aria-label="From year" className={`${selectCls} min-w-0 flex-1`} value={c.year}
                onChange={(e) => setChange(i, { year: Number(e.target.value) })}>
                {Array.from({ length: Math.max(lastYear, c.year) - 1 }, (_, k) => k + 2).map((y) => (
                  <option key={y} value={y}>From year {y}{y < r.startYear ? ' (studying)' : y === r.startYear ? ' (EMIs start)' : ''}</option>
                ))}
              </select>
              <NumberBox label="New rate" kind="percent" value={c.rate} onChange={(v) => setChange(i, { rate: v })} min={LIMITS.rate.min} max={LIMITS.rate.max} className="w-28 shrink-0" />
              <RemoveButton label="Remove this rate change" onClick={() => set('rateChanges')(changes.filter((_, j) => j !== i))} />
            </div>
          ))}
          <AddButton onClick={addChange}>Add a rate change</AddButton>

          <GroupLabel>While you study</GroupLabel>
          <Field label="Interest you pay each month" value={edu.payMonthly} onChange={set('payMonthly')} min={0} max={100000} step={500} kind="money" hint="₹0 if you pay nothing" />
          <p className="text-xs">Paid until EMIs start. It clears pending interest first; anything extra cuts the loan. What you don't pay is added to the loan when EMIs start.</p>
          <Check checked={edu.subsidy} onChange={set('subsidy')}>
            3% interest subsidy during the moratorium (PM-Vidyalaxmi: family income up to ₹8 lakh, on up to {formatINR(SUBSIDY_CAP)} of the loan)
          </Check>

          <GroupLabel>Repayment</GroupLabel>
          <Field label="Repay over" value={edu.repayYears} onChange={set('repayYears')} min={1} max={15} step={1} kind="years" hint="after the moratorium" />
        </>
      }
      results={
        <>
          <Headline label="EMI when repayment starts" note={`from year ${r.startYear}, after ${edu.courseYears} ${edu.courseYears === 1 ? 'year' : 'years'} of course and 1 year of moratorium`}>
            <RollingINR value={r.firstEmi} />
          </Headline>
          <Banter pick={eduBanter(r)} />
          <Reveal className="border-t border-line py-6">
            <LoanTimeline courseYears={edu.courseYears} graceMonths={12} repayYears={edu.repayYears} tranches={r.oneOffs.map((o) => ({ month: o.month - 1, amount: o.amount }))} />
          </Reveal>
          <dl>
            {r.rateChanges && <Row label={`Highest EMI (at ${r.maxEmiRate}%)`} value={formatINR(r.maxEmi)} strong />}
            <Row label="Interest until EMIs start (simple interest)" value={formatINR(r.interestDuringStudy)} />
            {edu.subsidy && <Row label="Interest subsidy (not charged to you)" value={formatINR(r.subsidy)} />}
            <Row label="Interest you pay before EMIs" value={formatINR(r.paidDuringStudy)} />
            {r.principalPaidDuringStudy > 0.5 && <Row label="Extra that cut the loan" value={formatINR(r.principalPaidDuringStudy)} />}
            <Row label="Added to your loan when EMIs start" value={formatINR(r.addedToLoan)} />
            <Row label="Loan balance when EMIs start" value={formatINR(r.startBalance)} strong />
            <Row label="Interest during EMIs" value={formatINR(r.repayInterest)} />
            <Row label="Total interest" value={formatINR(r.totalInterest)} strong />
            <Row label="Total you pay the bank" value={formatINR(r.totalPaid)} />
          </dl>

          {/* Section 80E, worked out from the interest this loan actually charges each year. */}
          <Reveal className="mt-8 border-t border-line pt-8">
            <h3 className="text-lg font-semibold tracking-tight">Tax saving (Section 80E)</h3>
            <p className="mt-1.5 text-sm">Old tax regime only. All the interest you pay is deductible, with no limit, for 8 years from the year you start paying interest. Uses the interest from this loan, year by year.</p>
            <Field label="Your income tax slab" value={slab} onChange={setSlab} min={5} max={30} step={5} kind="percent" hint="4% cess is added" />
            {edu.payMonthly > 0 && (
              <Check checked={incomeWhileStudying} onChange={setIncomeWhileStudying}>I have taxable income while studying</Check>
            )}
          </Reveal>
          <Headline label="Total tax saved" note={t.firstYear ? `loan years ${t.firstYear} to ${t.rows.at(-1).year}, in the ${slab}% slab` : 'no interest paid yet'}>
            <RollingINR value={t.total} />
          </Headline>
          <Banter pick={taxBanter(t)} />
          {t.rows.length > 0 && (
            <Reveal className="border-t border-line py-6">
              <YearBars values={t.rows.map((x) => x.saved)} start={t.firstYear} />
            </Reveal>
          )}
          <dl>
            {t.rows.map((x) => (
              <Row key={x.year} label={`Year ${x.year}${x.phase === 'study' ? ' (studying)' : ''}: interest ${formatINR(x.interest)}`} value={formatINR(x.saved)} />
            ))}
          </dl>
          <p className="mt-3 text-xs">
            Only interest counts, not the principal. Years are loan years, not April to March.
            {t.lostYears > 0 && ` Paying interest while studying starts the 8-year clock early. With no taxable income then, ${t.lostYears} of the 8 years save nothing.`}
          </p>
        </>
      }
    />
  )
}
