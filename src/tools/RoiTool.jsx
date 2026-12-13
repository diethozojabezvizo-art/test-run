import { useState } from 'react'
import Banter from '../components/Banter.jsx'
import { roiBanter } from '../lib/banter.js'
import { educationLoan, mbaReturn, formatINR } from '../lib/finance.js'
import { Field, GroupLabel, Headline, Reveal, Row, ToolLayout } from '../components/ui.jsx'
import { YearBars } from '../components/visuals.jsx'

const yrs = (x) => (x === null ? 'Not within this period' : `${x.toFixed(1)} years after the course`)

// Nifty 50 Total Return index, yearly average since 1995 (NSE Indices, Nifty 50 white paper, Feb 2026).
const MARKET_AVERAGE = 12.7

export default function RoiTool({ edu }) {
  const loan = educationLoan(edu)
  const [ownMoney, setOwnMoney] = useState(0)
  const [oldSalary, setOldSalary] = useState(600000)
  const [newSalary, setNewSalary] = useState(2000000)
  const [oldGrowth, setOldGrowth] = useState(8)
  const [newGrowth, setNewGrowth] = useState(10)
  const [horizon, setHorizon] = useState(10)
  const [market, setMarket] = useState(MARKET_AVERAGE)
  const courseYears = edu.courseYears
  const cost = loan.taken + ownMoney
  const r = mbaReturn({ cost, courseYears, oldSalary, newSalary, oldGrowth, newGrowth, horizon, marketReturn: market })
  const gains = r.flows.slice(courseYears).map((f) => Math.max(f, 0))

  return (
    <ToolLayout
      title="Return on your degree (ROI)"
      intro="Is the course worth it? Counts what the course costs and the salary you give up while studying, against the higher salary after it, and compares that with simply investing the money."
      inputs={
        <>
          <GroupLabel>Cost</GroupLabel>
          <dl className="pt-2">
            <Row label="Loan money you take out" value={formatINR(loan.taken)} />
            <Row label="Course length" value={`${courseYears} ${courseYears === 1 ? 'year' : 'years'}`} />
          </dl>
          <p className="pt-2 text-xs">From the Education loan tab. Change them there.</p>
          <Field label="Your own money on top (fees + living)" value={ownMoney} onChange={setOwnMoney} min={0} max={10000000} step={50000} kind="money" hint="₹0 if the loan covers it all" />
          <Field label="Salary you give up (per year)" value={oldSalary} onChange={setOldSalary} min={0} max={5000000} step={50000} kind="money" hint="0 if you're a fresher" />
          <GroupLabel>After the course</GroupLabel>
          <Field label="Expected salary (per year)" value={newSalary} onChange={setNewSalary} min={100000} max={10000000} step={50000} kind="money" />
          <Field label="Old salary growth" value={oldGrowth} onChange={setOldGrowth} min={0} max={20} step={0.5} kind="percent" />
          <Field label="New salary growth" value={newGrowth} onChange={setNewGrowth} min={0} max={25} step={0.5} kind="percent" />
          <Field label="Years counted after the course" value={horizon} onChange={setHorizon} min={3} max={30} step={1} kind="years" />
          <GroupLabel>The other option</GroupLabel>
          <Field label="What your money could earn if invested instead" value={market} onChange={setMarket} min={0} max={20} step={0.1} kind="percent" hint={`Nifty 50 avg: ${MARKET_AVERAGE}%`} />
          <p className="text-xs">{MARKET_AVERAGE}% a year is the Nifty 50's average return, dividends included, since 1995. Past returns are no promise.</p>
        </>
      }
      results={
        <>
          <Headline label="Return per year (IRR)" note={`over ${horizon} years after the course`}>
            <span className="num">{r.irr === null ? '—' : `${r.irr.toFixed(1)}%`}</span>
          </Headline>
          <Banter pick={roiBanter(r)} />
          <Reveal className="border-t border-line py-6">
            <YearBars values={gains} label="Year" />
            <p className="mt-2 text-xs">Extra salary each year compared with not doing the course.</p>
          </Reveal>
          <dl>
            <Row label="Total investment (course cost + salary given up)" value={formatINR(r.invested)} />
            <Row label={`Gain over investing at ${market}% (NPV)`} value={formatINR(r.npv)} strong />
            <Row label="Pays for itself" value={yrs(r.payback)} strong />
            <Row label="Total extra earnings minus cost" value={formatINR(r.totalGain)} />
          </dl>
          <p className="mt-3 text-xs">
            {r.irr !== null && r.irr > market
              ? `The degree's ${r.irr.toFixed(1)}% a year beats the ${market}% the money could earn in the market.`
              : `On these numbers, investing the money at ${market}% would do better than the degree.`}
            {' '}Before tax; salaries are estimates. Loan interest is on the Education loan tab.
          </p>
        </>
      }
    />
  )
}
