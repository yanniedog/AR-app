# App explorer: 1.0.570 (626)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 18.7 s loading capture window · loading samples at least 13.7 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 54 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 23355 |  | 52/65 | 200 | 555 | 1 errors; start 2616ms |
| 2 | browse-open | 6616 |  | 15/22 | 150 | 515 |  |
| 3 | browse | 45 |  |  |  | 514 | boot js-start 65044, layout-mounted 65457, cache-read 65631, hydrated 65812, splash-hide 65812, manifest 67045, resolved 67168, core-fetched 70943, core-saved 71603, market-core 71678, details-start 72107, details-fetched 82312, suitability-built 84920, details-saved 85143, post-refresh-wait 90984, refresh-done 92128, rows-prepared 105113, search-index-idle 105113, detail-filters-idle 105113, leading-requested 105113, last-intent 105113, last-pricing 105345, leading-scoped 106634, leading-page 106634, pricing-ready 117590, last-rows 117590, rates-ready 117967, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 443, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11782, filter-runs 2, filter-rows 37739, filter-yields 23, filter-ms 130, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 48 |
| 4 | save-alert-open | 27 |  |  |  | 521 |  |
| 5 | save-alert-tap-contains | 85 |  | 12/16 | 150 | 518 |  |
| 6 | save-alert | 14 |  |  |  | 519 |  |
| 7 | save-alert-dismiss-alert | 39 |  | 1/1 | 150 | 519 |  |
| 8 | watchlist-seed-open | 17 |  | 1/1 | 31 | 524 |  |
| 9 | watchlist-seed-2 | 36 |  | 1/1 | 16 | 526 |  |
| 10 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 541 |  |
| 11 | watchlist-open | 2258 |  | 9/20 | 150 | 547 |  |
| 12 | watchlist-tap-1 | 48 |  | 1/2 | 16 | 542 |  |
| 13 | watchlist | 15 |  |  |  | 542 |  |
| 14 | research-policy-path-open | 16 |  | 17/29 | 81 | 564 |  |
| 15 | research-policy-path-tap-1 | 2304 |  | 22/41 | 61 | 602 |  |
| 16 | research-policy-path-tap-2 | 42 |  | 1/1 | 16 | 576 |  |
| 17 | research-policy-path | 16 |  |  |  | 574 |  |
| 18 | product-disclosures-open | 7680 |  | 33/44 | 150 | 320 | 1 errors |
| 19 | product-disclosures | 756 |  | 23/51 | 73 | 354 |  |
| 20 | published-savings-open | 15 |  | 13/24 | 250 | 486 |  |
| 21 | published-savings | 16 |  |  |  | 474 |  |
| 22 | published-td-open | 15 |  | 13/22 | 53 | 478 |  |
| 23 | published-td | 14 |  |  |  | 476 |  |
| 24 | filtered-lender-mortgages-open | 15 |  | 13/23 | 85 | 499 |  |
| 25 | filtered-lender-mortgages | 725 |  | 13/27 | 65 | 491 |  |
| 26 | projections-open | 9101 |  | 15/21 | 350 | 241 | 1 errors |
| 27 | projections-scroll | 776 |  | 28/53 | 65 | 223 |  |
| 28 | projections | 15 |  |  |  | 291 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 6808 |  | 17/29 | 200 | 309 | 1 errors |
| 30 | product-facts | 749 |  | 26/46 | 69 | 361 |  |
| 31 | rba-open | 15 |  | 13/17 | 133 | 479 |  |
| 32 | rba | 16 |  |  |  | 487 |  |
| 33 | market-open | 15 |  | 18/37 | 77 | 488 |  |
| 34 | market | 15 |  |  |  | 485 |  |
| 35 | rba-response-open | 16 |  | 14/29 | 101 | 488 |  |
| 36 | rba-response | 15 |  |  |  | 483 |  |
| 37 | bank-behaviour-open | 15 |  | 17/25 | 150 | 500 |  |
| 38 | bank-behaviour | 16 |  |  |  | 495 |  |
| 39 | settings-open | 14 |  | 15/25 | 73 | 505 |  |
| 40 | settings | 2993 |  | 50/93 | 69 | 502 |  |
| 41 | td-after-scroll-open | 15 |  | 24/40 | 81 | 537 | boot js-start 446467, layout-mounted 446644, hydrated 447178, splash-hide 447178, cache-read 448775, core-ready 448795, manifest 452168, resolved 452193, details-cache-read 454533, suitability-built 454534, post-refresh-wait 454660, market-core 495066, rows-prepared 582869, search-index-idle 582869, detail-filters-idle 582869, leading-requested 582869, last-intent 582869, pricing-ready 583508, last-rows 583508, rates-ready 583957, pricing-starts 1, filter-runs 1, filter-rows 6376, filter-yields 7, filter-ms 172, sort-runs 1, sort-rows 3203, sort-yields 7, sort-ms 41 |
| 42 | td-after-scroll-scroll | 745 |  | 14/23 | 65 | 537 |  |
| 43 | td-after-scroll | 16 |  |  |  | 537 |  |
| 44 | profile-open | 15 |  | 9/24 | 69 | 539 |  |
| 45 | profile-tap-id | 44 |  | 14/17 | 105 | 543 |  |
| 46 | profile-scroll | 2740 |  |  |  | 543 |  |
| 47 | profile | 15 |  |  |  | 543 |  |
| 48 | product-history-open | 6751 |  | 20/29 | 250 | 332 | 1 errors |
| 49 | product-history | 15 |  |  |  | 328 |  |
| 50 | bank-history-open | 16 |  | 20/32 | 125 | 502 |  |
| 51 | bank-history | 17 |  | 1/1 | 16 | 573 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7503 |  | 30/42 | 150 | 339 | 1 errors |
| 53 | mortgage-history-tap-1 | 40 |  | 126/246 | 65 | 490 |  |
| 54 | mortgage-history | 19 |  |  |  | 490 |  |

## Errors

### 1 cold start
```
12-17 09:30:30.242 E/australianrates( 4706): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 09:34:22.066 E/australianrates( 9371): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 09:36:00.328 E/australianrates(10685): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 09:36:51.888 E/australianrates(11610): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-17 09:40:27.510 E/australianrates(14390): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-17 09:41:28.332 E/australianrates(15215): Not starting debugger since process cannot load the jdwp agent.
```
