// LedgerNest — hand-rolled SVG charts (bar, donut, line). No framework, no
// external library: every renderer takes a container element and plain data.
const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

// One tooltip div per page, shared by all charts.
let tipDiv = null;
function tip() {
  if (!tipDiv) {
    tipDiv = document.createElement('div');
    tipDiv.className = 'chart-tip';
    document.body.appendChild(tipDiv);
  }
  return tipDiv;
}

function attachTip(node, text, evt) {
  const t = tip();
  t.textContent = text;
  t.style.left = evt.clientX + 'px';
  t.style.top = evt.clientY + 'px';
  t.style.opacity = 1;
}
function hideTip() { if (tipDiv) tipDiv.style.opacity = 0; }

// Grouped vertical bars: series = [{label, color, values:[n per group]}]
export function barChart(container, groups, series, opts = {}) {
  const W = opts.width || 560, H = opts.height || 260;
  const pad = { l: 44, r: 8, t: 10, b: 34 };
  const max = Math.max(1, ...series.flatMap((s) => s.values)) * 1.12;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': opts.label || 'bar chart' });
  const bw = (W - pad.l - pad.r) / groups.length;
  const sw = (bw * 0.62) / series.length;
  // gridlines
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + ((H - pad.t - pad.b) * i) / 4;
    svg.appendChild(el('line', { x1: pad.l, x2: W - pad.r, y1: y, y2: y, stroke: '#efe9dc', 'stroke-width': 1 }));
    const lbl = el('text', { x: pad.l - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 9, fill: '#6d6a78' });
    lbl.textContent = '$' + Math.round((max * (4 - i)) / 4 / 100) / 10 + 'k';
    svg.appendChild(lbl);
  }
  groups.forEach((g, gi) => {
    series.forEach((s, si) => {
      const v = s.values[gi];
      const h = ((H - pad.t - pad.b) * v) / max;
      const x = pad.l + bw * gi + bw * 0.19 + si * sw;
      const rect = el('rect', { x, y: H - pad.b - h, width: sw - 2, height: Math.max(h, 1), rx: 3, fill: s.color });
      rect.addEventListener('mousemove', (e) => attachTip(rect, `${g} · ${s.label}: $${Math.round(v).toLocaleString()}`, e));
      rect.addEventListener('mouseleave', hideTip);
      svg.appendChild(rect);
    });
    const lbl = el('text', { x: pad.l + bw * gi + bw / 2, y: H - pad.b + 16, 'text-anchor': 'middle', 'font-size': 10, fill: '#6d6a78' });
    lbl.textContent = g;
    svg.appendChild(lbl);
  });
  container.replaceChildren(svg);
}

// Donut: data = [{label, value, color}]; center shows the sum.
export function donutChart(container, data, centerLabel, opts = {}) {
  const W = 260, H = 260, cx = 130, cy = 130, r = 92, stroke = 34;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'donut chart' });
  let acc = 0;
  for (const d of data) {
    const frac = d.value / total;
    const circ = el('circle', { cx, cy, r, fill: 'none', stroke: d.color, 'stroke-width': stroke,
      'stroke-dasharray': `${frac * 2 * Math.PI * r} ${2 * Math.PI * r}`,
      'stroke-dashoffset': -acc * 2 * Math.PI * r, transform: `rotate(-90 ${cx} ${cy})` });
    circ.addEventListener('mousemove', (e) => attachTip(circ, `${d.label}: $${Math.round(d.value).toLocaleString()} (${Math.round(frac * 100)}%)`, e));
    circ.addEventListener('mouseleave', hideTip);
    svg.appendChild(circ);
    acc += frac;
  }
  const mid = el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: '#2b2a33' });
  mid.textContent = '$' + Math.round(total).toLocaleString();
  const sub = el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 10, fill: '#6d6a78' });
  sub.textContent = centerLabel || 'total';
  svg.appendChild(mid); svg.appendChild(sub);
  container.replaceChildren(svg);
}

// Line chart with area fill: points = [{label, value}]
export function lineChart(container, points, opts = {}) {
  const W = opts.width || 560, H = opts.height || 240;
  const pad = { l: 44, r: 10, t: 12, b: 26 };
  const vals = points.map((p) => p.value);
  const min = Math.min(0, ...vals);
  const max = Math.max(1, ...vals) * 1.1;
  const X = (i) => pad.l + ((W - pad.l - pad.r) * i) / Math.max(1, points.length - 1);
  const Y = (v) => H - pad.b - ((H - pad.t - pad.b) * (v - min)) / (max - min);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': opts.label || 'line chart' });
  for (let i = 0; i <= 3; i++) {
    const y = pad.t + ((H - pad.t - pad.b) * i) / 3;
    svg.appendChild(el('line', { x1: pad.l, x2: W - pad.r, y1: y, y2: y, stroke: '#efe9dc' }));
    const lbl = el('text', { x: pad.l - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 9, fill: '#6d6a78' });
    lbl.textContent = '$' + Math.round(((max - (max * i) / 3)) / 100) / 10 + 'k';
    svg.appendChild(lbl);
  }
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.value).toFixed(1)}`).join(' ');
  const area = el('path', { d: `${path} L${X(points.length - 1)},${H - pad.b} L${X(0)},${H - pad.b} Z`, fill: '#5d4a8a', opacity: 0.12 });
  const line = el('path', { d: path, fill: 'none', stroke: '#5d4a8a', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  svg.appendChild(area); svg.appendChild(line);
  points.forEach((p, i) => {
    const c = el('circle', { cx: X(i), cy: Y(p.value), r: 4, fill: '#5d4a8a' });
    c.addEventListener('mousemove', (e) => attachTip(c, `${p.label}: $${Math.round(p.value).toLocaleString()}`, e));
    c.addEventListener('mouseleave', hideTip);
    svg.appendChild(c);
    if (i % 2 === 0 || points.length <= 6) {
      const lbl = el('text', { x: X(i), y: H - pad.b + 16, 'text-anchor': 'middle', 'font-size': 9, fill: '#6d6a78' });
      lbl.textContent = p.label;
      svg.appendChild(lbl);
    }
  });
  container.replaceChildren(svg);
}

// Legend builder used beside the donut.
export function legend(container, items) {
  container.innerHTML = items.map((it) => `<span><span class="sw" style="background:${it.color}"></span>${it.label}</span>`).join('');
}
