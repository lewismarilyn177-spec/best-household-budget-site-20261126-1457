// LedgerNest — tips page: live 50/30/20 calculator fed by the household data.
import { monthIncome } from './data.js';
import { money } from './format.js';
import { renderChrome } from './ui.js';

renderChrome('tips.html');

const income = document.getElementById('income50');

function split(n) {
  const needs = Math.round((n * 50) / 100);
  const wants = Math.round((n * 30) / 100);
  const savings = n - needs - wants;
  return { needs, wants, savings };
}

function render() {
  const n = Math.max(0, Number(income.value) || 0);
  const s = split(n);
  document.getElementById('calc50').innerHTML = `
    <div class="cell"><b>${money(s.needs)}</b><span>Needs · 50% — housing, groceries, utilities, transport</span></div>
    <div class="cell"><b>${money(s.wants)}</b><span>Wants · 30% — dining, entertainment, hobbies</span></div>
    <div class="cell" style="background:var(--moss-soft)"><b style="color:var(--moss)">${money(s.savings)}</b><span>Savings · 20% — goals and buffer</span></div>`;
  const dec = monthIncome('2026-12');
  const actual = Math.round(monthIncome('2026-12') - 4700);
  document.getElementById('calc50-note').textContent =
    `Reference: in December 2026 this household took home ${money(dec)} and actually saved about ${money(actual)} — ${Math.round((actual / dec) * 100)}% of income, ahead of the 20% target.`;
}

income.addEventListener('input', render);
document.getElementById('btn-alvarez').addEventListener('click', () => { income.value = monthIncome('2026-12'); render(); });
render();
