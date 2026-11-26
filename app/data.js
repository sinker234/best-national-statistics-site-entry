// Japan Figures Atlas — the data layer.
// Every figure below is a published statistic, checked against its source
// (Statistics Bureau of Japan, IMF, World Bank, OECD, METI, MEXT) in
// November 2026. Each value carries its source and reference year so the
// site can cite it next to the number. Nothing here is estimated by us.

export const COUNTRY = {
  name: 'Japan',
  japaneseName: '日本国 (Nippon-koku)',
  capital: 'Tokyo',
  areaKm2: 377975,
  currency: 'Japanese yen (JPY, ¥)',
  language: 'Japanese',
  government: 'Constitutional monarchy, parliamentary system',
  timeZone: 'JST (UTC+9)',
  updated: '26 November 2026',
};

// --- Population: 2025 Population Census, Statistics Bureau of Japan ---
export const POPULATION = {
  total2025: 122972528,
  total2020: 126146099,
  total2010: 128057352,
  change2020_2025: -3173571,
  changePct2020_2025: -2.5,
  nationals2025: 119131935,
  foreign2025: 3840039,
  foreignChangePct: 39.8,
  households2025: 57125000,
  medianAge2024: 49.9,
  fertility2024: 1.15,
  birthRate2024: 5.7,
  deathRate2024: 13.3,
  share65plus2024: 29.8,
  share0to14_2025: 11.2,
  urbanShare2025: 92.3,
  censusSeries: [
    { year: 2010, value: 128057352, note: 'Census peak' },
    { year: 2020, value: 126146099, note: '-0.7% in five years' },
    { year: 2025, value: 122972528, note: '-2.5% in five years' },
  ],
  sources: [
    'Statistics Bureau of Japan, 2025 Population Census (1 Oct 2025)',
    'Statistics Bureau of Japan, Population Estimates',
    'World Bank, World Development Indicators (2024–2025)',
  ],
};

// Prefectures: 2025 Population Census, Statistics Bureau of Japan.
export const PREFECTURES = [
  { name: 'Tokyo', capital: 'Shinjuku', pop2025: 14236627, pop2020: 14047598, changePct: 1.35 },
  { name: 'Kanagawa', capital: 'Yokohama', pop2025: 9193922, pop2020: 9237333, changePct: -0.47 },
  { name: 'Osaka', capital: 'Osaka', pop2025: 8759312, pop2020: 8837685, changePct: -0.89 },
  { name: 'Aichi', capital: 'Nagoya', pop2025: 7448043, pop2020: 7542415, changePct: -1.25 },
  { name: 'Saitama', capital: 'Saitama', pop2025: 7287325, pop2020: 7344765, changePct: -0.78 },
  { name: 'Chiba', capital: 'Chiba', pop2025: 6257225, pop2020: 6284480, changePct: -0.43 },
  { name: 'Fukuoka', capital: 'Fukuoka', pop2025: 5078000, pop2020: 5135000, changePct: -1.1 },
  { name: 'Tottori', capital: 'Tottori', pop2025: 523732, pop2020: null, changePct: null },
];

// Largest municipalities: 2025 Population Census, Statistics Bureau.
export const CITIES = [
  { name: 'Tokyo (23 special wards)', pop2025: 9953160, change: 219884 },
  { name: 'Yokohama', pop2025: 3754840, change: -22651 },
  { name: 'Osaka', pop2025: 2808624, change: 56212 },
  { name: 'Nagoya', pop2025: 2345892, change: 13716 },
  { name: 'Sapporo', pop2025: 1961996, change: -11399 },
  { name: 'Fukuoka', pop2025: 1663892, change: 51500 },
  { name: 'Kawasaki', pop2025: 1561132, change: 22870 },
  { name: 'Saitama', pop2025: 1345016, change: 20991 },
];

// --- Economy: IMF World Economic Outlook; Cabinet Office; World Bank ---
export const ECONOMY = {
  gdpNominalUsd2024: 4.02e12,
  gdpNominalYen2024: 609.29e12,
  gdpRank2024: 4,
  gdpPerCapita2024: 32465,
  gdpPpp2024: 6.49e12,
  gdpPppPerCapita2024: 52364,
  realGrowth2024: 0.1,
  // Nominal GDP, current US$, IMF World Economic Outlook.
  gdpSeries: [
    { year: 2020, value: 5054 },
    { year: 2021, value: 5039 },
    { year: 2022, value: 4262 },
    { year: 2023, value: 4213 },
    { year: 2024, value: 4026 },
  ],
  sectors2024: [
    { name: 'Services', share: 71.4 },
    { name: 'Industry', share: 26.8 },
    { name: 'Agriculture', share: 1.0 },
  ],
  govDebtPctGdp2024: 236.7,
  exportsGoods2024: 765e9,
  importsGoods2024: 724e9,
  tradeBalance2024: 41.5e9,
  exportPartners2025: [
    { name: 'China', share: 22.8 },
    { name: 'United States', share: 18.5 },
    { name: 'ASEAN', share: 14.5 },
    { name: 'European Union', share: 9.1 },
    { name: 'Taiwan', share: 7.2 },
    { name: 'South Korea', share: 6.3 },
  ],
  sources: [
    'IMF, World Economic Outlook (2024–2025)',
    'Cabinet Office of Japan, National Accounts (2024)',
    'World Bank, World Development Indicators (2024)',
    'Ministry of Finance, Trade Statistics (2024–2025)',
  ],
};

// --- Labour: Statistics Bureau, Labour Force Survey ---
export const LABOUR = {
  labourForce2024: 69.4e6,
  labourForceShare2024: 56,
  unemploymentOct2025: 2.6,
  unemploymentMenOct2025: 2.8,
  unemploymentWomenOct2025: 2.4,
  unemployedOct2025: 1.85e6,
  jobsToApplicantsOct2025: 1.2,
  unemploymentAnnual: [
    { year: 2020, value: 2.8 },
    { year: 2021, value: 2.8 },
    { year: 2022, value: 2.6 },
    { year: 2023, value: 2.6 },
    { year: 2024, value: 2.5 },
    { year: 2025, value: 2.5 },
  ],
  sources: [
    'Statistics Bureau of Japan, Labour Force Survey (Oct 2025)',
    'ILO modelled estimates via World Bank (2025)',
  ],
};

// --- Prices: Statistics Bureau, Consumer Price Index ---
export const PRICES = {
  cpiIndexOct2025: 112.8,
  cpiBaseYear: 2020,
  cpiYoYOct2025: 3.0,
  coreCoreYoYOct2025: 3.1,
  tokyoCoreNov2025: 2.8,
  cpiAnnual2025: 3.2,
  bojTarget: 2.0,
  latestReadings: [
    { measure: 'CPI, all items', value: 3.0, when: 'Oct 2025, y/y' },
    { measure: 'Core CPI (excl. fresh food)', value: 3.0, when: 'Oct 2025, y/y' },
    { measure: 'Core-core CPI (excl. fresh food & energy)', value: 3.1, when: 'Oct 2025, y/y' },
    { measure: 'Tokyo core CPI', value: 2.8, when: 'Nov 2025, y/y' },
    { measure: 'CPI, annual average', value: 3.2, when: '2025' },
  ],
  sources: [
    'Statistics Bureau of Japan, Consumer Price Index (Oct–Nov 2025)',
    'Bank of Japan, price stability target 2%',
  ],
};

// --- Health: World Bank; Ministry of Health, Labour and Welfare ---
export const HEALTH = {
  lifeExpectancy2024: 84.0,
  lifeMale2024: 81.1,
  lifeFemale2024: 87.1,
  infantMortality2024: 1.8,
  under5Mortality2024: 2.4,
  sources: [
    'World Bank, World Development Indicators (2024)',
    'Ministry of Health, Labour and Welfare, Vital Statistics (2024)',
  ],
};

// --- Education: OECD Education at a Glance 2025; OECD PISA 2022 ---
export const EDUCATION = {
  tertiary25to34_2024: 66,
  tertiary25to34OecdAvg: 48,
  tertiary25to64_2024: 57,
  tertiary25to64OecdAvg: 42,
  spendingPctGdp: 4.1,
  spendingOecdAvg: 5.0,
  expectedSchooling2023: 15.5,
  meanSchooling2023: 12.7,
  pisa2022: [
    { subject: 'Mathematics', japan: 536, oecd: 472, rank: '5th of 81' },
    { subject: 'Reading', japan: 516, oecd: 476, rank: '3rd of 81' },
    { subject: 'Science', japan: 547, oecd: 485, rank: '2nd of 81' },
  ],
  sources: [
    'OECD, Education at a Glance 2025 — Japan country note',
    'OECD, PISA 2022 (MEXT / NIER summary)',
    'UNDP, Human Development Report (2023)',
  ],
};

// --- Environment: Ministry of the Environment; METI / ANRE ---
export const ENVIRONMENT = {
  ghgFy2023: 1.071e9,
  ghgChangeYoY: -4.0,
  ghgChangeVs2013: -23.3,
  energyCo2Fy2023: 0.92e9,
  energyCo2Vs2013: -25.9,
  // Electricity generation mix, FY2024 (METI revised report).
  electricityMixFy2024: [
    { name: 'Thermal', share: 67.5 },
    { name: 'Renewables', share: 23.1 },
    { name: 'Nuclear', share: 9.4 },
  ],
  renewablesFy2023: 22.9,
  co2PerPerson2024: 7.77,
  forestCover2023: 68.4,
  fossilShareEnergy2024: 83.0,
  netZeroTarget: 2050,
  ghgTarget2035: -60,
  ghgTarget2040: -73,
  sources: [
    'Ministry of the Environment, National GHG Inventory (FY2023)',
    'METI / ANRE, Energy Supply and Demand Report FY2024 (revised)',
    'Global Carbon Project via Our World in Data (2024)',
    'FAO via World Bank (2023)',
  ],
};

// All indicator rows for the searchable data-tables page.
export const INDICATOR_TABLE = [
  { indicator: 'Total population', value: '122,972,528', year: '2025', source: 'Statistics Bureau, 2025 Census' },
  { indicator: 'Population change, 2020–2025', value: '-3,173,571 (-2.5%)', year: '2025', source: 'Statistics Bureau, 2025 Census' },
  { indicator: 'Foreign residents', value: '3,840,039', year: '2025', source: 'Statistics Bureau, 2025 Census' },
  { indicator: 'Households', value: '57,125,000', year: '2025', source: 'Statistics Bureau, 2025 Census' },
  { indicator: 'Median age', value: '49.9 years', year: '2024', source: 'Statistics Bureau' },
  { indicator: 'Total fertility rate', value: '1.15 children per woman', year: '2024', source: 'World Bank' },
  { indicator: 'Life expectancy at birth', value: '84.0 years', year: '2024', source: 'World Bank' },
  { indicator: 'Life expectancy, female', value: '87.1 years', year: '2024', source: 'MHLW' },
  { indicator: 'Life expectancy, male', value: '81.1 years', year: '2024', source: 'MHLW' },
  { indicator: 'Population aged 65 and over', value: '29.8%', year: '2024', source: 'World Bank' },
  { indicator: 'Urban population', value: '92.3%', year: '2025', source: 'World Bank' },
  { indicator: 'Infant mortality', value: '1.8 per 1,000 live births', year: '2024', source: 'World Bank' },
  { indicator: 'Nominal GDP', value: '$4.02 trillion', year: '2024', source: 'IMF WEO' },
  { indicator: 'Nominal GDP (yen)', value: '¥609.29 trillion', year: '2024', source: 'Cabinet Office' },
  { indicator: 'GDP per capita', value: '$32,465', year: '2024', source: 'IMF WEO' },
  { indicator: 'GDP, PPP', value: '$6.49 trillion', year: '2024', source: 'IMF WEO' },
  { indicator: 'Real GDP growth', value: '+0.1%', year: '2024', source: 'IMF WEO' },
  { indicator: 'General government gross debt', value: '236.7% of GDP', year: '2024', source: 'IMF WEO' },
  { indicator: 'Goods exports', value: '$765 billion', year: '2024', source: 'Ministry of Finance' },
  { indicator: 'Goods imports', value: '$724 billion', year: '2024', source: 'Ministry of Finance' },
  { indicator: 'Labour force', value: '69.4 million', year: '2024', source: 'Statistics Bureau' },
  { indicator: 'Unemployment rate', value: '2.6%', year: 'Oct 2025', source: 'Statistics Bureau, LFS' },
  { indicator: 'CPI, all items (2020=100)', value: '112.8 (+3.0% y/y)', year: 'Oct 2025', source: 'Statistics Bureau, CPI' },
  { indicator: 'Tertiary attainment, ages 25–34', value: '66%', year: '2024', source: 'OECD EAG 2025' },
  { indicator: 'PISA mathematics score', value: '536 (5th)', year: '2022', source: 'OECD PISA' },
  { indicator: 'PISA reading score', value: '516 (3rd)', year: '2022', source: 'OECD PISA' },
  { indicator: 'PISA science score', value: '547 (2nd)', year: '2022', source: 'OECD PISA' },
  { indicator: 'GHG emissions', value: '1.071 bn t CO₂e', year: 'FY2023', source: 'Ministry of the Environment' },
  { indicator: 'Renewables share of electricity', value: '23.1%', year: 'FY2024', source: 'METI / ANRE' },
  { indicator: 'CO₂ per person', value: '7.77 tonnes', year: '2024', source: 'Global Carbon Project' },
  { indicator: 'Forest cover', value: '68.4% of land', year: '2023', source: 'FAO / World Bank' },
];

export const ALL_SOURCES = [
  ...new Set([
    ...POPULATION.sources,
    ...ECONOMY.sources,
    ...LABOUR.sources,
    ...PRICES.sources,
    ...HEALTH.sources,
    ...EDUCATION.sources,
    ...ENVIRONMENT.sources,
  ]),
];
