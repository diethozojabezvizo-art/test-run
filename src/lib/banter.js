/*
  Fixed one-liners tied to input ranges (test run). The same range always shows
  the same line: nothing is random and nothing changes on a tap.
  Tone: witty and a little cheeky, in professional language with no slang.
  Tease the bank and the numbers, never the visitor.

  Ranges
  - Loan amount: low under ₹10 lakh, medium ₹10 lakh to ₹50 lakh, high above ₹50 lakh.
  - Interest rate: low under 8%, medium 8% to 12%, high above 12%.
  - Tenure (Schedule): up to 10 years, 11 to 20 years, 21 to 30 years.
  - Part payment: none, small under ₹1 lakh, medium ₹1 lakh to ₹5 lakh, large above ₹5 lakh.
*/
const LAKH = 100000

export const amountBand = (amount) => (amount < 10 * LAKH ? 'low' : amount <= 50 * LAKH ? 'medium' : 'high')
export const rateBand = (rate) => (rate < 8 ? 'low' : rate <= 12 ? 'medium' : 'high')
export const tenureBand = (years) => (years <= 10 ? 'short' : years <= 20 ? 'medium' : 'long')
export const prepayBand = (amount) => (!(amount > 0) ? 'none' : amount < LAKH ? 'small' : amount <= 5 * LAKH ? 'medium' : 'large')

const AMOUNT = {
  low: 'A modest loan. The bank barely had time to learn your name.',
  medium: 'A sensible loan. Your future self has already left a five-star review.',
  high: 'Somewhere, a bank manager just loosened their tie and opened the good biscuits.',
}
const RATE = {
  low: 'A rate this low is so rare, the bank may quietly ask for it back.',
  medium: 'A fair rate. The bank is pleased, though not quite open-the-champagne pleased.',
  high: "At this rate, you are not just borrowing money. You are funding the bank's annual party.",
}
const TENURE = {
  short: 'A short tenure. The interest arrived, looked around and left early.',
  medium: 'The first rows are mostly interest. That is not an error, that is banking.',
  long: 'A longer commitment than most marriages, and it never forgets an anniversary.',
}
const PREPAY = {
  none: 'No part payment yet. The bank is resting comfortably.',
  small: 'A small part payment, but the bank noticed. Every rupee counts.',
  medium: "A solid part payment. The bank's interest income just took a noticeable hit.",
  large: 'A part payment this size deserves a slow-motion replay. The bank will not be watching.',
}

// EMI tab: one line for the loan amount, one for the rate. An EMI of ₹1 lakh
// or more gets the recovery-agents line in place of the amount line.
export function emiBanter({ amount, rate, emi }) {
  const first = emi >= LAKH ? "At this EMI, the bank won't send you an SMS reminder. It will send recovery agents." : AMOUNT[amountBand(amount)]
  return [first, RATE[rateBand(rate)]]
}

export const scheduleBanter = ({ years }) => [TENURE[tenureBand(years)]]

export const prepayBanter = ({ amount, rate, payment }) => [AMOUNT[amountBand(amount)], RATE[rateBand(rate)], PREPAY[prepayBand(payment)]]

export function compareBanter({ diff }) {
  if (Math.abs(diff) < 1) return ['Identical loans. Choose the bank with the better customer service.']
  const lose = diff > 0 ? 'B' : 'A'
  return [`Loan ${lose} costs more: the same loan, with a premium subscription nobody asked for.`]
}

export function eduBanter({ firstEmi, paidDuringStudy, interestDuringStudy }) {
  if (firstEmi >= 50000) return ['That EMI calls for a strong placement. Updating the CV tonight would be wise.']
  if (interestDuringStudy > 0 && paidDuringStudy === 0) return ['The interest has better attendance than anyone in your batch.']
  return ['Paying interest while still studying deserves extra credit.']
}

export function taxBanter({ total }) {
  if (total < 1) return ['No salary yet, so no tax to save. The taxman will have to wait for placements.']
  if (total >= 3 * LAKH) return ['Section 80E: the one chapter of tax law that is genuinely on your side.']
  return ['A modest saving, but the taxman blinked first.']
}

export function roiBanter({ irr, payback }) {
  if (irr === null || irr < 0) return ['On these numbers, the degree is more passion project than investment.']
  if (irr >= 20) return ['This degree outperforms most mutual funds. That belongs on the CV.']
  if (payback !== null && payback <= 3) return ['It pays for itself within a few years. Relatives may now stop asking.']
  return ['A solid return, and education never asks for a demat account.']
}
