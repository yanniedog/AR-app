# App explorer: 1.0.568 (624)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 54 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15162 |  | 40/62 | 150 | 588 | 1 errors; start 1441ms |
| 2 | browse-open | 5383 |  | 19/30 | 77 | 528 | boot js-start 63484, layout-mounted 63694, cache-read 63736, hydrated 63858, splash-hide 63858, manifest 64900, resolved 64933, core-fetched 67310, core-saved 67474, market-core 67532, details-start 67599, details-fetched 76894, suitability-built 78000, details-saved 78060, post-refresh-wait 80754, refresh-done 81466, rows-prepared 90316, search-index-idle 90316, detail-filters-idle 90316, leading-requested 90316, last-intent 90316, last-pricing 90489, leading-scoped 91238, leading-page 91238, pricing-ready 95775, last-rows 95775, rates-ready 96058, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 273, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5008, filter-runs 2, filter-rows 37739, filter-yields 20, filter-ms 132, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 3 | browse | 15 |  |  |  | 520 |  |
| 4 | save-alert-open | 11 |  |  |  | 528 |  |
| 5 | save-alert-tap-contains | 34 |  | 13/19 | 77 | 529 |  |
| 6 | save-alert | 14 |  |  |  | 530 |  |
| 7 | save-alert-dismiss-alert | 34 |  | 1/1 | 81 | 536 |  |
| 8 | watchlist-seed-open | 12 |  | 1/1 | 16 | 544 |  |
| 9 | watchlist-seed-2 | 34 |  | 0/1 | 10 | 542 |  |
| 10 | watchlist-seed-2-dismiss-alert | 15 |  |  |  | 553 |  |
| 11 | watchlist-open | 12 |  | 10/22 | 61 | 559 |  |
| 12 | watchlist-tap-1 | 27 |  | 2/2 | 16 | 558 |  |
| 13 | watchlist | 14 |  |  |  | 557 |  |
| 14 | research-policy-path-open | 11 |  | 13/30 | 48 | 579 |  |
| 15 | research-policy-path-tap-1 | 2207 |  | 18/45 | 48 | 622 |  |
| 16 | research-policy-path-tap-2 | 27 |  | 1/1 | 16 | 592 |  |
| 17 | research-policy-path | 13 |  |  |  | 590 |  |
| 18 | product-disclosures-open | 4817 |  | 23/46 | 150 | 337 | 1 errors |
| 19 | product-disclosures | 732 |  | 20/55 | 61 | 329 |  |
| 20 | published-savings-open | 12 |  | 13/27 | 150 | 448 |  |
| 21 | published-savings | 14 |  |  |  | 444 |  |
| 22 | published-td-open | 12 |  | 10/24 | 38 | 444 |  |
| 23 | published-td | 13 |  |  |  | 441 |  |
| 24 | filtered-lender-mortgages-open | 13 |  | 9/24 | 53 | 461 |  |
| 25 | filtered-lender-mortgages | 741 |  | 10/29 | 48 | 459 |  |
| 26 | projections-open | 8531 |  | 18/29 | 300 | 218 | 1 errors |
| 27 | projections-scroll | 758 |  | 20/61 | 61 | 243 |  |
| 28 | projections | 11 |  |  |  | 293 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3631 |  | 19/34 | 250 | 311 | 1 errors |
| 30 | product-facts | 748 |  | 17/53 | 57 | 305 |  |
| 31 | rba-open | 18 |  | 11/22 | 81 | 469 |  |
| 32 | rba | 13 |  |  |  | 458 |  |
| 33 | market-open | 12 |  | 18/40 | 65 | 503 |  |
| 34 | market | 13 |  |  |  | 487 |  |
| 35 | rba-response-open | 13 |  | 13/31 | 81 | 497 |  |
| 36 | rba-response | 14 |  |  |  | 485 |  |
| 37 | bank-behaviour-open | 11 |  | 15/29 | 125 | 498 |  |
| 38 | bank-behaviour | 14 |  |  |  | 493 |  |
| 39 | settings-open | 12 |  | 10/27 | 65 | 500 |  |
| 40 | settings | 2845 |  | 39/104 | 53 | 497 |  |
| 41 | td-after-scroll-open | 11 |  | 24/42 | 65 | 531 | boot js-start 412008, layout-mounted 412160, hydrated 412161, splash-hide 412161, cache-read 413736, core-ready 413753, manifest 417219, resolved 417243, details-cache-read 418104, suitability-built 418104, post-refresh-wait 418198, market-core 457788, rows-prepared 543497, search-index-idle 543497, detail-filters-idle 543497, leading-requested 543497, last-intent 543497, pricing-ready 544002, last-rows 544002, rates-ready 544362, pricing-starts 1, filter-runs 1, filter-rows 6376, filter-yields 6, filter-ms 155, sort-runs 1, sort-rows 3203, sort-yields 5, sort-ms 28 |
| 42 | td-after-scroll-scroll | 768 |  | 27/55 | 69 | 534 |  |
| 43 | td-after-scroll | 13 |  |  |  | 534 |  |
| 44 | profile-open | 14 |  | 8/26 | 46 | 536 |  |
| 45 | profile-tap-id | 40 |  | 15/18 | 117 | 537 |  |
| 46 | profile-scroll | 2747 |  |  |  | 537 |  |
| 47 | profile | 13 |  |  |  | 536 |  |
| 48 | product-history-open | 4595 |  | 19/30 | 300 | 342 | 1 errors |
| 49 | product-history | 15 |  |  |  | 337 |  |
| 50 | bank-history-open | 18 |  | 23/33 | 101 | 550 |  |
| 51 | bank-history | 13 |  |  |  | 540 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7167 |  | 25/50 | 250 | 364 | 1 errors |
| 53 | mortgage-history-tap-1 | 4334 |  | 104/269 | 61 | 518 |  |
| 54 | mortgage-history | 13 |  |  |  | 524 |  |

## Errors

### 1 cold start
```
12-17 08:25:51.972 E/australianrates( 5387): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 08:29:19.679 E/australianrates( 9059): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 08:30:51.802 E/australianrates(10403): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 08:31:40.933 E/australianrates(11407): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-17 08:35:09.555 E/australianrates(14166): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-17 08:36:07.812 E/australianrates(14972): Not starting debugger since process cannot load the jdwp agent.
```
