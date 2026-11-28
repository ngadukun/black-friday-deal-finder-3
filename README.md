# 🤿 DealDiver — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/ngadukun/black-friday-deal-finder-3/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/ngadukun/black-friday-deal-finder-3/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

**How deep does each Black Friday price really cut?** DealDiver is a static
deal finder with **70 real Black Friday / Cyber Monday deals**, every price
checked live on 28 Nov 2026. Each deal shows its store, sale price, usual
price, discount depth, a signal (NEW LOW / STRONG / ROUTINE), when its price
was checked, and the roundup that reported it.

Entry for the make.fun bounty: https://make.fun/c/black-friday-deal-finder-01

## What it does

- **Live search** across all 70 deals
- **Filters** by category (12), store (5), discount band, and signal
- **Sorts**: biggest % off, biggest $ saved, lowest price, highest usual price, A–Z
- **Deepest dives strip**: the five biggest percentage cuts, ranked
- **Detail page per deal** (hash route `#/deal/<id>`): verdict, price
  breakdown, depth bar, and 3 similar deals
- **Phone layout**: single column, toolbar stacks, cards full width

## The deals

70 deals across Amazon (58), Best Buy (5), Walmart (5), Apple (1) and
Paramount+ (1). 20 NEW LOWs, 38 STRONG, 12 ROUTINE. Prices were read live
on 28 Nov 2026 from 9to5Toys (Amazon Black Friday Week Day 6, Best Buy main
event), Popular Science Amazon roundups, Tom's Guide streaming deals, and
DealNews / ComicBook Walmart coverage. Store links go to the retailer's own
search for the exact product name.

## Run it

```sh
# serve the site locally
python3 -m http.server 8080 --directory app
# open http://localhost:8080

# build the hand-in (site + screenshots + dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program is deterministic: it copies files and builds the dossier from
file bytes only — no network, no random, no clock. Running it twice
produces a byte-identical `dossier.json`.

## Layout

- `app/index.html` — page shell
- `app/style.css` — all styling, desktop + phone
- `app/data.js` — the 70 deals + sources
- `app/filters.js` — pure filter / sort / stats functions
- `app/views.js` — deal cards + detail page rendering
- `app/main.js` — state, hash routing, toolbar wiring
- `main.ts` — hand-in program (copies app/ + screenshots/, writes dossier.json)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — 4 real renders of the site

## License

MIT — see [LICENSE](LICENSE).
