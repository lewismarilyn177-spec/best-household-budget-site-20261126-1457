// LedgerNest — savings page: monthly savings chart, goal progress bars and a
// compound-growth what-if planner driven by three sliders.
import { MONTHS, GOALS, monthSaved, CATEGORIES } from './data.js';
import { money, monthShort } from './format.js';
import { lineChart } from './charts.js';
import { renderChrome } from './ui.js';

renderChrome('savings.html');

const extra = document.getElementById('extra');
const rateY = document.getElementById('yield');
const years = document.getElementById('years');

function renderStatic() {
  const byMonth = MONTHS.map((m) => ({ id: m.id, saved: monthSaved(m.id) }));
  const total = byMonth.reduce((s, r) => s + r.saved, 0);
  document.getElementById('saved-total').textContent = money(total);
  document.getElementById('saved-note').textContent = `an average of ${money(total / byMonth.length)} per month`;
  const funded = GOALS.reduce((s, g) => s + g.saved, 0);
  const target = GOALS.reduce((s, g) => s + g.target, 0);
  document.getElementById('goals-funded').textContent = Math.round((funded / target) * 100) + '%';
  // Essential monthly expenses ≈ fixed + variable categories minus lifestyle.
  const essentials = CATEGORIES.filter((c) => c.kind !== 'lifestyle').reduce((s, c) => s + c.budget, 0);
  const months = Math.round(GOALS[0].saved / essentials);
  document.getElementById('efund').textContent = months + ' months';
  document.getElementById('efund-note').textContent = `covered — target 5 · ${money(GOALS[0].saved)} of ${money(GOALS[0].target)}`;
  lineChart(document.getElementById('trend'), byMonth.map((r) => ({ label: monthShort(r.id), value: r.saved })), { label: 'savings per month' });

  document.getElementById('goals').innerHTML = GOALS.map((g) => {
    const share = Math.min(100, (g.saved / g.target) * 100);
    return `<div class="goal">
      <div class="head"><span>${g.name}</span><span>${money(g.saved)} / ${money(g.target)}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${share}%;background:var(--moss)"></div></div>
      <div class="note">${share.toFixed(0)}% funded — ${g.note} · ${money(g.target - g.saved)} to go</div>
    </div>`;
  }).join('');
}

function project() {
  const n = Number(years.value);
  const r = Number(rateY.value) / 100 / 12;
  const p = Number(extra.value);
  const avg = byMonthAvg();
  const monthly = avg + p;
  let bal = 9800, contribs = 0;
  for (let i = 0; i < n * 12; i++) { bal = bal * (1 + r) + monthly; contribs += monthly; }
  document.getElementById('projection').innerHTML =
    `Saving <b>${money(monthly)}</b> per month for <b>${n} year${n > 1 ? 's' : ''}</b> at <b>${rateY.value}%</b> a year grows the fund to <b style="color:var(--plum)">${money(bal)}</b> — ${money(contribs)} you put in and ${money(bal - contribs)} growth.`;
  document.getElementById('extra-val').textContent = '$' + p;
  document.getElementById('yield-val').textContent = rateY.value + '%';
  document.getElementById('years-val').textContent = n;
}

let avgCache = null;
function byMonthAvg() {
  if (!avgCache) avgCache = MONTHS.reduce((s, m) => s + monthSaved(m.id), 0) / MONTHS.length;
  return Math.round(avgCache);
}

for (const el of [extra, rateY, years]) el.addEventListener('input', project);
renderStatic();
project();
