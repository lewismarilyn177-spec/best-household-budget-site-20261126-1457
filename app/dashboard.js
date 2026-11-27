// LedgerNest — dashboard page: KPI cards, category bars, spending mix donut,
// 12-month savings trend, recent transactions and budget health.
import { MONTHS, CATEGORIES, transactionsFor, spendByCategory, monthIncome, monthSpend, monthSaved } from './data.js';
import { money, monthLabel, monthShort, fillMonthSelect } from './format.js';
import { barChart, donutChart, lineChart, legend } from './charts.js';
import { renderChrome } from './ui.js';

renderChrome('index.html');

const monthSel = document.getElementById('month');
fillMonthSelect(monthSel, MONTHS, '2026-12');

let trendVisible = false;

function render() {
  const m = monthSel.value;
  const income = monthIncome(m);
  const spend = monthSpend(m);
  const saved = monthSaved(m);
  const prevMonth = MONTHS[MONTHS.findIndex((x) => x.id === m) - 1];
  const prevSaved = prevMonth ? monthSaved(prevMonth.id) : saved;
  const rate = income > 0 ? saved / income : 0;
  const budgetTotal = CATEGORIES.reduce((s, c) => s + c.budget, 0);

  // KPI cards
  document.getElementById('kpis').innerHTML = `
    <div class="card kpi"><div class="label">Income</div><div class="value">${money(income)}</div>
      <div class="delta good">salary + freelance + interest</div></div>
    <div class="card kpi"><div class="label">Spent</div><div class="value">${money(spend)}</div>
      <div class="delta ${spend <= budgetTotal ? 'good' : 'bad'}">${spend <= budgetTotal ? 'under' : 'over'} ${money(Math.abs(spend - budgetTotal))} vs plan</div></div>
    <div class="card kpi"><div class="label">Saved this month</div><div class="value">${money(saved)}</div>
      <div class="delta ${saved >= prevSaved ? 'good' : 'bad'}">${saved >= prevSaved ? '▲' : '▼'} ${money(Math.abs(saved - prevSaved))} vs last month</div></div>
    <div class="card kpi"><div class="label">Savings rate</div><div class="value">${Math.round(rate * 100)}%</div>
      <div class="delta ${rate >= 0.2 ? 'good' : rate >= 0.1 ? 'mid' : 'bad'}">${rate >= 0.2 ? 'healthy — 20%+ target met' : rate >= 0.1 ? 'ok — aim for 20%' : 'below 10% — review wants'}</div></div>`;

  // Category bars: budget vs actual for the chosen month
  const spendMap = spendByCategory(m);
  const top = [...CATEGORIES].sort((a, b) => (spendMap.get(b.name) - spendMap.get(a.name)) || (b.budget - a.budget)).slice(0, 8);
  barChart(document.getElementById('cat-bars'), top.map((c) => c.name.split(' ')[0]),
    [
      { label: 'Planned', color: '#b9b1cc', values: top.map((c) => c.budget) },
      { label: 'Actual', color: '#5d4a8a', values: top.map((c) => spendMap.get(c.name) || 0) },
    ], { label: 'planned vs actual per category' });
  document.getElementById('cat-bars').insertAdjacentHTML('afterend',
    `<div class="legend"><span><span class="sw" style="background:#b9b1cc"></span>Planned</span><span><span class="sw" style="background:#5d4a8a"></span>Actual</span></div>`);

  // Donut of the spending mix
  const mix = [...CATEGORIES].map((c) => ({ label: c.name, value: spendMap.get(c.name) || 0, color: c.color })).sort((a, b) => b.value - a.value);
  donutChart(document.getElementById('donut'), mix, `${monthLabel(m)} spending`);
  legend(document.getElementById('donut-legend'), mix.slice(0, 6));
  document.getElementById('donut-month').textContent = monthLabel(m);

  // Trend
  lineChart(document.getElementById('trend'),
    MONTHS.map((x) => ({ label: monthShort(x.id), value: monthSaved(x.id) })),
    { label: 'money saved per month' });

  // Recent transactions
  const txs = transactionsFor(m).slice(-7).reverse();
  document.getElementById('recent').innerHTML = txs.map((t) => {
    const cat = CATEGORIES.find((c) => c.name === t.cat);
    return `<li><span class="dot" style="background:${cat ? cat.color : '#999'}"></span>
      <span><span class="who">${t.name}</span><br><span class="when">${monthLabel(m)} ${t.day} · ${t.cat}</span></span>
      <span class="amt">-${money(t.amount, true)}</span></li>`;
  }).join('');

  // Budget health: worst and best categories this month
  const rows = CATEGORIES.map((c) => ({ c, actual: spendMap.get(c.name) || 0 }))
    .map((r) => ({ ...r, diff: r.c.budget - r.actual }))
    .sort((a, b) => a.diff - b.diff);
  const worst = rows.slice(0, 3), best = rows.slice(-3).reverse();
  document.getElementById('budget-health').innerHTML = `
    <table><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th><th class="num">Left</th></tr></thead>
    <tbody>${[...worst, ...best].map((r) => `<tr>
      <td><span class="badge ${r.c.kind}">${r.c.name}</span></td>
      <td class="num">${money(r.c.budget)}</td><td class="num">${money(r.actual)}</td>
      <td class="num" style="color:${r.diff >= 0 ? 'var(--moss)' : 'var(--rose)'}">${r.diff >= 0 ? '+' : ''}${money(r.diff)}</td></tr>`).join('')}
    </tbody></table>
    <p style="font-size:0.82rem;color:var(--ink-soft)">Top three rows are the categories furthest over plan this month; the bottom three have the most cushion left. Manage every category on the <a href="categories.html">Categories</a> page.</p>`;
}

monthSel.addEventListener('change', render);
document.getElementById('btn-summary').addEventListener('click', () => document.getElementById('summary').scrollIntoView({ behavior: 'smooth' }));
document.getElementById('btn-trend').addEventListener('click', (e) => {
  trendVisible = !trendVisible;
  document.getElementById('trend-card').hidden = !trendVisible;
  e.target.textContent = trendVisible ? 'Hide 12-month trend' : 'Show 12-month trend';
  if (trendVisible) document.getElementById('trend-card').scrollIntoView({ behavior: 'smooth' });
});
render();
