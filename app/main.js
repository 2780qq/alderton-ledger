// The router and the one live control: reads the hash, draws the page it names, and books a new line
// from the form on the entry page. No framework, no network; the ledger is the module's own data.
import { home, monthsPage, monthPage, goalsPage, advice, entries } from './views/pages.js';
import { TRANSACTIONS } from './data/ledger.js';
import { months } from './lib/budget.js';

const main = document.querySelector('main');
const navLinks = [...document.querySelectorAll('.topnav a')];

/** Maps a hash to a page and the nav item it belongs to. */
function route(hash) {
  const path = (hash || '#/').replace(/^#\/?/, '');
  const [head, arg] = path.split('/');
  switch (head) {
    case '': return { html: home(), section: 'home' };
    case 'months': return { html: monthsPage(), section: 'months' };
    case 'month': return { html: monthPage(arg), section: 'months' };
    case 'goals': return { html: goalsPage(), section: 'goals' };
    case 'advice': return { html: advice(), section: 'advice' };
    case 'entries': return { html: entries(), section: 'entries' };
    default: return { html: notFound(path), section: '' };
  }
}

function notFound(path) {
  return `<section class="hero"><p class="kicker">Not here</p>
    <h1>No page at /${path}</h1>
    <p>That address is not one of this site's pages. The <a href="#/months">months</a> page lists every month the ledger holds.</p></section>`;
}

/** Draws whatever the hash names, and keeps the nav in step. */
function render() {
  const { html, section } = route(location.hash);
  main.innerHTML = html || notFound('page');
  for (const a of navLinks) {
    const href = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('on', href === section);
  }
  wireForm();
  window.scrollTo(0, 0);
}

/** The add form books a line, then redraws the page so every figure moves with it. */
function wireForm() {
  const form = document.getElementById('addForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const category = String(data.get('category'));
    const date = String(data.get('date'));
    const payee = String(data.get('payee')) || 'Unnamed';
    if (!Number.isFinite(amount) || amount === 0) {
      const hint = document.getElementById('fhint');
      if (hint) hint.textContent = 'An amount is needed: a number, out or in.';
      return;
    }
    // money out is stored negative, the way every other row in the ledger reads
    const isIncome = category === 'salary' || category === 'other-in';
    const signed = isIncome ? Math.abs(amount) : -Math.abs(amount);
    TRANSACTIONS.push({ date, category, payee, amount: signed });
    render();
    const hint = document.getElementById('fhint');
    if (hint) hint.textContent = `Booked ${payee} on ${date}. The month it falls in now includes it.`;
  });
}

window.addEventListener('hashchange', render);
render();
