# The Alderton ledger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/2780qq/alderton-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/2780qq/alderton-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household's own accounts: five months of entries, the budgets set against them, the savings
goals, and what the entries say a household should change.

Entered in make.fun's [best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) bounty.

## Open it

```sh
cd app && python3 -m http.server 8080
```

Every figure is computed from the entries in `app/data/ledger.js`. The entry book's form books a
new line and every page recomputes from it. Nothing loads over the network.

## How it is built

Plain ES modules, no framework, no font files, no images.

- `app/data/ledger.js` — the household, its categories, five months of entries, the budgets, the goals
- `app/lib/budget.js` — the arithmetic: month totals, budget cover, savings pace, overspend history
- `app/views/charts.js` — the monthly bars, the spend donut and the progress bars, as SVG
- `app/views/pages.js` — the six pages
- `app/views/ledger-views.js` — the entry table and the form
- `app/main.js` — the router and the one live control

`main.ts` copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.

## Licence

MIT
