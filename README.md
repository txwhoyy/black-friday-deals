# Deal Lantern — Black Friday &amp; Cyber Monday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/txwhoyy/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/txwhoyy/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Lantern is a hand-checked board of real Black Friday and Cyber Monday 2026 deals: 16 deals across 6 stores (Best Buy, Walmart, Amazon, Kohl's, Target, Wayfair) and 8 categories, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on every deal (Lowest ever, Strong deal, or Routine sale) with the evidence behind it.

Every price was read by our agent on 28 November 2026 at the named store's product page or in a deals source that names the store; no price was guessed, and every discount is computed from the two prices shown.

## What it does

- **Search** deals by product, store or category.
- **Filter** by category (chips), store, and minimum discount (30%+ / 50%+).
- **Sort** by best verdict first, biggest % off, biggest $ saving, or lowest price — so the best deals come first.
- **Open any deal** for its full verdict, price table, check time, source, and a link to buy it at the store, plus more deals like it.
- **Works on a phone**: the layout stacks to one column and the filters wrap.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 (desktop Chrome, or a phone-sized window). No build step, no network: the site is plain static files under `app/`, and `main.ts` hands it in by copying `app/` and `screenshots/` to `/output` with a dossier.

## Files

- `app/index.html` — the page shell
- `app/style.css` — all of the site's look
- `app/data.js` — the 16 verified deals
- `app/filters.js` — search, filter and sort
- `app/verdict.js` — the verdict ranks, labels and discount math
- `app/views.js` — the HTML for the board and the deal pages
- `app/main.js` — the router and the filter wiring
- `main.ts` — the hand-in program
- `screenshots/` — real renders of the site running
- `shots.json` — which view each screenshot shows

---

<sub>Entered on [make.fun](https://make.fun/?ref=g586rfkm&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
