// The arithmetic over the ledger: months, totals, budget cover, savings progress. Every page reads
// its figures from here, so a number printed twice is the same number both times.
import { TRANSACTIONS, CATEGORIES, BUDGETS, GOALS, ACCOUNTS, HOUSEHOLD } from '../data/ledger.js';

const BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

/** The month keys the ledger covers, oldest first. */
export function months() {
  return [...new Set(TRANSACTIONS.map((t) => t.date.slice(0, 7)))].sort();
}

/** The month's rows, in date order. */
export function rowsOf(month) {
  return TRANSACTIONS.filter((t) => t.date.startsWith(month))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Money in, money out and what is left, for one month. */
export function summary(month) {
  const rows = rowsOf(month);
  let income = 0, spend = 0, essential = 0, discretionary = 0;
  for (const t of rows) {
    const cat = BY_ID.get(t.category);
    if (t.amount > 0) income += t.amount;
    else {
      spend += -t.amount;
      if (cat && cat.essential) essential += -t.amount;
      else discretionary += -t.amount;
    }
  }
  return { income, spend, net: income - spend, essential, discretionary };
}

/** What each category took in a month, with its budget and how it stands against it. */
export function categoryLines(month) {
  const rows = rowsOf(month);
  const totals = new Map();
  for (const t of rows) {
    if (t.amount >= 0) continue;
    totals.set(t.category, (totals.get(t.category) || 0) + -t.amount);
  }
  return CATEGORIES.filter((c) => c.kind === 'out').map((c) => {
    const spent = totals.get(c.id) || 0;
    const budget = BUDGETS[c.id] ?? null;
    const over = budget !== null && spent > budget;
    const used = budget ? spent / budget : 0;
    return { ...c, spent, budget, over, used, left: budget !== null ? budget - spent : null };
  }).sort((a, b) => b.spent - a.spent);
}

/** The share of a month's spending that no household can easily cut. */
export function essentialShare(month) {
  const s = summary(month);
  return s.spend === 0 ? 0 : s.essential / s.spend;
}

/** One goal with the arithmetic the page prints: the pace so far and what is left to put by. */
export function goalProgress(goal) {
  const left = Math.max(0, goal.target - goal.saved);
  const pct = Math.min(1, goal.saved / goal.target);
  const monthsLeft = Math.max(1, monthsBetween(HOUSEHOLD.startMonth + '-01', goal.by));
  return { ...goal, left, pct, perMonth: Math.ceil(left / monthsLeft), monthsLeft };
}

function monthsBetween(fromISO, toISO) {
  const a = new Date(fromISO), b = new Date(toISO);
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
}

/** What all accounts hold, split between spending money and money put by. */
export function accountTotals() {
  let spending = 0, saving = 0;
  for (const a of ACCOUNTS) {
    if (a.kind === 'saving') saving += a.balance;
    else spending += a.balance;
  }
  return { spending, saving, total: spending + saving };
}

/** The months' net, in order, for the chart along the top of the page. */
export function netSeries() {
  return months().map((m) => ({ month: m, ...summary(m) }));
}

/** The months in which a category ran over its budget, so the page can name the pattern. */
export function overspendMonths() {
  const out = [];
  for (const m of months()) {
    for (const line of categoryLines(m)) {
      if (line.over) out.push({ month: m, category: line.name, over: line.spent - line.budget });
    }
  }
  return out;
}

/** A month's name, as a household would say it. */
export function monthName(key) {
  const [y, m] = key.split('-');
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${names[Number(m) - 1]} ${y}`;
}

/** Money, printed the way the household writes it. */
export function money(v, withSign = false) {
  const s = Math.abs(Math.round(v)).toLocaleString('en-GB');
  if (withSign) return (v > 0 ? '+' : v < 0 ? '−' : '') + HOUSEHOLD.symbol + s;
  return (v < 0 ? '−' : '') + HOUSEHOLD.symbol + s;
}

export { CATEGORIES, BUDGETS, GOALS, ACCOUNTS, HOUSEHOLD };
