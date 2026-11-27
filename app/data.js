// LedgerNest — household data for a demo family, January–December 2026.
// Deterministic figures: every page computes its numbers from this file, so the
// dashboard, ledger, category and savings views always agree with each other.
export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: 4,
  city: 'Rivermont',
  currency: '$',
};

export const MONTHS = [
  { id: '2026-01', label: 'January' },
  { id: '2026-02', label: 'February' },
  { id: '2026-03', label: 'March' },
  { id: '2026-04', label: 'April' },
  { id: '2026-05', label: 'May' },
  { id: '2026-06', label: 'June' },
  { id: '2026-07', label: 'July' },
  { id: '2026-08', label: 'August' },
  { id: '2026-09', label: 'September' },
  { id: '2026-10', label: 'October' },
  { id: '2026-11', label: 'November' },
  { id: '2026-12', label: 'December' },
];

// Category budgets are the plan; per-month actual spend varies with season.
// kind: 'fixed' bills that recur, 'variable' groceries/transport, 'lifestyle'.
export const CATEGORIES = [
  { name: 'Housing', budget: 1650, color: '#5d4a8a', kind: 'fixed' },
  { name: 'Groceries', budget: 680, color: '#3e7a5e', kind: 'variable' },
  { name: 'Utilities', budget: 245, color: '#c98a2d', kind: 'fixed' },
  { name: 'Transport', budget: 330, color: '#4a6fa5', kind: 'variable' },
  { name: 'Insurance', budget: 215, color: '#2b6f7e', kind: 'fixed' },
  { name: 'Dining Out', budget: 300, color: '#c25b5b', kind: 'lifestyle' },
  { name: 'Entertainment', budget: 170, color: '#8e4a8e', kind: 'lifestyle' },
  { name: 'Health', budget: 150, color: '#3e7a5e', kind: 'fixed' },
  { name: 'Subscriptions', budget: 88, color: '#4a6fa5', kind: 'fixed' },
  { name: 'Kids & School', budget: 240, color: '#b06a2c', kind: 'fixed' },
  { name: 'Pets', budget: 95, color: '#2b6f7e', kind: 'variable' },
  { name: 'Miscellaneous', budget: 140, color: '#7a7a6d', kind: 'lifestyle' },
];

export const BUDGET_TOTAL = CATEGORIES.reduce((s, c) => s + c.budget, 0); // 4,303

// Net income per month: salary is steady, freelance and interest vary.
export const INCOME = [
  { month: '2026-01', salary: 4850, freelance: 320, interest: 11 },
  { month: '2026-02', salary: 4850, freelance: 0, interest: 11 },
  { month: '2026-03', salary: 4850, freelance: 540, interest: 12 },
  { month: '2026-04', salary: 4850, freelance: 210, interest: 12 },
  { month: '2026-05', salary: 4850, freelance: 610, interest: 13 },
  { month: '2026-06', salary: 4850, freelance: 480, interest: 13 },
  { month: '2026-07', salary: 4850, freelance: 0, interest: 14 },
  { month: '2026-08', salary: 4850, freelance: 350, interest: 14 },
  { month: '2026-09', salary: 4850, freelance: 720, interest: 15 },
  { month: '2026-10', salary: 4850, freelance: 260, interest: 15 },
  { month: '2026-11', salary: 4850, freelance: 590, interest: 16 },
  { month: '2026-12', salary: 4850, freelance: 840, interest: 16 },
];

// Seasonal multiplier per category, per month (1 = on budget).
const SEASON = {
  Utilities:     [1.18, 1.10, 1.02, 0.92, 0.88, 1.05, 1.22, 1.24, 1.06, 0.94, 0.98, 1.12],
  Groceries:     [1.02, 0.98, 1.00, 1.03, 1.05, 1.04, 1.08, 1.02, 1.00, 0.99, 1.06, 1.22],
  'Dining Out':  [0.92, 0.95, 1.05, 1.10, 1.12, 1.15, 1.20, 1.08, 1.00, 0.98, 1.02, 1.18],
  Entertainment: [0.95, 0.90, 1.00, 1.05, 1.10, 1.15, 1.18, 1.05, 1.00, 0.95, 1.00, 1.25],
  Transport:     [1.00, 1.00, 1.02, 1.05, 1.08, 1.10, 1.05, 1.02, 1.00, 0.98, 1.00, 1.06],
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Recurring bills, paid on the same day every month.
const RECURRING = [
  { cat: 'Housing', name: 'Mortgage payment — Maple St.', day: 1, amount: 1580 },
  { cat: 'Insurance', name: 'Home & auto insurance', day: 3, amount: 214 },
  { cat: 'Utilities', name: 'Electricity — grid bill', day: 8, amount: 128 },
  { cat: 'Utilities', name: 'Water & sewer', day: 9, amount: 46 },
  { cat: 'Utilities', name: 'Internet — fiber 300', day: 12, amount: 55 },
  { cat: 'Subscriptions', name: 'Streaming bundle', day: 5, amount: 27 },
  { cat: 'Subscriptions', name: 'Music family plan', day: 14, amount: 18 },
  { cat: 'Subscriptions', name: 'Cloud storage 2TB', day: 21, amount: 10 },
  { cat: 'Health', name: 'Gym membership', day: 6, amount: 45 },
  { cat: 'Kids & School', name: 'After-school program', day: 4, amount: 185 },
  { cat: 'Pets', name: 'Pet food autoship', day: 17, amount: 62 },
];

// One-off transactions per month (day, category, note, amount).
const ONEOFFS = {
  '2026-01': [[7, 'Transport', 'Fuel — fill-up', 58], [15, 'Transport', 'Fuel — fill-up', 61], [19, 'Groceries', 'Weekly shop — market', 172], [22, 'Dining Out', 'Family dinner — Trattoria', 84], [26, 'Miscellaneous', 'Birthday gift (niece)', 55]],
  '2026-02': [[6, 'Groceries', 'Weekly shop — market', 168], [11, 'Health', 'Dentist copay', 60], [14, 'Dining Out', 'Valentine dinner', 96], [18, 'Transport', 'Fuel — fill-up', 59], [24, 'Entertainment', 'Cinema tickets ×4', 44]],
  '2026-03': [[5, 'Groceries', 'Weekly shop — market', 174], [9, 'Housing', 'Furnace filter + supplies', 38], [13, 'Dining Out', 'Brunch — Corner Cafe', 52], [20, 'Entertainment', 'Concert tickets ×2', 118], [27, 'Transport', 'Fuel — fill-up', 60]],
  '2026-04': [[3, 'Groceries', 'Weekly shop — market', 171], [10, 'Kids & School', 'Science camp deposit', 90], [16, 'Dining Out', 'Pizza night', 47], [21, 'Transport', 'Fuel — fill-up', 62], [28, 'Miscellaneous', 'Garden seeds & soil', 64]],
  '2026-05': [[2, 'Groceries', 'Weekly shop — market', 178], [8, 'Health', 'Vision check ×2', 88], [15, 'Dining Out', 'Anniversary dinner', 112], [19, 'Entertainment', 'Mini-golf outing', 58], [25, 'Transport', 'Fuel — fill-up', 63]],
  '2026-06': [[4, 'Groceries', 'Weekly shop — market', 176], [9, 'Kids & School', 'Summer activity pass', 120], [14, 'Dining Out', 'Ice cream + boardwalk', 61], [22, 'Entertainment', 'Water-park day ×4', 132], [29, 'Miscellaneous', 'Pool chemicals', 48]],
  '2026-07': [[3, 'Groceries', 'Weekly shop — market', 184], [7, 'Transport', 'Road-trip fuel', 148], [12, 'Dining Out', 'Road-trip diners', 145], [18, 'Entertainment', 'State-park passes', 36], [26, 'Miscellaneous', 'Souvenirs', 54]],
  '2026-08': [[1, 'Groceries', 'Weekly shop — market', 182], [6, 'Kids & School', 'School supplies', 96], [13, 'Dining Out', 'Back-to-school pizza', 49], [20, 'Transport', 'Fuel — fill-up', 61], [27, 'Health', 'Pharmacy — prescriptions', 42]],
  '2026-09': [[2, 'Groceries', 'Weekly shop — market', 172], [8, 'Kids & School', 'Field-trip fee', 35], [12, 'Dining Out', 'Friday takeout', 44], [19, 'Entertainment', 'Museum family pass', 62], [24, 'Pets', 'Vet checkup — Biscuit', 78]],
  '2026-10': [[3, 'Groceries', 'Weekly shop — market', 169], [10, 'Housing', 'Gutter cleaning', 120], [17, 'Dining Out', 'Oktoberfest dinner', 78], [23, 'Transport', 'Fuel — fill-up', 59], [30, 'Miscellaneous', 'Halloween décor', 38]],
  '2026-11': [[4, 'Groceries', 'Weekly shop — market', 175], [11, 'Health', 'Flu shots ×4', 80], [17, 'Dining Out', 'Family dinner — Bistro', 86], [22, 'Miscellaneous', 'Winter coats ×2', 158], [27, 'Entertainment', 'Holiday movie night', 40]],
  '2026-12': [[2, 'Groceries', 'Holiday shop — market', 214], [9, 'Miscellaneous', 'Gifts — family', 220], [14, 'Dining Out', 'Holiday party dinner', 118], [19, 'Entertainment', 'Holiday lights outing', 55], [27, 'Groceries', 'New Year stock-up', 96]],
};

export function transactionsFor(monthId) {
  const rand = mulberry32(20261126 + monthId.charCodeAt(9) * 7919);
  const txs = [];
  for (const r of RECURRING) txs.push({ day: r.day, cat: r.cat, name: r.name, amount: r.amount });
  const season = SEASON;
  // Remaining variable spend split across 3–4 shopping trips.
  for (const cat of ['Groceries', 'Transport']) {
    const base = CATEGORIES.find((c) => c.name === cat);
    const m = (season[cat] || [])[Number(monthId.slice(5)) - 1] ?? 1;
    const total = base.budget * m * (0.94 + rand() * 0.10);
    const trips = cat === 'Groceries' ? 3 : 2;
    for (let i = 0; i < trips; i++) {
      txs.push({ day: 4 + i * 8 + Math.floor(rand() * 4), cat, name: cat === 'Groceries' ? 'Weekly shop — market' : (rand() > 0.5 ? 'Fuel — fill-up' : 'Bus & metro pass'), amount: Math.round(total / trips) });
    }
  }
  for (const [day, cat, name, amount] of ONEOFFS[monthId] || []) txs.push({ day, cat, name, amount });
  txs.sort((a, b) => a.day - b.day);
  return txs.map((t, i) => ({ id: `${monthId}-${String(i + 1).padStart(2, '0')}`, month: monthId, ...t }));
}

export function spendByCategory(monthId) {
  const map = new Map(CATEGORIES.map((c) => [c.name, 0]));
  for (const t of transactionsFor(monthId)) map.set(t.cat, (map.get(t.cat) || 0) + t.amount);
  return map;
}

export function monthIncome(monthId) {
  const r = INCOME.find((x) => x.month === monthId);
  return r.salary + r.freelance + r.interest;
}

export function monthSpend(monthId) {
  let s = 0;
  for (const v of spendByCategory(monthId).values()) s += v;
  return s;
}

export function monthSaved(monthId) {
  return monthIncome(monthId) - monthSpend(monthId);
}

export const GOALS = [
  { name: 'Emergency fund', target: 18500, saved: 9800, note: 'five months of essential expenses (~$3,700/month)' },
  { name: 'Kitchen remodel', target: 9000, saved: 3100, note: 'planned for summer 2027' },
  { name: 'Family vacation — coast', target: 3200, saved: 1450, note: 'booking flights in March' },
];
