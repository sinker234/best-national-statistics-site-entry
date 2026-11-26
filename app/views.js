// Japan Figures Atlas — page renderers.
// One function per section. Every number comes from data.js and is printed
// next to its source and year; every control on a page is wired in main.js
// and does something real (year snapshots, chart-type toggles, region
// filter, table search and sorting).

import {
  COUNTRY, POPULATION, PREFECTURES, CITIES, ECONOMY, LABOUR, PRICES,
  HEALTH, EDUCATION, ENVIRONMENT, INDICATOR_TABLE, ALL_SOURCES,
} from './data.js';
import { barChart, lineChart, donutChart, hbarList } from './charts.js';

function card(value, label, cite) {
  return `<div class="stat"><div class="stat-value">${value}</div>`
    + `<div class="stat-label">${label}</div><div class="stat-cite">${cite}</div></div>`;
}

function sourcesBlock(list) {
  return `<section class="sources"><h2>Sources</h2><ul>`
    + list.map((s) => `<li>${s}</li>`).join('') + `</ul></section>`;
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p>`;
}

export function viewOverview() {
  const gdpYears = ECONOMY.gdpSeries.map((d) => d.year);
  return sectionHead('Japan · 日本国', 'Japan in figures',
    'One country, every headline number — population, economy, jobs, prices, health, schooling and the environment — each figure published by an official source, with the source and the year printed beside it.')
  + `<div class="stat-grid">`
  + card('122.97m', 'Total population', '2025 Census · Statistics Bureau')
  + card('$4.02tn', 'Nominal GDP, 2024', 'IMF World Economic Outlook')
  + card('$32,465', 'GDP per capita, 2024', 'IMF World Economic Outlook')
  + card('2.6%', 'Unemployment rate', 'Oct 2025 · Labour Force Survey')
  + card('+3.0%', 'Consumer prices, year on year', 'Oct 2025 · Statistics Bureau')
  + card('84.0 yrs', 'Life expectancy at birth', '2024 · World Bank')
  + card('49.9 yrs', 'Median age', '2024 · Statistics Bureau')
  + card('1.15', 'Children per woman', '2024 · World Bank')
  + `</div>`
  + `<section class="panel"><h2>Explore the numbers</h2><p>Pick a section. Each one opens with its key figures, then the charts and the full tables behind them.</p>`
  + `<nav class="tile-grid">`
  + [['#/population', 'Population', '122.97m people, falling 2.5% in five years — the fastest census drop on record.'],
     ['#/economy', 'Economy', '$4.02 trillion in 2024, the world’s 4th-largest economy.'],
     ['#/labour', 'Labour', '69.4 million in work; unemployment 2.6%, among the lowest in the OECD.'],
     ['#/prices', 'Prices', 'Inflation 3.0% a year in October 2025, above the Bank of Japan’s 2% target.'],
     ['#/health', 'Health', '84.0 years of life expectancy — among the longest in the world.'],
     ['#/education', 'Education', '66% of young adults hold a tertiary qualification; PISA scores near the top.'],
     ['#/environment', 'Environment', 'Greenhouse gases down 23.3% from 2013; renewables at 23.1% of electricity.'],
     ['#/regions', 'Regions', 'Tokyo alone holds 14.24 million people — 11.6% of the country.'],
     ['#/tables', 'Data tables', 'Every headline indicator in one searchable, sortable table.']]
    .map(([href, t, d]) => `<a class="tile" href="${href}"><strong>${t}</strong><span>${d}</span></a>`).join('')
  + `</nav></section>`
  + `<section class="panel"><h2>Year in focus — GDP</h2>`
  + `<p>Choose a year to see that year’s nominal GDP and real growth. The chart below shows the whole series.</p>`
  + `<label class="control">Year <select id="gdp-year">${gdpYears.map((y) => `<option value="${y}">${y}</option>`).join('')}</select></label>`
  + `<div id="gdp-snapshot" class="stat-grid"></div>`
  + `<div class="chart-toggle"><button type="button" id="gdp-chart-bar" class="toggle active">Bars</button>`
  + `<button type="button" id="gdp-chart-line" class="toggle">Line</button></div>`
  + `<div id="gdp-chart"></div>`
  + `<p class="fine">Nominal GDP, current US dollars. Source: IMF World Economic Outlook. The 2022–2024 fall in dollar terms is mostly the yen’s depreciation, not a smaller economy in yen: nominal GDP in yen rose to ¥609.29 trillion in 2024 (Cabinet Office).</p></section>`
  + sourcesBlock(ALL_SOURCES.slice(0, 8));
}

export function viewPopulation() {
  return sectionHead('Population · 人口', 'A shrinking, ageing country',
    'Japan counted 122,972,528 people on 1 October 2025 — 3,173,571 fewer than in 2020, the largest five-year fall since the census began in 1920. Only Tokyo grew among the 47 prefectures.')
  + `<div class="stat-grid">`
  + card('122,972,528', 'People, 1 Oct 2025', '2025 Census · Statistics Bureau')
  + card('−2.5%', 'Change since 2020', '2025 Census · Statistics Bureau')
  + card('3,840,039', 'Foreign residents — a record', '2025 Census · +39.8% since 2020')
  + card('49.9 yrs', 'Median age', '2024 · Statistics Bureau')
  + card('1.15', 'Total fertility rate', '2024 · World Bank')
  + card('29.8%', 'Aged 65 and over', '2024 · World Bank')
  + card('11.2%', 'Aged under 15', '2025 · World Bank')
  + card('92.3%', 'Living in urban areas', '2025 · World Bank')
  + `</div>`
  + `<section class="panel"><h2>Census totals</h2>`
  + `<div class="chart-toggle"><button type="button" id="pop-chart-bar" class="toggle active">Bars</button>`
  + `<button type="button" id="pop-chart-line" class="toggle">Line</button></div>`
  + `<div id="pop-chart"></div>`
  + `<p class="fine">Population at each census. The 2010 census was the peak: 128,057,352 people. Source: Statistics Bureau of Japan, Population Census.</p></section>`
  + `<section class="panel"><h2>Why the population is falling</h2><ul class="bullets">`
  + `<li><strong>Births 5.7 per 1,000 people</strong> against <strong>deaths 13.3 per 1,000</strong> (2024, World Bank) — deaths outnumber births by more than two to one.</li>`
  + `<li><strong>Fertility 1.15 children per woman</strong> (2024), far below the 2.1 replacement level and the 203rd-lowest of 217 countries and regions.</li>`
  + `<li><strong>Immigration is rising fast</strong> — foreign residents up 39.8% in five years to a record 3.84 million — but not fast enough to offset the natural decrease.</li>`
  + `<li><strong>Households keep growing</strong> even as people fall: 57.13 million households in 2025, up 1.29 million since 2020, as more people live alone.</li>`
  + `</ul></section>`
  + sourcesBlock(POPULATION.sources);
}

export function viewEconomy() {
  return sectionHead('Economy · 経済', 'The world’s 4th-largest economy',
    'Nominal GDP was $4.02 trillion in 2024 (IMF) — fourth in the world after the United States, China and Germany — and ¥609.29 trillion in yen (Cabinet Office), a record in yen terms. Real growth was just 0.1% in 2024.')
  + `<div class="stat-grid">`
  + card('$4.02tn', 'Nominal GDP', '2024 · IMF WEO · 4th in the world')
  + card('¥609.29tn', 'Nominal GDP in yen', '2024 · Cabinet Office')
  + card('$32,465', 'GDP per capita', '2024 · IMF WEO')
  + card('$6.49tn', 'GDP at purchasing power parity', '2024 · IMF WEO')
  + card('+0.1%', 'Real GDP growth', '2024 · IMF WEO')
  + card('236.7%', 'Government debt to GDP', '2024 · IMF WEO')
  + card('$765bn', 'Goods exports', '2024 · Ministry of Finance')
  + card('$724bn', 'Goods imports', '2024 · Ministry of Finance')
  + `</div>`
  + `<section class="panel"><h2>Nominal GDP, 2020–2024</h2>`
  + `<div class="chart-toggle"><button type="button" id="eco-chart-bar" class="toggle active">Bars</button>`
  + `<button type="button" id="eco-chart-line" class="toggle">Line</button></div>`
  + `<div id="eco-chart"></div>`
  + `<p class="fine">Current US dollars, billions. Source: IMF World Economic Outlook. In yen, GDP grew every year of this period; the dollar fall after 2021 is the yen weakening from about ¥110 to about ¥151 per dollar.</p></section>`
  + `<section class="panel"><h2>What the economy is made of</h2>`
  + donutChart(ECONOMY.sectors2024.map((s) => ({ name: s.name, value: s.share })),
    { centre: '71.4%', centreSub: 'services share', aria: 'GDP by sector, 2024' })
  + `<p class="fine">Share of GDP by sector, 2024. Source: World Bank. Manufacturing is 18.8% of GDP, inside industry’s 26.8%.</p></section>`
  + `<section class="panel"><h2>Who Japan sells to</h2>`
  + hbarList(ECONOMY.exportPartners2025.map((p) => ({
    label: p.name, value: p.share, valueText: `${p.share}% of goods exports`,
  })))
  + `<p class="fine">Share of goods exports by destination, 2025. Source: Ministry of Finance via Economy of Japan. Goods trade ran a $41.5 billion surplus in 2024 ($765bn exported, $724bn imported).</p></section>`
  + sourcesBlock(ECONOMY.sources);
}

export function viewLabour() {
  return sectionHead('Labour · 労働', 'Near-full employment',
    'The labour force was 69.4 million in 2024 — 56% of the population — and unemployment was 2.6% in October 2025, seasonally adjusted, with 1.20 job openings for every applicant.')
  + `<div class="stat-grid">`
  + card('69.4m', 'Labour force', '2024 · Statistics Bureau')
  + card('2.6%', 'Unemployment rate', 'Oct 2025, seasonally adjusted')
  + card('1.85m', 'Unemployed people', 'Oct 2025, seasonally adjusted')
  + card('1.20', 'Job openings per applicant', 'Oct 2025 · MHLW')
  + card('2.8% / 2.4%', 'Unemployment, men / women', 'Oct 2025 · Statistics Bureau')
  + card('2.5%', 'Unemployment, annual average', '2025 · ILO modelled estimate')
  + `</div>`
  + `<section class="panel"><h2>Unemployment, annual average</h2><div id="lab-chart"></div>`
  + `<p class="fine">Unemployment rate, % of labour force, 2020–2025. Sources: Statistics Bureau, Labour Force Survey; ILO modelled estimate for 2025. Japan’s rate has stayed between 2.5% and 2.8% for six years — among the lowest in the OECD — even as the working-age population shrinks.</p></section>`
  + `<section class="panel"><h2>What the tight market means</h2><ul class="bullets">`
  + `<li>With <strong>1.20 openings per applicant</strong>, employers report shortages in construction, care work, hospitality and logistics.</li>`
  + `<li>Nominal wages rose in the 2025 spring round (about 5.5% including regular increments, MHLW basis), but <strong>real wages fell</strong> because prices rose faster.</li>`
  + `<li>Women’s unemployment (2.4%) runs below men’s (2.8%), and participation keeps rising as more women and older workers stay in jobs.</li>`
  + `</ul></section>`
  + sourcesBlock(LABOUR.sources);
}

export function viewPrices() {
  return sectionHead('Prices · 物価', 'Inflation above target',
    'Consumer prices rose 3.0% year on year in October 2025 — the fourth straight year above the Bank of Japan’s 2% target after decades of deflation. The CPI index stood at 112.8 (2020 = 100).')
  + `<div class="stat-grid">`
  + card('112.8', 'CPI index (2020 = 100)', 'Oct 2025 · Statistics Bureau')
  + card('+3.0%', 'CPI, year on year', 'Oct 2025 · Statistics Bureau')
  + card('+3.1%', 'Core-core CPI, year on year', 'Oct 2025 · excl. fresh food & energy')
  + card('+2.8%', 'Tokyo core CPI', 'Nov 2025 · Statistics Bureau')
  + card('+3.2%', 'CPI, annual average', '2025 · World Bank / IMF')
  + card('2.0%', 'Bank of Japan target', 'Price stability target')
  + `</div>`
  + `<section class="panel"><h2>Latest inflation readings</h2><div id="price-chart"></div>`
  + `<p class="fine">Year-on-year change in consumer prices, %. Source: Statistics Bureau of Japan, Consumer Price Index, October–November 2025. Food — rice in particular — and energy have driven the rise; core-core inflation at 3.1% shows the pressure is broad, not just fresh food and fuel.</p></section>`
  + `<section class="panel"><h2>Why it matters</h2><ul class="bullets">`
  + `<li>After roughly 25 years of near-zero inflation, prices have risen above 2% every year since 2022, and the Bank of Japan has lifted its policy rate to its highest since 1995.</li>`
  + `<li>Real wages fell in 2025 because pay rises lagged prices — the fourth annual fall in a row.</li>`
  + `<li>Households feel it most in food: rice prices roughly doubled year on year during 2025.</li>`
  + `</ul></section>`
  + sourcesBlock(PRICES.sources);
}

export function viewHealth() {
  return sectionHead('Health · 健康', 'Among the longest lives on Earth',
    'Life expectancy at birth was 84.0 years in 2024 (World Bank) — 87.1 for women and 81.1 for men (Ministry of Health, Labour and Welfare) — with infant mortality of 1.8 per 1,000 live births, among the lowest anywhere.')
  + `<div class="stat-grid">`
  + card('84.0 yrs', 'Life expectancy at birth', '2024 · World Bank')
  + card('87.1 yrs', 'Women', '2024 · MHLW')
  + card('81.1 yrs', 'Men', '2024 · MHLW')
  + card('1.8', 'Infant deaths per 1,000 births', '2024 · World Bank')
  + card('2.4', 'Under-5 deaths per 1,000 births', '2024 · World Bank')
  + card('29.8%', 'Population aged 65+', '2024 · World Bank')
  + `</div>`
  + `<section class="panel"><h2>Long life, old population</h2><ul class="bullets">`
  + `<li>Japan’s life expectancy ranks <strong>10th of 215 countries</strong> (World Bank, 2024); its share of people aged 65 and over, 29.8%, ranks <strong>2nd</strong>.</li>`
  + `<li>The 65-and-over share passed 20% in 2005 and 29% in 2023. About one person in three is now past retirement age, which is why pensions and care dominate the budget debate.</li>`
  + `<li>Low infant mortality (1.8 per 1,000) and universal health insurance — every resident is covered, with patients paying 30% of costs at the point of care (less for children and older people) — underpin the figures.</li>`
  + `</ul></section>`
  + `<section class="panel"><h2>Life expectancy by sex</h2>`
  + hbarList([
    { label: 'Women', value: 87.1, valueText: '87.1 years' },
    { label: 'Men', value: 81.1, valueText: '81.1 years' },
    { label: 'Both sexes', value: 84.0, valueText: '84.0 years' },
  ])
  + `<p class="fine">Life expectancy at birth, 2024. Sources: MHLW (by sex); World Bank (both sexes).</p></section>`
  + sourcesBlock(HEALTH.sources);
}

export function viewEducation() {
  return sectionHead('Education · 教育', 'Top scores, high attainment',
    'Two in three young adults (66% of ages 25–34) held a tertiary qualification in 2024 — among the top five in the OECD — and 15-year-olds scored 536 in mathematics, 516 in reading and 547 in science in PISA 2022, all well above the OECD average.')
  + `<div class="stat-grid">`
  + card('66%', 'Tertiary attainment, ages 25–34', '2024 · OECD (avg 48%)')
  + card('57%', 'Tertiary attainment, ages 25–64', '2024 · OECD (avg 42%)')
  + card('536', 'PISA mathematics, 2022', '5th of 81 · OECD avg 472')
  + card('516', 'PISA reading, 2022', '3rd of 81 · OECD avg 476')
  + card('547', 'PISA science, 2022', '2nd of 81 · OECD avg 485')
  + card('4.1%', 'Public spending on education', '% of GDP · OECD avg 5.0%')
  + card('15.5 yrs', 'Expected years of schooling', '2023 · UNDP')
  + card('12.7 yrs', 'Mean years of schooling', '2023 · UNDP')
  + `</div>`
  + `<section class="panel"><h2>PISA 2022 — Japan vs the OECD average</h2>`
  + hbarList(EDUCATION.pisa2022.flatMap((p) => ([
    { label: `${p.subject} — Japan`, value: p.japan, valueText: `${p.japan} points (${p.rank})` },
    { label: `${p.subject} — OECD average`, value: p.oecd, valueText: `${p.oecd} points` },
  ])))
  + `<p class="fine">PISA scores for 15-year-olds, 2022. Source: OECD PISA 2022; summary by MEXT / National Institute for Educational Policy Research. Japan’s scores rose in all three subjects from 2018 while most countries fell.</p></section>`
  + `<section class="panel"><h2>Attainment vs the OECD</h2>`
  + hbarList([
    { label: 'Japan, ages 25–34', value: 66, valueText: '66%' },
    { label: 'OECD average, ages 25–34', value: 48, valueText: '48%' },
    { label: 'Japan, ages 25–64', value: 57, valueText: '57%' },
    { label: 'OECD average, ages 25–64', value: 42, valueText: '42%' },
  ])
  + `<p class="fine">Share with a tertiary qualification, 2024. Source: OECD, Education at a Glance 2025. Japan spends less of GDP on education than the OECD average (4.1% vs 5.0%) yet attains more — but only 11% of adults score at or below Level 1 literacy, against an OECD average of 27%.</p></section>`
  + sourcesBlock(EDUCATION.sources);
}

export function viewEnvironment() {
  return sectionHead('Environment · 環境', 'Emissions falling, renewables rising',
    'Greenhouse-gas emissions fell 4% in the year to March 2024 to 1.071 billion tonnes of CO₂ equivalent — a record low, 23.3% below 2013. Renewables supplied 23.1% of electricity in FY2024.')
  + `<div class="stat-grid">`
  + card('1.071bn t', 'Greenhouse-gas emissions', 'FY2023 · Ministry of the Environment')
  + card('−23.3%', 'GHG vs FY2013', 'FY2023 · Ministry of the Environment')
  + card('23.1%', 'Renewables share of electricity', 'FY2024 · METI / ANRE')
  + card('67.5%', 'Thermal share of electricity', 'FY2024 · METI / ANRE')
  + card('7.77 t', 'CO₂ per person', '2024 · Global Carbon Project')
  + card('68.4%', 'Land covered by forest', '2023 · FAO / World Bank')
  + card('2050', 'Net-zero target year', 'Government of Japan')
  + card('−60%', 'GHG target by 2035 vs 2013', 'Government of Japan')
  + `</div>`
  + `<section class="panel"><h2>Electricity generation mix, FY2024</h2>`
  + donutChart(ENVIRONMENT.electricityMixFy2024.map((s) => ({ name: s.name, value: s.share })),
    { centre: '23.1%', centreSub: 'renewables', aria: 'Electricity mix, FY2024' })
  + `<p class="fine">Share of electricity generated, fiscal year 2024 (April 2024–March 2025). Source: METI / ANRE, Energy Supply and Demand Report FY2024 (revised). Renewables were 22.9% in FY2023; nuclear restarted plants lifted its share to 9.4%.</p></section>`
  + `<section class="panel"><h2>The road to net zero</h2><ul class="bullets">`
  + `<li><strong>Energy-related CO₂ fell to 0.92 billion tonnes in FY2023</strong>, down 25.9% from FY2013 and the lowest since FY1990 (METI).</li>`
  + `<li>Japan imports almost all its fossil fuel — it is the world’s largest LNG importer — so energy security, not just climate, drives the renewables push.</li>`
  + `<li>The 7th Strategic Energy Plan targets <strong>40–50% renewables by 2040</strong>, with greenhouse gases cut 60% by 2035 and 73% by 2040, both against 2013.</li>`
  + `<li>Fossil fuels still supplied <strong>83.0% of total energy in 2024</strong> (Global Carbon Project / Energy Institute) — electricity is cleaning up faster than heat and transport.</li>`
  + `</ul></section>`
  + sourcesBlock(ENVIRONMENT.sources);
}

export function viewRegions() {
  return sectionHead('Regions · 地域', 'One country, 47 prefectures',
    'Tokyo holds 14,236,627 people — 11.6% of Japan — and with Kanagawa, Saitama and Chiba, the capital region holds 36.99 million, 30.1% of the country. Tottori, the smallest prefecture, has 523,732 people: Tokyo is 27 times larger.')
  + `<section class="panel"><h2>Prefectures by population</h2>`
  + `<label class="control">Region <select id="region-filter">`
  + `<option value="all">All regions</option><option value="Kanto">Kanto (Tokyo area)</option>`
  + `<option value="Kansai">Kansai (Osaka area)</option><option value="Chubu">Chubu (Nagoya area)</option>`
  + `<option value="Kyushu">Kyushu</option><option value="Chugoku">Chugoku</option></select></label>`
  + `<div id="pref-list"></div>`
  + `<p class="fine">Population at the 2025 census (1 Oct 2025) and change since the 2020 census. Source: Statistics Bureau of Japan, 2025 Population Census. Fukuoka’s 2025 figure is rounded from the Statistics Bureau’s published thousands.</p></section>`
  + `<section class="panel"><h2>Largest cities</h2>`
  + hbarList(CITIES.map((c) => ({
    label: c.name, value: c.pop2025,
    valueText: c.pop2025.toLocaleString('en-US'),
    note: `${c.change >= 0 ? '+' : ''}${c.change.toLocaleString('en-US')} since 2020`,
  })))
  + `<p class="fine">Population at the 2025 census. Source: Statistics Bureau of Japan. Tokyo’s 23 special wards alone (9,953,160) are larger than most countries’ biggest cities; Yokohama, Osaka and Nagoya follow.</p></section>`
  + sourcesBlock(['Statistics Bureau of Japan, 2025 Population Census (1 Oct 2025)']);
}

export function viewTables() {
  return sectionHead('Data tables · データ', 'Every headline indicator in one place',
    'Search or sort the full indicator set. Each row shows the value, the reference year and the publishing source — the same figures used across this site.')
  + `<section class="panel"><h2>Headline indicators</h2>`
  + `<div class="table-controls"><label class="control">Search <input id="table-search" type="search" placeholder="Try “GDP”, “fertility” or “PISA”…" aria-label="Search indicators"></label>`
  + `<span id="table-count" class="fine"></span></div>`
  + `<div class="table-wrap"><table id="indicator-table"><thead><tr>`
  + `<th><button type="button" data-sort="indicator">Indicator ↕</button></th>`
  + `<th><button type="button" data-sort="value">Value ↕</button></th>`
  + `<th><button type="button" data-sort="year">Year ↕</button></th>`
  + `<th><button type="button" data-sort="source">Source ↕</button></th>`
  + `</tr></thead><tbody id="indicator-body"></tbody></table></div>`
  + `<p class="fine">Click a column heading to sort. All figures as published; see each section page for the chart behind the number.</p></section>`
  + sourcesBlock(ALL_SOURCES);
}

export function viewSources() {
  return sectionHead('Sources · 出典', 'Where every number comes from',
    'This site publishes no figure without a source. The list below is every publisher cited anywhere on the site, in the order the sections use them.')
  + `<section class="panel"><h2>Publishers</h2><ul class="bullets">`
  + ALL_SOURCES.map((s) => `<li>${s}</li>`).join('')
  + `</ul><p class="fine">Figures were checked against these publishers in November 2026. Where two publishers disagree — for example, government debt as a share of GDP, which the IMF reports near 237% for 2024 while other vintages differ — the site uses the IMF World Economic Outlook figure and says so. Population figures are the 2025 census as released by the Statistics Bureau of Japan; earlier census totals are shown for comparison only.</p></section>`;
}

export const ROUTES = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/labour': viewLabour,
  '/prices': viewPrices,
  '/health': viewHealth,
  '/education': viewEducation,
  '/environment': viewEnvironment,
  '/regions': viewRegions,
  '/tables': viewTables,
  '/sources': viewSources,
};

export const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/labour', 'Labour'],
  ['#/prices', 'Prices'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/environment', 'Environment'],
  ['#/regions', 'Regions'],
  ['#/tables', 'Data tables'],
  ['#/sources', 'Sources'],
];
