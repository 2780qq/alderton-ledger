// The pages. Each returns the markup for one route, so the router stays a lookup and the arithmetic
// stays in lib/budget.js where the figures come from.
import {
  HOUSEHOLD, ACCOUNTS, GOALS, CATEGORIES, BUDGETS,
  months, rowsOf, summary, categoryLines, essentialShare, goalProgress,
  accountTotals, netSeries, overspendMonths, monthName, money,
} from '../lib/budget.js';
import { GUIDANCE } from '../data/ledger.js';
import { monthBars, spendDonut, goalBar, budgetBar } from './charts.js';
import { transactionTable, addForm } from './ledger-views.js';

const latest = () => months()[months().length - 1];

/** The month's own page: what came in, what went out, and where it went. */
export function home() {
  const m = latest();
  const s = summary(m);
  const lines = categoryLines(m);
  const acc = accountTotals();
  const share = essentialShare(m);
  const overs = lines.filter((l) => l.over);

  return `
  <section class="hero">
    <p class="kicker">${monthName(m)} · ${HOUSEHOLD.name}</p>
    <h1>This month, so far</h1>
    <p>Every figure below is computed from the ${months().length} months of entries in the ledger. Nothing here is a placeholder: change an entry and the page moves.</p>
    <div class="hero-meta">
      <span><b>${money(s.income)}</b> in</span>
      <span><b>${money(s.spend)}</b> out</span>
      <span><b class="${s.net >= 0 ? 'good' : 'bad'}">${money(s.net, true)}</b> left</span>
      <span><b>${Math.round(share * 100)}%</b> on essentials</span>
    </div>
  </section>

  <section class="block">
    <h2>Where the month went</h2>
    <div class="split">
      ${spendDonut(lines)}
      <div class="catlist">
        ${lines.slice(0, 7).map((l) => `<div class="cl">
          <span class="dot" style="background:${l.color}"></span>
          <span class="cn">${l.name}</span>
          <span class="cv">${money(l.spent)}</span>
          <span class="cp">${Math.round((l.spent / s.spend) * 100)}%</span>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="block">
    <h2>Budgets</h2>
    <p class="lede">${overs.length === 0
      ? 'Every category is inside its budget this month.'
      : `${overs.length} categor${overs.length === 1 ? 'y is' : 'ies are'} over: ${overs.map((o) => o.name).join(', ')}.`}</p>
    ${lines.map((l) => budgetBar(l, money)).join('')}
  </section>

  <section class="block">
    <h2>What is set aside</h2>
    <div class="accounts">
      ${ACCOUNTS.map((a) => `<div class="acc ${a.kind}"><span class="an">${a.name}</span><span class="ab">${money(a.balance)}</span><span class="ak">${a.kind}</span></div>`).join('')}
    </div>
    <p class="lede" style="margin-top:14px">${money(acc.spending)} is spending money, ${money(acc.saving)} is put by. The savings goals below ask for ${money(GOALS.reduce((a, g) => a + goalProgress(g).perMonth, 0))} a month to land on time.</p>
  </section>`;
}

/** Every month side by side, so a pattern over time shows. */
export function monthsPage() {
  const series = netSeries();
  return `
  <section class="hero">
    <p class="kicker">The months</p>
    <h1>Money in and out</h1>
    <p>${series.length} months of the ledger, income against spending. The figure above each pair is what the month left over.</p>
  </section>
  <section class="block">${monthBars(series)}</section>
  <section class="block">
    <table>
      <thead><tr><th>Month</th><th class="n">In</th><th class="n">Out</th><th class="n">Left</th><th class="n">Essentials</th></tr></thead>
      <tbody>${series.map((s) => `<tr>
        <td><a href="#/month/${s.month}">${monthName(s.month)}</a></td>
        <td class="n">${money(s.income)}</td>
        <td class="n">${money(s.spend)}</td>
        <td class="n ${s.net >= 0 ? 'good' : 'bad'}">${money(s.net, true)}</td>
        <td class="n">${Math.round((s.essential / s.spend) * 100)}%</td>
      </tr>`).join('')}</tbody>
    </table>
  </section>`;
}

/** One month in full: the budget lines, and every entry behind them. */
export function monthPage(key) {
  if (!months().includes(key)) return null;
  const s = summary(key);
  const lines = categoryLines(key);
  return `
  <section class="hero">
    <p class="kicker">Month</p>
    <h1>${monthName(key)}</h1>
    <div class="hero-meta">
      <span><b>${money(s.income)}</b> in</span>
      <span><b>${money(s.spend)}</b> out</span>
      <span><b class="${s.net >= 0 ? 'good' : 'bad'}">${money(s.net, true)}</b> left</span>
    </div>
  </section>
  <section class="block">
    <h2>Against the budget</h2>
    ${lines.map((l) => budgetBar(l, money)).join('')}
  </section>
  <section class="block">
    <h2>The entries</h2>
    ${transactionTable(rowsOf(key), money)}
  </section>`;
}

/** The savings goals, with the pace each needs. */
export function goalsPage() {
  const goals = GOALS.map(goalProgress);
  const totalLeft = goals.reduce((a, g) => a + g.left, 0);
  return `
  <section class="hero">
    <p class="kicker">Savings goals</p>
    <h1>What we are putting by</h1>
    <p>${goals.length} goals, ${money(totalLeft)} still to find. Each line says what it needs a month to land on time.</p>
  </section>
  <section class="block">
    ${goals.map((g) => goalBar(g, money)).join('')}
  </section>`;
}

/** Where the money is short, and what the household can do about it. */
export function advice() {
  const m = latest();
  const lines = categoryLines(m);
  const overs = lines.filter((l) => l.over);
  const all = overspendMonths();
  const discretionary = lines.filter((l) => !l.essential).reduce((a, l) => a + l.spent, 0);

  return `
  <section class="hero">
    <p class="kicker">What to do next</p>
    <h1>Where the money is loose</h1>
    <p>Read against the ledger, not against a rule of thumb. Each line names the category and what the entries show.</p>
  </section>

  <section class="block">
    <h2>Over budget this month</h2>
    ${overs.length === 0
      ? '<p class="lede">Nothing is over. The free money this month is the discretionary spend below.</p>'
      : `<table><thead><tr><th>Category</th><th class="n">Budget</th><th class="n">Spent</th><th class="n">Over by</th></tr></thead><tbody>
        ${overs.map((o) => `<tr><td>${o.name}</td><td class="n">${money(o.budget)}</td><td class="n">${money(o.spent)}</td><td class="n bad">${money(o.spent - o.budget)}</td></tr>`).join('')}
      </tbody></table>`}
  </section>

  <section class="block">
    <h2>Every month it went over</h2>
    <p class="lede">${all.length} overruns across ${months().length} months. A category that repeats is the one to change.</p>
    <table><thead><tr><th>Month</th><th>Category</th><th class="n">Over by</th></tr></thead><tbody>
      ${all.map((o) => `<tr><td>${o.month}</td><td>${o.category}</td><td class="n bad">${money(o.over)}</td></tr>`).join('')}
    </tbody></table>
  </section>

  <section class="block">
    <h2>Where a cut would come from</h2>
    <p class="lede">${money(discretionary)} of this month's spending is not essential. The notes below are the ones that apply to this ledger.</p>
    <div class="notes">
      ${lines.filter((l) => GUIDANCE[l.id]).map((l) => `<article class="note">
        <span class="dot" style="background:${l.color}"></span>
        <h3>${l.name} <em>${money(l.spent)}</em></h3>
        <p>${GUIDANCE[l.id]}</p>
      </article>`).join('')}
    </div>
  </section>`;
}

/** The entry book: every row, with the form that adds one. */
export function entries() {
  const rows = rowsOf(latest());
  return `
  <section class="hero">
    <p class="kicker">The entry book</p>
    <h1>Every line of the ledger</h1>
    <p>${monthName(latest())} in full. The form below adds a line to this month and recomputes every page from it.</p>
  </section>
  <section class="block">${addForm()}</section>
  <section class="block">${transactionTable(rows, money)}</section>`;
}

export { BUDGETS, CATEGORIES, monthName, money, GUIDANCE };
