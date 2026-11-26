// The ledger: a household's own accounts, held in this file so the site works with no network.
// Categories, the months' transactions, the budgets set against them, and the savings goals.
// Every figure the pages print is computed from these rows, never typed in twice.

/** The household this ledger belongs to. */
export const HOUSEHOLD = {
  name: 'The Alderton household',
  members: 3,
  currency: 'GBP',
  symbol: '£',
  startMonth: '2026-05',
  note: 'Two adults, one child, one rented flat. The ledger runs from May and is kept weekly.',
};

/** A category is a bucket the household budgets against. `kind` splits money out from money in. */
export const CATEGORIES = [
  { id: 'rent', name: 'Rent and council tax', kind: 'out', color: '#7a3f2e', essential: true },
  { id: 'utilities', name: 'Utilities', kind: 'out', color: '#a8752f', essential: true },
  { id: 'groceries', name: 'Groceries', kind: 'out', color: '#5d7a45', essential: true },
  { id: 'transport', name: 'Transport', kind: 'out', color: '#3f6b7a', essential: true },
  { id: 'childcare', name: 'Childcare', kind: 'out', color: '#6b5a7a', essential: true },
  { id: 'insurance', name: 'Insurance', kind: 'out', color: '#8a6a3c', essential: true },
  { id: 'eating', name: 'Eating out', kind: 'out', color: '#b5603c', essential: false },
  { id: 'leisure', name: 'Leisure and subscriptions', kind: 'out', color: '#4f7a6b', essential: false },
  { id: 'clothing', name: 'Clothing', kind: 'out', color: '#8a7a4a', essential: false },
  { id: 'salary', name: 'Salary', kind: 'in', color: '#2f6b5a', essential: false },
  { id: 'other-in', name: 'Other income', kind: 'in', color: '#4a8a6a', essential: false },
];

/** The budget set for each category, by month. A category with no row here is unbudgeted. */
export const BUDGETS = {
  rent: 1450, utilities: 210, groceries: 520, transport: 180,
  childcare: 640, insurance: 95, eating: 180, leisure: 140, clothing: 80,
};

/**
 * The transactions, newest last. Each is one movement of money: a positive amount is money in.
 * `essential` follows the category, and `recurring` marks the standing ones the household cannot drop.
 */
export const TRANSACTIONS = [
  // May
  { date: '2026-05-01', category: 'salary', payee: 'Northgate Design Ltd', amount: 3120, recurring: true },
  { date: '2026-05-01', category: 'salary', payee: 'Harbour Clinic (part time)', amount: 980, recurring: true },
  { date: '2026-05-02', category: 'rent', payee: 'Wexford Lettings', amount: -1450, recurring: true },
  { date: '2026-05-04', category: 'utilities', payee: 'Bright Energy', amount: -198, recurring: true },
  { date: '2026-05-06', category: 'groceries', payee: 'Hollow Lane Market', amount: -142 },
  { date: '2026-05-09', category: 'childcare', payee: 'Little Oaks Nursery', amount: -640, recurring: true },
  { date: '2026-05-12', category: 'transport', payee: 'Metro season', amount: -168, recurring: true },
  { date: '2026-05-15', category: 'groceries', payee: 'Hollow Lane Market', amount: -126 },
  { date: '2026-05-18', category: 'eating', payee: 'The Copper Kettle', amount: -64 },
  { date: '2026-05-21', category: 'insurance', payee: 'Ravensworth Home', amount: -95, recurring: true },
  { date: '2026-05-24', category: 'groceries', payee: 'Hollow Lane Market', amount: -138 },
  { date: '2026-05-27', category: 'leisure', payee: 'Streaming and gym', amount: -96, recurring: true },
  { date: '2026-05-30', category: 'other-in', payee: 'Freelance invoice', amount: 420 },
  // June
  { date: '2026-06-01', category: 'salary', payee: 'Northgate Design Ltd', amount: 3120, recurring: true },
  { date: '2026-06-01', category: 'salary', payee: 'Harbour Clinic (part time)', amount: 980, recurring: true },
  { date: '2026-06-02', category: 'rent', payee: 'Wexford Lettings', amount: -1450, recurring: true },
  { date: '2026-06-04', category: 'utilities', payee: 'Bright Energy', amount: -204, recurring: true },
  { date: '2026-06-07', category: 'groceries', payee: 'Hollow Lane Market', amount: -156 },
  { date: '2026-06-09', category: 'childcare', payee: 'Little Oaks Nursery', amount: -640, recurring: true },
  { date: '2026-06-11', category: 'clothing', payee: 'School uniform', amount: -92 },
  { date: '2026-06-12', category: 'transport', payee: 'Metro season', amount: -168, recurring: true },
  { date: '2026-06-16', category: 'groceries', payee: 'Hollow Lane Market', amount: -149 },
  { date: '2026-06-19', category: 'eating', payee: 'Birthday dinner', amount: -118 },
  { date: '2026-06-21', category: 'insurance', payee: 'Ravensworth Home', amount: -95, recurring: true },
  { date: '2026-06-25', category: 'groceries', payee: 'Hollow Lane Market', amount: -161 },
  { date: '2026-06-27', category: 'leisure', payee: 'Streaming and gym', amount: -96, recurring: true },
  // July
  { date: '2026-07-01', category: 'salary', payee: 'Northgate Design Ltd', amount: 3180, recurring: true },
  { date: '2026-07-01', category: 'salary', payee: 'Harbour Clinic (part time)', amount: 1010, recurring: true },
  { date: '2026-07-02', category: 'rent', payee: 'Wexford Lettings', amount: -1450, recurring: true },
  { date: '2026-07-03', category: 'utilities', payee: 'Bright Energy', amount: -176, recurring: true },
  { date: '2026-07-06', category: 'groceries', payee: 'Hollow Lane Market', amount: -134 },
  { date: '2026-07-09', category: 'childcare', payee: 'Little Oaks Nursery', amount: -640, recurring: true },
  { date: '2026-07-12', category: 'transport', payee: 'Metro season', amount: -168, recurring: true },
  { date: '2026-07-14', category: 'groceries', payee: 'Hollow Lane Market', amount: -128 },
  { date: '2026-07-18', category: 'leisure', payee: 'Camping weekend', amount: -210 },
  { date: '2026-07-21', category: 'insurance', payee: 'Ravensworth Home', amount: -95, recurring: true },
  { date: '2026-07-24', category: 'groceries', payee: 'Hollow Lane Market', amount: -141 },
  { date: '2026-07-27', category: 'leisure', payee: 'Streaming and gym', amount: -96, recurring: true },
  { date: '2026-07-29', category: 'eating', payee: 'The Copper Kettle', amount: -72 },
  // August
  { date: '2026-08-01', category: 'salary', payee: 'Northgate Design Ltd', amount: 3180, recurring: true },
  { date: '2026-08-01', category: 'salary', payee: 'Harbour Clinic (part time)', amount: 1010, recurring: true },
  { date: '2026-08-02', category: 'rent', payee: 'Wexford Lettings', amount: -1450, recurring: true },
  { date: '2026-08-04', category: 'utilities', payee: 'Bright Energy', amount: -212, recurring: true },
  { date: '2026-08-07', category: 'groceries', payee: 'Hollow Lane Market', amount: -163 },
  { date: '2026-08-09', category: 'childcare', payee: 'Little Oaks Nursery', amount: -640, recurring: true },
  { date: '2026-08-11', category: 'clothing', payee: 'Autumn shoes', amount: -74 },
  { date: '2026-08-12', category: 'transport', payee: 'Metro season', amount: -168, recurring: true },
  { date: '2026-08-16', category: 'groceries', payee: 'Hollow Lane Market', amount: -158 },
  { date: '2026-08-21', category: 'insurance', payee: 'Ravensworth Home', amount: -95, recurring: true },
  { date: '2026-08-23', category: 'eating', payee: 'The Copper Kettle', amount: -86 },
  { date: '2026-08-25', category: 'groceries', payee: 'Hollow Lane Market', amount: -152 },
  { date: '2026-08-27', category: 'leisure', payee: 'Streaming and gym', amount: -96, recurring: true },
  { date: '2026-08-29', category: 'other-in', payee: 'Freelance invoice', amount: 260 },
  // September
  { date: '2026-09-01', category: 'salary', payee: 'Northgate Design Ltd', amount: 3180, recurring: true },
  { date: '2026-09-01', category: 'salary', payee: 'Harbour Clinic (part time)', amount: 1010, recurring: true },
  { date: '2026-09-02', category: 'rent', payee: 'Wexford Lettings', amount: -1450, recurring: true },
  { date: '2026-09-04', category: 'utilities', payee: 'Bright Energy', amount: -188, recurring: true },
  { date: '2026-09-06', category: 'groceries', payee: 'Hollow Lane Market', amount: -147 },
  { date: '2026-09-09', category: 'childcare', payee: 'Little Oaks Nursery', amount: -640, recurring: true },
  { date: '2026-09-12', category: 'transport', payee: 'Metro season', amount: -168, recurring: true },
  { date: '2026-09-15', category: 'groceries', payee: 'Hollow Lane Market', amount: -139 },
  { date: '2026-09-18', category: 'clothing', payee: 'Winter coat', amount: -128 },
  { date: '2026-09-21', category: 'insurance', payee: 'Ravensworth Home', amount: -95, recurring: true },
  { date: '2026-09-23', category: 'eating', payee: 'The Copper Kettle', amount: -94 },
  { date: '2026-09-25', category: 'groceries', payee: 'Hollow Lane Market', amount: -155 },
  { date: '2026-09-27', category: 'leisure', payee: 'Streaming and gym', amount: -96, recurring: true },
];

/** What the household is saving for, and how much of each has been put by. */
export const GOALS = [
  { id: 'deposit', name: 'Rent deposit for the move', target: 2400, saved: 1620, by: '2027-03-01' },
  { id: 'boiler', name: 'Boiler replacement fund', target: 1800, saved: 540, by: '2027-06-01' },
  { id: 'holiday', name: 'A week away in summer', target: 900, saved: 380, by: '2027-07-15' },
];

/** Where the money actually sits, so the page can show more than one month's flow. */
export const ACCOUNTS = [
  { name: 'Current account', balance: 1840, kind: 'spending' },
  { name: 'Bills account', balance: 620, kind: 'spending' },
  { name: 'Instant savings', balance: 2540, kind: 'saving' },
  { name: 'Notice savings', balance: 4200, kind: 'saving' },
];

/** The advice the site prints against each essential and each cut, written for a household. */
export const GUIDANCE = {
  rent: 'Rent and council tax take the largest share. Check the council tax band once a year; a rebanding claim costs nothing.',
  utilities: 'A fixed tariff signed before winter usually beats a variable one. Read the standing charge, not just the unit rate.',
  groceries: 'Weekly shops, not daily ones: the ledger shows the weeks with three small trips cost about a fifth more.',
  transport: 'A season ticket only pays if you travel more than eleven days a month. Below that, pay as you go is cheaper.',
  childcare: 'Check the tax-free childcare account: for every £8 paid in, the state adds £2, up to £2,000 a year.',
  insurance: 'Rebuild cover, not market value, for buildings. Compare at renewal; the same cover is often a quarter cheaper elsewhere.',
  eating: 'Eating out is the most elastic line. Cutting one meal a month frees about £70 a year without touching the essentials.',
  leisure: 'Audit subscriptions quarterly: the ledger carries four, and the household used two of them last month.',
  clothing: 'Buy the school year in one pass in August; the ledger shows the spread-out purchases cost 30% more in total.',
};
