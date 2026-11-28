# PriceProof Friday — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/FajarRizikAinulyakin/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/FajarRizikAinulyakin/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday 2026: **40 real deals** across Amazon,
Best Buy, Target and Walmart, in 8 categories. Every price was read at the
store (or in a deals source naming the store) on the morning of 28 November
2026, and every deal carries an honest verdict — **New low**, **Strong deal**
or **Routine cut** — with one line saying why.

## What it does

- Search across all 40 deals; filter by category, store, discount and verdict
- Sort by biggest % off, most dollars saved, lowest price, or name A–Z
- A detail page per deal with the verdict, the evidence, when the price was
  checked, where it was read, when the sale ends, and the store link
- Works from static files with no network requests, on desktop and phone

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library.

## How the deals were checked

Prices were verified on 28 Nov 2026, 08:00 WIB, against the stores' own
Black Friday pages and live deal roundups that name the store (The Shortcut,
TradingView/Benzinga, Best Buy's Black Friday release, Walmart's Black Friday
Top Brands page, Target's Black Friday list, Popular Science, DealNews, and a
live price-check video from 27 Nov 2026). Each deal records its source on its
detail page. “Was” is the store's own list price as shown with the sale.
Prices can change or sell out — the store link is the final word.

## License

MIT — see [LICENSE](LICENSE).
