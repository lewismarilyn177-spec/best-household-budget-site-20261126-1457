// LedgerNest — number and date formatting helpers shared by every page.
export function money(n, cents = false) {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(Math.round(n * (cents ? 100 : 1)) / (cents ? 100 : 1));
  return sign + '$' + abs.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
}

export function pct(n) {
  return Math.round(n * 100) + '%';
}

export function monthLabel(monthId) {
  const m = { '01': 'January', '02': 'February', '03': 'March', '04': 'April', '05': 'May', '06': 'June', '07': 'July', '08': 'August', '09': 'September', '10': 'October', '11': 'November', '12': 'December' };
  return `${m[monthId.slice(5)]} ${monthId.slice(0, 4)}`;
}

export function monthShort(monthId) {
  const m = { '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun', '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec' };
  return m[monthId.slice(5)];
}

export function qs(name) {
  return new URLSearchParams(location.search).get(name);
}

// Shared month <select> builder; pages call it with the element to fill.
export function fillMonthSelect(sel, months, chosen) {
  sel.innerHTML = '';
  for (const m of months) {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = monthLabel(m.id);
    if (m.id === chosen) opt.selected = true;
    sel.appendChild(opt);
  }
}
