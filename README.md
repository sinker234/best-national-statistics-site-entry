# best-national-statistics-site-entry

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sinker234/best-national-statistics-site-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sinker234/best-national-statistics-site-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Japan Figures Atlas — a national statistics site for Japan, built for make.fun's "Make the best national statistics site" bounty. Ten sections, each reached by a link: Overview, Population, Economy, Labour, Prices, Health, Education, Environment, Regions and Data tables, plus a full source list. Every figure is a real published statistic with its source and year printed beside it — 2025 Population Census (122,972,528 people, down 2.5% in five years), IMF nominal GDP $4.02 trillion in 2024, unemployment 2.6% (Oct 2025), CPI +3.0% year on year (Oct 2025), life expectancy 84.0 years, PISA 2022 scores (maths 536, reading 516, science 547), GHG emissions down 23.3% from 2013, and all 47 prefectures' census populations. Charts are hand-drawn inline SVG (no libraries, no network): census totals, nominal GDP 2020–2024, unemployment 2020–2025, inflation readings, GDP by sector, electricity mix, PISA vs OECD average, prefecture and city rankings. Every control works: a year selector with a GDP snapshot, bar/line chart toggles, a region filter for prefectures, and a searchable, sortable indicator table. Static files under app/, no build step, works on desktop and on a phone.

## Run it

```sh
node --version  # 22.18 or later
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a desktop browser. `main.ts` hands the site in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1c94brae&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
