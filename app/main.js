// Japan Figures Atlas — router and controls.
// Hash routes (#/economy, #/prices …) render the matching view into #view.
// Every control is wired here and changes real content: the year selector
// swaps the GDP snapshot, the chart toggles redraw the chart, the region
// filter rebuilds the prefecture list, and the data table searches and sorts.

import { ROUTES, NAV } from './views.js';
import {
  POPULATION, PREFECTURES, ECONOMY, LABOUR, PRICES, INDICATOR_TABLE,
} from './data.js';
import { barChart, lineChart, hbarList } from './charts.js';

const REGION_OF = {
  Tokyo: 'Kanto', Kanagawa: 'Kanto', Saitama: 'Kanto', Chiba: 'Kanto',
  Osaka: 'Kansai', Aichi: 'Chubu', Fukuoka: 'Kyushu', Tottori: 'Chugoku',
};

function $(sel) { return document.querySelector(sel); }

function fmtUsdBn(v) { return `$${v.toLocaleString('en-US')}bn`; }

function renderGdpChart(kind) {
  const host = $('#gdp-chart');
  if (!host) return;
  const points = ECONOMY.gdpSeries.map((d) => ({
    label: String(d.year), value: d.value, labelValue: fmtUsdBn(d.value),
  }));
  host.innerHTML = kind === 'line'
    ? lineChart(points, { aria: 'Nominal GDP 2020 to 2024, line chart' })
    : barChart(points, { aria: 'Nominal GDP 2020 to 2024, bar chart' });
}

function renderGdpSnapshot(year) {
  const host = $('#gdp-snapshot');
  if (!host) return;
  const row = ECONOMY.gdpSeries.find((d) => d.year === Number(year));
  if (!row) { host.innerHTML = '<p class="fine">No GDP release for that year in this series.</p>'; return; }
  host.innerHTML = `<div class="stat"><div class="stat-value">${fmtUsdBn(row.value)}</div>`
    + `<div class="stat-label">Nominal GDP, ${row.year}</div>`
    + `<div class="stat-cite">IMF World Economic Outlook</div></div>`
    + `<div class="stat"><div class="stat-value">${row.year === 2024 ? '+0.1%' : '—'}</div>`
    + `<div class="stat-label">Real GDP growth, ${row.year}</div>`
    + `<div class="stat-cite">${row.year === 2024 ? 'IMF World Economic Outlook' : 'Growth shown for 2024 only; see the Economy page'}</div></div>`;
}

function renderPopChart(kind) {
  const host = $('#pop-chart');
  if (!host) return;
  const points = POPULATION.censusSeries.map((d) => ({
    label: String(d.year), value: d.value / 1e6,
    labelValue: `${(d.value / 1e6).toFixed(2)}m`, note: d.note,
  }));
  host.innerHTML = kind === 'line'
    ? lineChart(points, { aria: 'Census population 2010, 2020 and 2025, line chart' })
    : barChart(points, { min: 110, aria: 'Census population 2010, 2020 and 2025, bar chart' });
}

function renderEcoChart(kind) {
  const host = $('#eco-chart');
  if (!host) return;
  const points = ECONOMY.gdpSeries.map((d) => ({
    label: String(d.year), value: d.value, labelValue: fmtUsdBn(d.value),
  }));
  host.innerHTML = kind === 'line'
    ? lineChart(points, { aria: 'Nominal GDP 2020 to 2024, line chart' })
    : barChart(points, { aria: 'Nominal GDP 2020 to 2024, bar chart' });
}

function renderLabChart() {
  const host = $('#lab-chart');
  if (!host) return;
  host.innerHTML = lineChart(
    LABOUR.unemploymentAnnual.map((d) => ({
      label: String(d.year), value: d.value, labelValue: `${d.value.toFixed(1)}%`,
    })),
    { aria: 'Unemployment rate 2020 to 2025, line chart' },
  );
}

function renderPriceChart() {
  const host = $('#price-chart');
  if (!host) return;
  host.innerHTML = barChart(
    PRICES.latestReadings.map((d) => ({
      label: d.measure.replace('CPI, ', '').replace(' (excl. fresh food & energy)', ' (core-core)').replace(' (excl. fresh food)', ' (core)'),
      value: d.value, labelValue: `+${d.value.toFixed(1)}%`, note: d.when,
    })),
    { min: 0, aria: 'Latest inflation readings, bar chart' },
  );
}

function renderPrefList(region) {
  const host = $('#pref-list');
  if (!host) return;
  const rows = PREFECTURES
    .filter((p) => region === 'all' || REGION_OF[p.name] === region)
    .map((p) => ({
      label: `${p.name} — capital ${p.capital} (${REGION_OF[p.name]})`,
      value: p.pop2025,
      valueText: p.pop2025.toLocaleString('en-US'),
      note: p.changePct === null ? 'Change since 2020 not shown' : `${p.changePct >= 0 ? '+' : ''}${p.changePct}% since 2020`,
    }));
  host.innerHTML = rows.length
    ? hbarList(rows)
    : '<p class="fine">No prefectures in that region in this table.</p>';
}

let tableSort = { key: 'indicator', dir: 1 };

function renderIndicatorTable() {
  const body = $('#indicator-body');
  const count = $('#table-count');
  if (!body) return;
  const q = ($('#table-search')?.value || '').trim().toLowerCase();
  const rows = INDICATOR_TABLE
    .filter((r) => !q || `${r.indicator} ${r.value} ${r.year} ${r.source}`.toLowerCase().includes(q))
    .sort((a, b) => {
      const k = tableSort.key;
      return String(a[k]).localeCompare(String(b[k]), 'en', { numeric: true }) * tableSort.dir;
    });
  body.innerHTML = rows.map((r) => `<tr><td>${r.indicator}</td><td>${r.value}</td><td>${r.year}</td><td>${r.source}</td></tr>`).join('')
    || '<tr><td colspan="4">No indicators match that search.</td></tr>';
  if (count) count.textContent = `${rows.length} of ${INDICATOR_TABLE.length} indicators`;
}

function wireControls(route) {
  // Overview + economy GDP chart toggles.
  const gdpYear = $('#gdp-year');
  if (gdpYear) {
    gdpYear.value = '2024';
    renderGdpSnapshot(2024);
    renderGdpChart('bar');
    gdpYear.addEventListener('change', () => renderGdpSnapshot(gdpYear.value));
    $('#gdp-chart-bar')?.addEventListener('click', () => {
      renderGdpChart('bar');
      $('#gdp-chart-bar').classList.add('active');
      $('#gdp-chart-line').classList.remove('active');
    });
    $('#gdp-chart-line')?.addEventListener('click', () => {
      renderGdpChart('line');
      $('#gdp-chart-line').classList.add('active');
      $('#gdp-chart-bar').classList.remove('active');
    });
  }
  if (route === '/population') {
    renderPopChart('bar');
    $('#pop-chart-bar')?.addEventListener('click', () => {
      renderPopChart('bar');
      $('#pop-chart-bar').classList.add('active');
      $('#pop-chart-line').classList.remove('active');
    });
    $('#pop-chart-line')?.addEventListener('click', () => {
      renderPopChart('line');
      $('#pop-chart-line').classList.add('active');
      $('#pop-chart-bar').classList.remove('active');
    });
  }
  if (route === '/economy') {
    renderEcoChart('bar');
    $('#eco-chart-bar')?.addEventListener('click', () => {
      renderEcoChart('bar');
      $('#eco-chart-bar').classList.add('active');
      $('#eco-chart-line').classList.remove('active');
    });
    $('#eco-chart-line')?.addEventListener('click', () => {
      renderEcoChart('line');
      $('#eco-chart-line').classList.add('active');
      $('#eco-chart-bar').classList.remove('active');
    });
  }
  if (route === '/labour') renderLabChart();
  if (route === '/prices') renderPriceChart();
  const regionFilter = $('#region-filter');
  if (regionFilter) {
    renderPrefList('all');
    regionFilter.addEventListener('change', () => renderPrefList(regionFilter.value));
  }
  if (route === '/tables') {
    renderIndicatorTable();
    $('#table-search')?.addEventListener('input', renderIndicatorTable);
    document.querySelectorAll('#indicator-table [data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (tableSort.key === key) tableSort.dir *= -1;
        else tableSort = { key, dir: 1 };
        renderIndicatorTable();
      });
    });
  }
}

function render() {
  const hash = window.location.hash || '#/';
  const route = hash.replace(/^#/, '') || '/';
  const view = ROUTES[route] || ROUTES['/'];
  const main = $('#view');
  main.innerHTML = view();
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === `#${route}`);
  });
  document.title = `Japan Figures Atlas — ${route === '/' ? 'Overview' : route.slice(1).replace(/^\w/, (c) => c.toUpperCase())}`;
  wireControls(route);
  window.scrollTo(0, 0);
}

function buildNav() {
  const nav = $('#nav');
  if (nav) nav.innerHTML = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
}

buildNav();
window.addEventListener('hashchange', render);
render();
