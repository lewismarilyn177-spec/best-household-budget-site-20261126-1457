// LedgerNest — shared page chrome: masthead, tab navigation, footer.
import { HOUSEHOLD } from './data.js';

const PAGES = [
  { href: 'index.html', label: 'Dashboard' },
  { href: 'transactions.html', label: 'Transactions' },
  { href: 'categories.html', label: 'Categories' },
  { href: 'savings.html', label: 'Savings' },
  { href: 'tips.html', label: 'Tips & Guides' },
  { href: 'about.html', label: 'How It Works' },
];

const LOGO_SVG = `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="7" fill="rgba(255,255,255,0.18)"/><path d="M6 13.2 13 6.5l7 6.7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 12.5V20h10v-7.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="11.2" y="15" width="3.6" height="5" fill="#c98a2d"/></svg>`;

export function renderChrome(active) {
  document.querySelector('#masthead').innerHTML = `
    <div class="masthead-inner">
      <div class="logo">${LOGO_SVG}LedgerNest<span class="tag">Household Budget Studio</span></div>
      <div class="household">${HOUSEHOLD.name}<br>${HOUSEHOLD.members} members · ${HOUSEHOLD.city}</div>
    </div>
    <nav class="tabs" aria-label="Main navigation">
      ${PAGES.map((p) => `<a href="${p.href}"${p.href === active ? ' class="active" aria-current="page"' : ''}>${p.label}</a>`).join('')}
    </nav>`;
  document.querySelector('#footer').innerHTML = `
    <div class="inner">
      <span>LedgerNest — a household budget studio. All figures are illustrative demo data for the Alvarez household, 2026.</span>
      <span><a href="about.html">How It Works</a> · <a href="tips.html">Tips &amp; Guides</a></span>
    </div>`;
}
