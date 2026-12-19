# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.6 s loading capture window · loading samples at least 17.6 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10075 |  | 48/66 | 150 | 658 | 1 errors; start 2531ms |
| 2 | browse-open | 2485 |  | 19/25 | 65 | 698 | boot js-start 76194, layout-mounted 76734, cache-read 76853, hydrated 77033, splash-hide 77033, manifest 78541, resolved 78581, core-fetched 81127, core-saved 81522, browse-ready 81558, market-core 81678, details-start 87267, rows-prepared 97311, search-index-idle 97311, detail-filters-idle 97311, leading-requested 97311, last-intent 97311, last-pricing 97763, leading-scoped 103071, leading-page 103071, pricing-ready 105726, last-rows 105726, rates-ready 108350, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7355, filter-runs 2, filter-rows 37409, filter-yields 32, filter-ms 1996, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 403 |
| 3 | browse | 37 |  |  |  | 705 |  |
| 4 | save-alert-open | 25 |  |  |  | 716 |  |
| 5 | save-alert-tap-contains | 84 |  | 11/15 | 133 | 717 |  |
| 6 | save-alert | 20 |  |  |  | 720 |  |
| 7 | save-alert-dismiss-alert | 71 |  | 1/1 | 133 | 722 |  |
| 8 | watchlist-seed-open | 16 |  | 1/1 | 16 | 738 |  |
| 9 | watchlist-seed-2 | 43 |  | 0/1 | 15 | 870 |  |
| 10 | watchlist-seed-2-dismiss-alert | 17 |  |  |  | 637 |  |
| 11 | watchlist-open | 15 |  | 13/20 | 65 | 655 |  |
| 12 | watchlist-tap-1 | 37 |  | 1/1 | 16 | 649 |  |
| 13 | watchlist | 16 |  |  |  | 640 |  |
| 14 | research-policy-path-open | 14 |  | 16/28 | 113 | 661 |  |
| 15 | research-policy-path-tap-1 | 40 |  | 24/39 | 81 | 699 |  |
| 16 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 678 |  |
| 17 | research-policy-path | 16 |  |  |  | 679 |  |
| 18 | product-disclosures-open | 8148 |  | 28/38 | 200 | 537 | 1 errors |
| 19 | product-disclosures | 837 |  | 31/51 | 77 | 538 |  |
| 20 | published-savings-open | 16 |  | 15/22 | 200 | 567 |  |
| 21 | published-savings | 20 |  |  |  | 566 |  |
| 22 | published-td-open | 18 |  | 14/23 | 65 | 579 |  |
| 23 | published-td | 17 |  |  |  | 617 |  |
| 24 | savings-bands-open | 81 |  | 21/28 | 300 | 432 | 1 errors |
| 25 | savings-bands | 19 |  |  |  | 408 |  |
| 26 | projections-open | 52 |  | 16/25 | 400 | 275 | 2 errors |
| 27 | projections-scroll | 760 |  | 30/51 | 77 | 226 |  |
| 28 | projections | 44 |  |  |  | 293 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7121 |  | 18/26 | 200 | 435 | 1 errors |
| 30 | product-facts | 759 |  | 30/48 | 73 | 410 |  |
| 31 | rba-open | 18 |  | 16/21 | 93 | 443 |  |
| 32 | rba | 17 |  |  |  | 444 |  |
| 33 | market-open | 18 |  | 23/41 | 69 | 470 |  |
| 34 | market | 16 |  | 11/18 | 65 | 629 |  |
| 35 | rba-response-open | 4424 |  | 13/28 | 109 | 463 |  |
| 36 | rba-response | 16 |  |  |  | 463 |  |
| 37 | bank-behaviour-open | 14 |  | 17/28 | 133 | 481 |  |
| 38 | bank-behaviour | 20 |  |  |  | 485 |  |
| 39 | settings-open | 15 |  | 14/28 | 73 | 485 |  |
| 40 | settings | 2951 |  | 55/92 | 69 | 481 |  |
| 41 | td-after-scroll-open | 13 |  | 23/36 | 81 | 518 | boot js-start 439915, layout-mounted 440072, hydrated 440537, splash-hide 440537, cache-read 441823, core-ready 441846, manifest 445529, resolved 445627, market-core 489715, details-cache-read 506335, suitability-built 506335, post-refresh-wait 506364, rows-prepared 582453, search-index-idle 582453, detail-filters-idle 582453, leading-requested 582453, last-intent 582453, pricing-ready 583053, last-rows 583053, rates-ready 583464, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 163, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 33 |
| 42 | td-after-scroll-scroll | 735 |  | 33/50 | 69 | 521 |  |
| 43 | td-after-scroll | 14 |  |  |  | 521 |  |
| 44 | profile-open | 14 |  | 12/24 | 65 | 523 |  |
| 45 | profile-tap-id | 44 |  | 15/17 | 117 | 530 |  |
| 46 | profile-scroll | 2739 |  |  |  | 528 |  |
| 47 | profile | 14 |  |  |  | 527 |  |
| 48 | product-history-open | 7497 |  | 18/28 | 250 | 639 | 1 errors |
| 49 | product-history | 16 |  |  |  | 566 |  |
| 50 | bank-history-open | 21808 |  | 21/26 | 150 | 617 | no settle |
| 51 | bank-history | 2480 |  | 3/4 | 65 | 472 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7669 |  | 24/44 | 101 | 477 | 1 errors |
| 53 | mortgage-history-tap-1 | 13119 |  | 185/341 | 65 | 431 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 14 |  |  |  | 506 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 14:06:05.973 E/australianrates( 4929): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 14:09:43.145 E/australianrates( 8952): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 14:11:01.075 E/australianrates(10105): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 14:11:26.644 E/australianrates(10510): Not starting debugger since process cannot load the jdwp agent.
12-19 14:11:28.084 E/unknown:StateWrapperImpl(10510): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-19 14:12:10.580 E/australianrates(11092): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 14:15:51.448 E/australianrates(13880): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 14:17:09.258 E/australianrates(14850): Not starting debugger since process cannot load the jdwp agent.
```
