// Japan Figures Atlas — chart builders.
// Every chart is drawn as inline SVG from the figures in data.js. No
// library, no canvas, no network: the same markup renders on desktop and
// on a phone, and the values are printed beside the marks so a chart is
// still readable if its shapes are not.

const INK = '#1c2433';
const MUTED = '#5c6675';
const RED = '#b5342a';
const INDIGO = '#1f3a5f';
const TEAL = '#2a7a6b';
const AMBER = '#c07f1a';
const GRID = '#d8d2c4';
const PALETTE = [INDIGO, RED, TEAL, AMBER, '#6b4a8a', '#3f6d9e'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(n) {
  return Number(n).toLocaleString('en-US');
}

// A vertical bar chart. points: [{label, value, note?}]. values are shown
// above each bar; the axis is a plain 0 baseline with gridlines.
export function barChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 300;
  const padL = 58;
  const padR = 12;
  const padT = 38;
  const padB = 34;
  const max = Math.max(...points.map((p) => p.value)) * 1.16;
  const min = opts.min ?? 0;
  const span = max - min;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const slot = iw / points.length;
  const bw = Math.min(64, slot * 0.58);
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    const gy = y(v);
    g += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(Math.round(v))}</text>`;
  }
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const color = PALETTE[i % PALETTE.length];
    g += `<rect x="${cx - bw / 2}" y="${y(p.value)}" width="${bw}" height="${padT + ih - y(p.value)}" rx="3" fill="${color}"/>`
      + `<text x="${cx}" y="${y(p.value) - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(p.labelValue ?? fmt(p.value))}</text>`
      + `<text x="${cx}" y="${h - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(p.label)}</text>`;
    if (p.note) {
      g += `<text x="${cx}" y="${h - 26}" text-anchor="middle" font-size="10" fill="${MUTED}">${esc(p.note)}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Bar chart')}" class="chart">${g}</svg>`;
}

// A line chart with dots and value labels. points: [{label, value}].
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 300;
  const padL = 58;
  const padR = 24;
  const padT = 38;
  const padB = 34;
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (max - min < 1) { max += 0.5; min -= 0.5; }
  min -= (max - min) * 0.15;
  max += (max - min) * 0.15;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const x = (i) => padL + (iw * i) / (points.length - 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const gy = y(v);
    g += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${v.toFixed(1)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  g += `<path d="${path}" fill="none" stroke="${INDIGO}" stroke-width="3" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    g += `<circle cx="${x(i)}" cy="${y(p.value)}" r="5" fill="#fff" stroke="${RED}" stroke-width="2.5"/>`
      + `<text x="${x(i)}" y="${y(p.value) - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(p.labelValue ?? p.value)}</text>`
      + `<text x="${x(i)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Line chart')}" class="chart">${g}</svg>`;
}

// A donut chart with a centre label and a legend printed beside it.
// slices: [{name, value, color?}]. Values are percentages that sum to ~100.
export function donutChart(slices, opts = {}) {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = 88;
  const inner = 58;
  const total = slices.reduce((a, s) => a + s.value, 0);
  let angle = -Math.PI / 2;
  let g = '';
  slices.forEach((s, i) => {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    const color = s.color || PALETTE[i % PALETTE.length];
    g += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${color}"/>`;
  });
  const legend = slices.map((s, i) => {
    const color = s.color || PALETTE[i % PALETTE.length];
    return `<li><span class="swatch" style="background:${color}"></span>${esc(s.name)} — <strong>${s.value}%</strong></li>`;
  }).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.aria || 'Donut chart')}" class="donut">`
    + g
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${esc(opts.centre || '')}</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(opts.centreSub || '')}</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}

// Horizontal bars for ranked lists (prefectures, cities): the longest bar
// is the largest value, each row prints its number.
export function hbarList(rows, opts = {}) {
  const max = Math.max(...rows.map((r) => r.value));
  return `<ul class="hbars">${rows.map((r) => {
    const pct = (r.value / max) * 100;
    return `<li><span class="hbar-label">${esc(r.label)}</span>`
      + `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%"></span></span>`
      + `<span class="hbar-value">${esc(r.valueText)}</span>`
      + (r.note ? `<span class="hbar-note">${esc(r.note)}</span>` : '')
      + `</li>`;
  }).join('')}</ul>`;
}
