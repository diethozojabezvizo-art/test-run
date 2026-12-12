/*
  Playful one-liners that react to the numbers on each tool (test run).
  Each function returns { key, lines }: the key names the situation, and a
  line is picked at random whenever the situation changes, so repeat visits
  feel fresh. Tone: cheeky but presentable. Tease the bank and the numbers,
  never the visitor, and never harsher than the "broke" line.
*/
import { formatINR } from './finance.js'

export function emiBanter({ amount, rate, years, interest, emi, stepUp }) {
  if (stepUp) return { key: 'emi-stepup', lines: [
    'Step-up EMI: a loan that believes in your appraisal more than your manager does.',
    'Small EMIs now, bigger later. Future you has been volunteered without a meeting.',
    'An EMI that gets a raise every year. Shame it never shares.',
  ] }
  if (amount >= 20000000) return { key: 'emi-huge', lines: [
    'Is this a loan or a Series A round?',
    'Somewhere, a bank manager just loosened their tie and opened the good biscuits.',
    "At this amount, the bank won't send an SMS. It'll send recovery agents. With a bouquet.",
  ] }
  if (emi >= 100000) return { key: 'emi-big', lines: [
    "At this EMI, the bank won't send an SMS. It'll send recovery agents.",
    'An EMI with this many zeros deserves its own parking spot.',
    'This EMI earns more per month than most interns. It just never keeps any.',
  ] }
  if (interest > amount * 1.5) return { key: 'emi-interest-huge', lines: [
    'You buy one house. The bank buys a second one. With your money.',
    "The interest is bigger than the loan. That's not a loan, that's a sequel.",
    "Congratulations, you've just sponsored your bank manager's next three holidays.",
  ] }
  if (interest > amount) return { key: 'emi-interest-big', lines: [
    "You'll pay more in interest than you borrowed. The bank calls this a relationship.",
    'Borrow one, return two. Banks call it a loan. Everyone else calls it a magic trick.',
    'More than half of what you pay is just the bank saying hello. Every month.',
  ] }
  if (years >= 25) return { key: 'emi-long', lines: [
    `${years} years. This loan will outlast your phone, your laptop and three governments.`,
    'A longer commitment than most marriages. And it never forgets an anniversary.',
    `By the time this is paid off, "EMI" will be something your kids explain to you.`,
  ] }
  if (rate >= 13) return { key: 'emi-rate-high', lines: [
    `${rate}%? Even credit cards are raising an eyebrow.`,
    'This rate is so spicy it needs a glass of lassi.',
    'At this rate, the bank should at least throw in free coffee.',
  ] }
  if (rate <= 6.5) return { key: 'emi-rate-low', lines: [
    `${rate}%? Whoever approved this, send them sweets.`,
    "A rate this low is so rare, it's basically a Pokémon.",
    'Somewhere in a bank, a spreadsheet is crying quietly.',
  ] }
  if (years <= 3) return { key: 'emi-short', lines: [
    'Short tenure. The bank barely had time to learn your name.',
    'Speedrun mode. The interest showed up, looked around and left.',
    'In and out in a few years. This loan was a guest appearance.',
  ] }
  if (emi <= 5000) return { key: 'emi-tiny', lines: [
    'This EMI costs less than one weekend of "just one more round".',
    "Your EMI is so small, your bank app might mistake it for a typo.",
    'An EMI smaller than your food delivery bill. Choose your battles.',
  ] }
  if (interest < amount * 0.3) return { key: 'emi-interest-low', lines: [
    'The bank asked for a slice and you handed it a crumb.',
    'Interest this low? The bank is calling it a "learning experience".',
    'You keep most of the pie. The bank gets the box it came in.',
  ] }
  return { key: 'emi-default', lines: [
    'Perfectly reasonable numbers. Almost suspiciously responsible.',
    'Every EMI paid is one more brick that the bank has to give back.',
    'A sensible loan. Your future self just gave you five stars.',
  ] }
}

export function scheduleBanter({ amount, interest }) {
  if (interest > amount) return { key: 'sched-heavy', lines: [
    "The early years are mostly interest. The principal is waiting in the lobby.",
    'Scroll to year one and watch the bank eat first. Then scroll to the end for dessert.',
    'Fun game: find the year when your money finally starts paying for your house.',
  ] }
  return { key: 'sched', lines: [
    'Every month of your loan, laid out. Like a horror film where you know the ending is happy.',
    'Download the Excel, add a chart, and suddenly you are a financial analyst.',
    "The first rows are mostly interest. That's not a bug, that's banking.",
  ] }
}

export function prepayBanter({ monthsSaved, interestSaved }) {
  if (monthsSaved >= 60) return { key: 'pre-huge', lines: [
    `${monthsSaved} EMIs, gone. Somewhere, a bank's quarterly target just flinched.`,
    'Years off the loan in one move. That was a plot twist the bank did not see coming.',
    'This part payment deserves its own slow-motion replay.',
  ] }
  if (interestSaved >= 500000) return { key: 'pre-rich', lines: [
    'You just saved enough to buy a second-hand car. In cash. From the bank.',
    'That much interest saved? The bank just cancelled its office party.',
    "That's not savings, that's a refund the bank never wanted to give.",
  ] }
  if (monthsSaved >= 12) return { key: 'pre-year', lines: [
    'A whole year of EMIs, deleted. Ctrl+Z for debt.',
    'Twelve fewer reminder SMSes. Your phone thanks you.',
    'Future you just found an extra year. No time machine needed.',
  ] }
  if (monthsSaved > 0) return { key: 'pre-small', lines: [
    'Small part payment, big energy.',
    'The loan felt a tiny poke. It will remember this.',
    "A few EMIs fewer. It's not much, but it's honest work.",
  ] }
  return { key: 'pre-none', lines: [
    'No part payment yet. The bank is putting its feet up.',
    'Add a part payment and watch the calendar pages fly. Go on, it is fun.',
  ] }
}

export function compareBanter({ diff }) {
  const amt = formatINR(Math.abs(diff))
  if (diff === 0) return { key: 'cmp-tie', lines: [
    'Identical twins. Pick the bank with the better coffee.',
    'A perfect tie. Choose the one whose app crashes less.',
  ] }
  const win = diff > 0 ? 'A' : 'B'
  const lose = diff > 0 ? 'B' : 'A'
  return { key: `cmp-${win}`, lines: [
    `Loan ${win} saves you ${amt}. Loan ${lose} is now trying to look busy.`,
    `${amt}: the price of not reading the fine print.`,
    `Loan ${lose} costs ${amt} more. Same loan, just with a premium subscription you never asked for.`,
  ] }
}

export function affordBanter({ budget, maxLoan, share }) {
  if (budget <= 0) return { key: 'aff-none', lines: [
    "This kind of loan isn't for broke people. Good news: broke is just a phase.",
    'Your existing EMIs have already eaten the whole thali. Nothing left for a new plate.',
    "The bank ran the numbers and politely changed the topic to the weather.",
  ] }
  if (share >= 50) return { key: 'aff-bold', lines: [
    "This loan has expensive taste. Your salary is on a strict diet.",
    'Half your salary on EMIs? Your weekends have filed a complaint.',
    'At this share, your salary will just wave at you on its way to the bank.',
  ] }
  if (maxLoan < 500000) return { key: 'aff-small', lines: [
    'Big dreams, compact budget. The bank suggests a very nice scooter.',
    "Rome wasn't built in a day, and it definitely wasn't financed on this salary.",
    'A modest loan for now. A good appraisal would upgrade this to a sedan.',
  ] }
  if (maxLoan >= 10000000) return { key: 'aff-crore', lines: [
    'Crore-level loans are not for broke people. And look at you, not broke.',
    "The bank would happily lend you a crore. Notice they said 'happily'.",
    'With a budget like this, the bank will remember your birthday.',
  ] }
  return { key: 'aff-ok', lines: [
    'Borrowing within your means. Your parents would be proud. Mildly shocked, but proud.',
    'This is the safe number. Your sleep cycle approves.',
    'Comfortable EMI, comfortable life. Leave room for samosas.',
  ] }
}

export function rateBanter({ change }) {
  if (change > 0.001) return { key: 'rate-up', lines: [
    "Rates went up. Your EMI just signed up for a gym it didn't ask for.",
    'The bank raised the rate and called it "market conditions". Classic.',
    'Higher rate, heavier EMI. Time to make a part payment and fight back.',
  ] }
  if (change < -0.001) return { key: 'rate-down', lines: [
    'Rates dropped! Call your bank before it "forgets" to pass it on.',
    'Your EMI went on a diet and actually stuck to it.',
    'Lower rate, lighter EMI. Good news from a bank. Screenshot it.',
  ] }
  return { key: 'rate-same', lines: [
    'No change. Your EMI is taking a nap. Drag the slider and wake it up.',
    'Same rate, same EMI. Banking at its most exciting.',
  ] }
}

export function eduBanter({ firstEmi, paidDuringStudy, interestDuringStudy }) {
  if (firstEmi >= 50000) return { key: 'edu-big', lines: [
    'That EMI needs a strong placement. Maybe update LinkedIn tonight.',
    'This EMI just became your most motivating professor.',
    'Big EMI ahead. Suddenly that 9 am class feels important.',
  ] }
  if (interestDuringStudy > 0 && paidDuringStudy === 0) return { key: 'edu-unpaid', lines: [
    "While you attend class, the interest attends too. It hasn't missed a single day.",
    'The interest has better attendance than anyone in your batch.',
    'You study, the interest grows. At least one of you is compounding.',
  ] }
  return { key: 'edu-paid', lines: [
    'Paying interest while studying? That deserves extra credit.',
    'Topper behaviour: paying interest before the first salary.',
    'Future you owes present you a very good coffee.',
  ] }
}

export function taxBanter({ total }) {
  if (total >= 300000) return { key: 'tax-big', lines: [
    'The taxman is giving money back. Mark the date, this is historic.',
    'Section 80E: the one chapter of the tax law that actually likes you.',
  ] }
  return { key: 'tax-small', lines: [
    "Not a huge saving, but the taxman blinked first. We'll take it.",
    'Free money from the tax department. Read that again slowly.',
  ] }
}

export function roiBanter({ irr, payback }) {
  if (irr === null || irr < 0) return { key: 'roi-neg', lines: [
    'On these numbers the degree is more passion project than investment. Try a higher salary.',
    'The maths is unimpressed. Bump the expected salary and give it another chance.',
  ] }
  if (irr >= 20) return { key: 'roi-great', lines: [
    'A return like this would make a stock trader quit and enrol.',
    'Your degree just outperformed most mutual funds. Put that on the CV.',
  ] }
  if (payback !== null && payback <= 3) return { key: 'roi-fast', lines: [
    'Pays for itself in a few years. Your relatives can stop asking now.',
    'Quick payback. The degree is pulling its weight, and then some.',
  ] }
  return { key: 'roi-ok', lines: [
    'A solid return. Education remains the one investment that never asks for a demat account.',
    'Not flashy, but it pays off. Like the quiet topper of investments.',
  ] }
}

export function investBanter({ investWins }) {
  return investWins
    ? { key: 'inv-invest', lines: [
      'Investing wins. Your money would rather hit the gym than sit on the sofa.',
      'Compounding says: hold my chai.',
      'The market wins this round. The loan can wait its turn.',
    ] }
    : { key: 'inv-prepay', lines: [
      'Prepaying wins. Sometimes boring is the cleverest thing in the room.',
      'Clear the loan first. Peace of mind has excellent returns.',
      'Paying off the loan wins. Your bank is mildly disappointed, which is the point.',
    ] }
}
