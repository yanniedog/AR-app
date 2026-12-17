# App explorer: 1.0.575 (631)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 17.9 s loading capture window · loading samples at least 11.8 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 54 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 21752 |  | 44/66 | 250 | 526 | 1 errors; start 2992ms |
| 2 | browse-open | 4937 |  | 16/21 | 150 | 529 |  |
| 3 | browse | 35 |  | 2/2 | 48 | 535 | boot js-start 67830, layout-mounted 68337, cache-read 68474, hydrated 68923, splash-hide 68923, manifest 70134, resolved 70323, core-fetched 73937, core-saved 74455, market-core 74517, details-start 74724, details-fetched 85575, suitability-built 88346, details-saved 88661, post-refresh-wait 94016, refresh-done 95483, rows-prepared 109085, search-index-idle 109085, detail-filters-idle 109085, leading-requested 109085, last-intent 109085, last-pricing 109496, leading-scoped 110646, leading-page 110646, pricing-ready 122023, last-rows 122023, rates-ready 122571, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 452, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12085, filter-runs 2, filter-rows 37739, filter-yields 34, filter-ms 267, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 65 |
| 4 | save-alert-open | 19 |  |  |  | 533 |  |
| 5 | save-alert-tap-contains | 53 |  | 13/16 | 125 | 530 |  |
| 6 | save-alert | 16 |  |  |  | 531 |  |
| 7 | save-alert-dismiss-alert | 36 |  | 1/1 | 117 | 530 |  |
| 8 | watchlist-seed-open | 18 |  | 1/1 | 16 | 533 |  |
| 9 | watchlist-seed-2 | 44 |  | 0/1 | 14 | 534 |  |
| 10 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 539 |  |
| 11 | watchlist-open | 2277 |  | 12/20 | 73 | 548 |  |
| 12 | watchlist-tap-1 | 37 |  | 1/1 | 32 | 547 |  |
| 13 | watchlist | 18 |  |  |  | 547 |  |
| 14 | research-policy-path-open | 18 |  | 17/27 | 101 | 568 |  |
| 15 | research-policy-path-tap-1 | 2346 |  | 27/40 | 89 | 606 |  |
| 16 | research-policy-path-tap-2 | 41 |  | 1/1 | 16 | 581 |  |
| 17 | research-policy-path | 18 |  |  |  | 578 |  |
| 18 | product-disclosures-open | 7489 |  | 31/42 | 150 | 336 | 1 errors |
| 19 | product-disclosures | 822 |  | 27/46 | 69 | 369 |  |
| 20 | published-savings-open | 19 |  | 16/23 | 250 | 484 |  |
| 21 | published-savings | 51 |  |  |  | 482 |  |
| 22 | published-td-open | 16 |  | 15/23 | 53 | 473 |  |
| 23 | published-td | 18 |  |  |  | 469 |  |
| 24 | filtered-lender-mortgages-open | 18 |  | 17/23 | 77 | 487 |  |
| 25 | filtered-lender-mortgages | 720 |  | 14/24 | 61 | 484 |  |
| 26 | projections-open | 8474 |  | 18/20 | 400 | 216 | 1 errors |
| 27 | projections-scroll | 842 |  | 29/45 | 77 | 228 |  |
| 28 | projections | 15 |  |  |  | 292 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 4006 |  | 24/32 | 250 | 322 | 1 errors |
| 30 | product-facts | 742 |  | 25/41 | 77 | 362 |  |
| 31 | rba-open | 18 |  | 13/18 | 150 | 484 |  |
| 32 | rba | 23 |  |  |  | 472 |  |
| 33 | market-open | 15 |  | 20/36 | 89 | 477 |  |
| 34 | market | 17 |  |  |  | 476 |  |
| 35 | rba-response-open | 21 |  | 18/29 | 101 | 487 |  |
| 36 | rba-response | 21 |  |  |  | 483 |  |
| 37 | bank-behaviour-open | 16 |  | 19/29 | 150 | 496 |  |
| 38 | bank-behaviour | 16 |  |  |  | 491 |  |
| 39 | settings-open | 18 |  | 15/24 | 85 | 499 |  |
| 40 | settings | 3002 |  | 57/89 | 77 | 496 |  |
| 41 | td-after-scroll-open | 16 |  | 28/42 | 81 | 533 | boot js-start 450945, layout-mounted 451107, hydrated 451577, splash-hide 451577, cache-read 453441, core-ready 453461, manifest 456778, resolved 456802, details-cache-read 458878, suitability-built 458879, post-refresh-wait 458999, market-core 500083, rows-prepared 588439, search-index-idle 588439, detail-filters-idle 588439, leading-requested 588439, last-intent 588439, pricing-ready 589102, last-rows 589102, rates-ready 589566, pricing-starts 1, filter-runs 1, filter-rows 6376, filter-yields 9, filter-ms 182, sort-runs 1, sort-rows 3203, sort-yields 7, sort-ms 39 |
| 42 | td-after-scroll-scroll | 746 |  | 33/48 | 73 | 535 |  |
| 43 | td-after-scroll | 18 |  |  |  | 536 |  |
| 44 | profile-open | 15 |  | 16/24 | 53 | 538 |  |
| 45 | profile-tap-id | 42 |  | 14/18 | 113 | 542 |  |
| 46 | profile-scroll | 2744 |  |  |  | 543 |  |
| 47 | profile | 17 |  |  |  | 542 |  |
| 48 | product-history-open | 4577 |  | 19/29 | 250 | 351 | 1 errors |
| 49 | product-history | 15 |  |  |  | 339 |  |
| 50 | bank-history-open | 19 |  | 20/30 | 150 | 548 |  |
| 51 | bank-history | 12 |  |  |  | 549 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 6109 |  | 31/41 | 200 | 353 | 1 errors |
| 53 | mortgage-history-tap-1 | 41 |  | 141/223 | 77 | 466 |  |
| 54 | mortgage-history | 19 |  |  |  | 508 |  |

## Errors

### 1 cold start
```
12-17 12:39:20.528 E/australianrates( 4710): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 12:43:13.854 E/australianrates( 8990): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 12:44:52.616 E/australianrates(10316): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 12:45:44.321 E/australianrates(11075): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-17 12:49:21.691 E/australianrates(13879): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-17 12:50:22.563 E/australianrates(14644): Not starting debugger since process cannot load the jdwp agent.
```
