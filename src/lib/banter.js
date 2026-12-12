/*
  Playful one-liners that react to the numbers on each tool (test run).
  Each function returns { key, lines }: the key names the situation, and a
  line is picked at random whenever the situation changes, so repeat visits
  feel fresh. Keep every line friendly: tease the bank, never the visitor.
*/
import { formatINR } from './finance.js'

export function emiBanter({ amount, rate, years, interest, emi, stepUp }) {
  if (stepUp) return { key: 'emi-stepup', lines: [
    'Step-up EMI: let future you, with the bigger salary, do the heavy lifting.',
    'Small EMIs now, bigger ones later. Future you just sighed.',
    'EMIs that grow with your pay cheque. Very growth mindset.',
  ] }
  if (amount >= 20000000) return { key: 'emi-huge', lines: [
    'Whoa, buying a small island?',
    "That's not a loan, that's a plot twist.",
    'Somewhere, a bank manager just sat up straight.',
  ] }
  if (interest > amount * 1.5) return { key: 'emi-interest-huge', lines: [
    "The interest is bigger than the loan itself. Your bank says thank you, warmly.",
    "You're buying it twice: once for you, once for the bank.",
    "Your bank is planning a holiday. Guess who's paying.",
  ] }
  if (interest > amount) return { key: 'emi-interest-big', lines: [
    "You'll pay more in interest than you borrowed. The bank is sending a fruit basket.",
    'Interest is winning this round. A part payment would even the score.',
    'More than half of what you pay is just the bank saying hello.',
  ] }
  if (years >= 25) return { key: 'emi-long', lines: [
    `${years} years? This loan will outlast every phone you'll ever own.`,
    'A long-term commitment. More than most relationships manage.',
    `You and this loan, together for ${years} years. Cute.`,
  ] }
  if (rate >= 13) return { key: 'emi-rate-high', lines: [
    `${rate}%? This loan has expensive taste.`,
    'That rate is spicy. Maybe shop around a little?',
    'At this rate, your bank is the main character.',
  ] }
  if (rate <= 6.5) return { key: 'emi-rate-low', lines: [
    `${rate}%? Whoever gave you that rate, keep them close.`,
    'A rate this low? Your bank is mildly disappointed.',
    'Low rate unlocked. Rare, and very nice.',
  ] }
  if (years <= 3) return { key: 'emi-short', lines: [
    'Done in a few years? Look at you, bullying your loan.',
    'Speedrun mode on. The bank barely got to know you.',
    'Short tenure, short interest bill. Smart.',
  ] }
  if (emi <= 5000) return { key: 'emi-tiny', lines: [
    'An EMI smaller than a weekend out. Easy.',
    "This EMI won't even notice it's leaving your account.",
    'Tiny EMI. Your wallet barely felt that.',
  ] }
  if (interest < amount * 0.3) return { key: 'emi-interest-low', lines: [
    'Interest is only a small slice here. Your bank is barely smiling.',
    'You keep most of the pie. Nicely done.',
    'A small interest bill. The bank will survive, probably.',
  ] }
  return { key: 'emi-default', lines: [
    "Every EMI paid is one more brick that's fully yours.",
    'Steady and sensible. The best kind of loan.',
    'Nothing scary here. Just a plan, and you sticking to it.',
  ] }
}

export function scheduleBanter({ amount, interest }) {
  return { key: interest > amount ? 'sched-heavy' : 'sched', lines: [
    "Every year of the loan, laid out. Brave of you to look.",
    "The early years are mostly interest. That's not a bug, that's banking.",
    'Download the Excel and feel like a financial analyst for a minute.',
  ] }
}

export function prepayBanter({ monthsSaved, interestSaved }) {
  if (monthsSaved >= 60) return { key: 'pre-huge', lines: [
    'Look at you, bullying your loan.',
    `${monthsSaved} EMIs, gone. Your bank felt that one.`,
    'That part payment just cut years off. Take a bow.',
  ] }
  if (interestSaved >= 500000) return { key: 'pre-rich', lines: [
    'You just saved more than a decent second-hand car.',
    "That's real money back in your pocket. The bank is mildly disappointed.",
    'Interest saved, smile earned.',
  ] }
  if (monthsSaved >= 12) return { key: 'pre-year', lines: [
    'A whole year of EMIs or more, gone. Not bad at all.',
    'Every part payment is a tiny victory lap.',
    'Future you just high-fived you.',
  ] }
  if (monthsSaved > 0) return { key: 'pre-small', lines: [
    'Small step, but the loan noticed.',
    'Every little bit chips away. Keep going.',
    'A few EMIs fewer. It adds up.',
  ] }
  return { key: 'pre-none', lines: [
    'Try a bigger part payment and watch the calendar pages fly.',
    'Nothing saved yet. The bank is getting comfortable.',
  ] }
}

export function compareBanter({ diff }) {
  const amt = formatINR(Math.abs(diff))
  if (diff === 0) return { key: 'cmp-tie', lines: [
    'Identical twins. Flip a coin.',
    'A perfect tie. Pick the bank with the nicer coffee.',
  ] }
  const win = diff > 0 ? 'A' : 'B'
  const lose = diff > 0 ? 'B' : 'A'
  return { key: `cmp-${win}`, lines: [
    `Loan ${win} saves you ${amt}. Easy pick.`,
    `Loan ${lose} is quietly hoping you don't notice the ${amt}.`,
    `${amt} is the gap. That's a lot of biryani.`,
  ] }
}

export function affordBanter({ budget, maxLoan, share }) {
  if (budget <= 0) return { key: 'aff-none', lines: [
    "This kind of loan isn't for broke people. Good news: broke is just a phase.",
    'Your current EMIs already ate the whole budget. The bank is looking at you like a waiter at an empty table.',
    "New loan? Your wallet just said 'not today'. Clear an EMI first, then dream bigger.",
  ] }
  if (share >= 50) return { key: 'aff-bold', lines: [
    "This loan has expensive taste. Your wallet doesn't.",
    'Half your salary on EMIs? Bold. Leave some room for snacks.',
    "That's a lot of salary going to the bank. Your weekends just got nervous.",
  ] }
  if (maxLoan < 500000) return { key: 'aff-small', lines: [
    'Big dreams, small budget. The bank suggests starting with a scooter.',
    "Rome wasn't financed in a day. A raise would help, though.",
    'Modest budget, modest loan. Your bank account appreciates the honesty.',
  ] }
  if (maxLoan >= 10000000) return { key: 'aff-crore', lines: [
    'The bank would happily lend you a crore. Happily is the key word.',
    "Crore-level loans are not for broke people. Look at you.",
    "That's a lot of trust from the bank. Spend it wisely.",
  ] }
  return { key: 'aff-ok', lines: [
    'Borrowing within your means. Very grown-up of you.',
    'This is the safe number. Your sleep will thank you.',
    'A comfortable EMI is the best kind of EMI.',
  ] }
}

export function rateBanter({ change }) {
  if (change > 0.001) return { key: 'rate-up', lines: [
    "Rates went up. Your EMI just got a gym membership it didn't ask for.",
    'The bank nudged the rate up. Future you just sighed.',
    'Higher rate, heavier EMI. A part payment can fight back.',
  ] }
  if (change < -0.001) return { key: 'rate-down', lines: [
    'Rates dropped! Ask your bank to pass it on before they forget.',
    'Lower rate, lighter EMI. Rare good news, enjoy it.',
    'Your EMI just lost a little weight.',
  ] }
  return { key: 'rate-same', lines: [
    'No change. Your EMI is taking a nap.',
    'Same rate, same EMI. Drag the slider and live a little.',
  ] }
}

export function eduBanter({ firstEmi, paidDuringStudy, interestDuringStudy }) {
  if (firstEmi >= 50000) return { key: 'edu-big', lines: [
    'That EMI is going to need a strong placement. No pressure.',
    'Big EMI ahead. Time to make the CV shine.',
  ] }
  if (interestDuringStudy > 0 && paidDuringStudy === 0) return { key: 'edu-unpaid', lines: [
    'The interest kept working even while you were in class.',
    'While you study, the interest studies too. Very dedicated.',
    'Paying some interest during the course would shrink this EMI. Just saying.',
  ] }
  return { key: 'edu-paid', lines: [
    'Paying interest while studying? Future you owes present you a coffee.',
    'Chipping away during the course. Top of the class.',
  ] }
}

export function taxBanter({ total }) {
  if (total >= 300000) return { key: 'tax-big', lines: [
    'The taxman is handing some back. Rare, enjoy it.',
    'Section 80E: the one time the tax department is on your side.',
  ] }
  return { key: 'tax-small', lines: [
    'Every bit of tax saved is a small win.',
    'Not huge, but free money is free money.',
  ] }
}

export function roiBanter({ irr, payback }) {
  if (irr === null || irr < 0) return { key: 'roi-neg', lines: [
    "On these numbers the course doesn't pay back. Maybe aim for a bigger salary?",
    'The maths is not impressed yet. Try a higher expected salary.',
  ] }
  if (irr >= 20) return { key: 'roi-great', lines: [
    'A return like that would make stock traders jealous.',
    'Your degree beats most mutual funds. Go on, flex a little.',
  ] }
  if (payback !== null && payback <= 3) return { key: 'roi-fast', lines: [
    'It pays for itself fast. Your parents can relax now.',
    'Quick payback. The degree is earning its keep.',
  ] }
  return { key: 'roi-ok', lines: [
    'A solid return. Education: still undefeated.',
    'Not flashy, but it pays off. Like a good habit.',
  ] }
}

export function investBanter({ investWins }) {
  return investWins
    ? { key: 'inv-invest', lines: [
      'Investing wins. Your money likes going to the gym.',
      'Let compounding do the heavy lifting.',
      'The market says hello. The loan can wait.',
    ] }
    : { key: 'inv-prepay', lines: [
      'Prepaying wins. Sometimes boring is brilliant.',
      'Clear the loan first. Peace of mind is a return too.',
      'Your bank is mildly disappointed. Good.',
    ] }
}
