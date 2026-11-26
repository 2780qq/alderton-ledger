// The entry book's furniture: the table of a month's rows, and the form that adds one. The form is
// the site's one live control, so it is wired in main.js against the same ledger the pages read.
import { CATEGORIES } from '../data/ledger.js';

/** A month's rows as a table, money in and money out told apart by colour. */
export function transactionTable(rows, money) {
  const byId = new Map(CATEGORIES.map((c) => [c.id, c]));
  return `<table class="ledger">
    <thead><tr><th>Date</th><th>Payee</th><th>Category</th><th class="n">Amount</th></tr></thead>
    <tbody>${rows.map((t) => {
      const c = byId.get(t.category);
      return `<tr>
        <td class="date">${t.date}</td>
        <td>${t.payee}${t.recurring ? '<span class="rec">standing</span>' : ''}</td>
        <td><span class="dot" style="background:${c ? c.color : '#999'}"></span>${c ? c.name : t.category}</td>
        <td class="n ${t.amount >= 0 ? 'good' : ''}">${money(t.amount, true)}</td>
      </tr>`;
    }).join('')}</tbody>
  </table>`;
}

/** The add form, with a category for each bucket and the date defaulted to today in the ledger. */
export function addForm() {
  const today = new Date().toISOString().slice(0, 10);
  return `<form id="addForm" class="addform" autocomplete="off">
    <div class="fgrid">
      <label>Date<input name="date" type="date" value="${today}" required></label>
      <label>Payee<input name="payee" type="text" placeholder="who was paid" required></label>
      <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount<input name="amount" type="number" step="0.01" placeholder="12.50 out, -12.50 in" required></label>
      <button type="submit">Add the line</button>
    </div>
    <p class="fhint" id="fhint">Enter an outgoing amount as a positive number; the form books it as money out.</p>
  </form>`;
}
