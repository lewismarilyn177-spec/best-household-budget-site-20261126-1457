// LedgerNest — categories page: budget vs actual per category with live
// editable budgets and a plan donut that follows your edits.
import { MONTHS, CATEGORIES, spendByCategory, monthIncome } from './data.js';
import { money, monthLabel, fillMonthSelect, pct } from './format.js';
import { donutChart, legend } from './charts.js';
import { renderChrome } from './ui.js';

renderChrome('categories.html');

const monthSel = document.getElementById('month');
fillMonthSelect(monthSel, MONTHS, '2026-12');
const budgets = new Map(CATEGORIES.map((c) => [c.name, c.budget])); // editable plan

function render() {
  const m = monthSel.value;
  const spendMap = spendByCategory(m);
  const income = monthIncome(m);
  const planTotal = [...budgets.values()].reduce((s, v) => s + v, 0);

  document.getElementById('plan-total').textContent =
    `Plan: ${money(planTotal)}/month · ${monthLabel(m)} income: ${money(income)} · plan uses ${pct(planTotal / income)} of income`;

  const rows = CATEGORIES.map((c) => {
    const plan = budgets.get(c.name);
    const actual = spendMap.get(c.name) || 0;
    const left = plan - actual;
    const share = Math.min(100, (actual / plan) * 100);
    return `<div class="cat-row">
      <div><div class="name">${c.name}</div><span class="badge ${c.kind}">${c.kind}</span></div>
      <div>
        <div class="bar-track"><div class="bar-fill" style="width:${share}%;background:${left >= 0 ? c.color : 'var(--rose)'}"></div></div>
        <div class="figures">${money(actual)} of ${money(plan)} — ${left >= 0 ? money(left) + ' left' : money(-left) + ' over'}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <label for="b-${c.name.replace(/\W+/g, '')}" style="font-size:0.75rem;color:var(--ink-soft)">budget</label>
        <input type="number" id="b-${c.name.replace(/\W+/g, '')}" value="${plan}" min="0" step="5" data-cat="${c.name}" aria-label="Monthly budget for ${c.name}">
      </div>
    </div>`;
  }).join('');
  document.getElementById('cat-list').innerHTML = rows;
  document.getElementById('cat-list').querySelectorAll('input[type="number"]').forEach((inp) => {
    inp.addEventListener('change', () => {
      budgets.set(inp.dataset.cat, Math.max(0, Number(inp.value) || 0));
      render();
    });
  });

  const mix = CATEGORIES.map((c) => ({ label: c.name, value: budgets.get(c.name), color: c.color })).sort((a, b) => b.value - a.value);
  donutChart(document.getElementById('plan-donut'), mix, 'monthly plan');
  legend(document.getElementById('plan-legend'), mix.slice(0, 6));
}

monthSel.addEventListener('change', render);
render();
