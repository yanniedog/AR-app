# App explorer: 1.0.567 (623)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 54 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 18754 |  | 44/69 | 250 | 501 | 1 errors; start 2199ms |
| 2 | browse-open | 4941 |  | 18/28 | 85 | 530 | boot js-start 73509, layout-mounted 73767, cache-read 73848, hydrated 74018, splash-hide 74018, manifest 75205, resolved 75281, core-fetched 77590, core-saved 77929, market-core 77981, details-start 78158, details-fetched 88955, suitability-built 90248, details-saved 90403, post-refresh-wait 93639, refresh-done 94428, rows-prepared 98477, search-index-idle 98477, detail-filters-idle 98477, leading-requested 98477, last-intent 98477, last-pricing 98653, leading-scoped 99838, leading-page 99838, pricing-ready 106404, last-rows 106404, rates-ready 107157, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 340, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7099, filter-runs 2, filter-rows 37739, filter-yields 37, filter-ms 266, sort-runs 1, sort-rows 2167, sort-yields 6, sort-ms 94 |
| 3 | browse | 31 |  |  |  | 542 |  |
| 4 | save-alert-open | 14 |  |  |  | 536 |  |
| 5 | save-alert-tap-contains | 52 |  | 12/18 | 113 | 531 |  |
| 6 | save-alert | 13 |  |  |  | 530 |  |
| 7 | save-alert-dismiss-alert | 31 |  | 1/1 | 133 | 530 |  |
| 8 | watchlist-seed-open | 14 |  | 1/1 | 32 | 535 |  |
| 9 | watchlist-seed-2 | 38 |  | 0/1 | 13 | 540 |  |
| 10 | watchlist-seed-2-dismiss-alert | 12 |  |  |  | 545 |  |
| 11 | watchlist-open | 14 |  | 11/19 | 65 | 556 |  |
| 12 | watchlist-tap-1 | 49 |  | 2/2 | 21 | 556 |  |
| 13 | watchlist | 13 |  |  |  | 555 |  |
| 14 | research-policy-path-open | 21 |  | 11/28 | 73 | 583 |  |
| 15 | research-policy-path-tap-1 | 39 |  | 18/42 | 65 | 618 |  |
| 16 | research-policy-path-tap-2 | 39 |  | 1/1 | 16 | 593 |  |
| 17 | research-policy-path | 14 |  |  |  | 591 |  |
| 18 | product-disclosures-open | 4947 |  | 27/45 | 200 | 342 | 1 errors |
| 19 | product-disclosures | 705 |  | 19/49 | 65 | 330 |  |
| 20 | published-savings-open | 14 |  | 13/25 | 200 | 404 |  |
| 21 | published-savings | 14 |  |  |  | 435 |  |
| 22 | published-td-open | 18 |  | 12/24 | 57 | 436 |  |
| 23 | published-td | 15 |  |  |  | 429 |  |
| 24 | filtered-lender-mortgages-open | 14 |  | 9/23 | 57 | 466 |  |
| 25 | filtered-lender-mortgages | 716 |  | 14/29 | 48 | 462 |  |
| 26 | projections-open | 47 |  | 18/26 | 450 | 243 | 2 errors |
| 27 | projections-scroll | 748 |  | 27/53 | 65 | 193 |  |
| 28 | projections | 19 |  |  |  | 283 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 5215 |  | 21/33 | 350 | 341 | 1 errors |
| 30 | product-facts | 748 |  | 22/51 | 69 | 324 |  |
| 31 | rba-open | 14 |  | 10/22 | 57 | 404 |  |
| 32 | rba | 14 |  |  |  | 446 |  |
| 33 | market-open | 11 |  | 18/41 | 73 | 462 |  |
| 34 | market | 13 |  |  |  | 459 |  |
| 35 | rba-response-open | 12 |  | 12/27 | 133 | 458 |  |
| 36 | rba-response | 13 |  |  |  | 451 |  |
| 37 | bank-behaviour-open | 13 |  | 15/29 | 133 | 469 |  |
| 38 | bank-behaviour | 14 |  |  |  | 466 |  |
| 39 | settings-open | 13 |  | 11/27 | 65 | 475 |  |
| 40 | settings | 2940 |  | 39/93 | 65 | 471 |  |
| 41 | td-after-scroll-open | 13 |  | 22/43 | 65 | 520 | boot js-start 368051, layout-mounted 368235, hydrated 368390, splash-hide 368390, cache-read 370945, core-ready 370985, manifest 374367, resolved 374407, details-cache-read 376079, suitability-built 376079, post-refresh-wait 376201, market-core 408206, rows-prepared 476980, search-index-idle 476980, detail-filters-idle 476980, leading-requested 476980, last-intent 476980, pricing-ready 477525, last-rows 477525, rates-ready 477933, pricing-starts 1, filter-runs 1, filter-rows 6376, filter-yields 6, filter-ms 163, sort-runs 1, sort-rows 3203, sort-yields 6, sort-ms 32 |
| 42 | td-after-scroll-scroll | 749 |  | 27/58 | 57 | 519 |  |
| 43 | td-after-scroll | 13 |  |  |  | 516 |  |
| 44 | profile-open | 13 |  | 10/25 | 81 | 521 |  |
| 45 | profile-tap-id | 39 |  | 14/17 | 101 | 522 |  |
| 46 | profile-scroll | 2746 |  |  |  | 522 |  |
| 47 | profile | 15 |  |  |  | 522 |  |
| 48 | product-history-open | 7383 |  | 23/32 | 200 | 343 | 1 errors |
| 49 | product-history | 14 |  |  |  | 329 |  |
| 50 | bank-history-open | 2190 |  | 19/29 | 150 | 512 |  |
| 51 | bank-history | 25 |  | 1/1 | 16 | 544 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7578 |  | 29/50 | 250 | 366 | 1 errors |
| 53 | mortgage-history-tap-1 | 37 |  | 115/243 | 65 | 563 |  |
| 54 | mortgage-history | 13 |  |  |  | 538 |  |

## Errors

### 1 cold start
```
12-17 07:58:34.655 E/australianrates( 5191): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 08:01:33.954 E/australianrates( 9050): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 08:02:52.214 E/australianrates(10153): Not starting debugger since process cannot load the jdwp agent.
12-17 08:02:53.504 E/unknown:StateWrapperImpl(10153): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-17 08:03:29.315 E/australianrates(10702): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-17 08:06:21.903 E/australianrates(13258): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-17 08:07:17.078 E/australianrates(13982): Not starting debugger since process cannot load the jdwp agent.
```
