// LedgerNest — transactions page: month + category filters, text search,
// running balance, per-filter totals.
import { MONTHS, CATEGORIES, transactionsFor } from './data.js';
import { money, monthLabel, fillMonthSelect } from './format.js';
import { renderChrome } from './ui.js';

renderChrome('transactions.html');

const monthSel = document.getElementById('month');
const catSel = document.getElementById('cat');
const q = document.getElementById('q');
fillMonthSelect(monthSel, MONTHS, '2026-12');
for (const c of CATEGORIES) {
  const opt = document.createElement('option');
  opt.value = c.name;
  opt.textContent = c.name;
  catSel.appendChild(opt);
}

function render() {
  const all = transactionsFor(monthSel.value);
  const needle = q.value.trim().toLowerCase();
  const rows = all
    .filter((t) => !catSel.value || t.cat === catSel.value)
    .filter((t) => !needle || t.name.toLowerCase().includes(needle) || t.cat.toLowerCase().includes(needle));
  // Running balance starts from the household's opening balance for the month.
  let bal = 4200;
  const withBal = all.map((t) => ({ ...t, bal: (bal -= t.amount) }));
  const shown = rows.map((r) => withBal.find((w) => w.id === r.id));
  document.getElementById('rows').innerHTML = shown.map((t) => {
    const cat = CATEGORIES.find((c) => c.name === t.cat);
    return `<tr><td>${monthLabel(monthSel.value).replace(' 2026', '')} ${t.day}</td>
      <td>${t.name}</td>
      <td><span class="badge ${cat ? cat.kind : 'fixed'}">${t.cat}</span></td>
      <td class="num" style="color:var(--rose)">-${money(t.amount, true)}</td>
      <td class="num">${money(t.bal, true)}</td></tr>`;
  }).join('');
  const total = rows.reduce((s, t) => s + t.amount, 0);
  document.getElementById('count').textContent =
    `Showing ${rows.length} of ${all.length} transactions for ${monthLabel(monthSel.value)}${catSel.value ? ' · ' + catSel.value : ''}${needle ? ` · matching "${q.value.trim()}"` : ''} — total ${money(total, true)}.`;
}

monthSel.addEventListener('change', render);
catSel.addEventListener('change', render);
q.addEventListener('input', render);
document.getElementById('btn-clear').addEventListener('click', () => { q.value = ''; catSel.value = ''; render(); });
render();
