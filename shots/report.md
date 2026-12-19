# App explorer: 1.0.585 (641)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #51 bank-history: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #50 bank-history-open: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #53 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.8 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 13253 |  | 50/61 | 300 | 662 | 1 errors; start 3417ms |
| 2 | browse-open | 49 |  | 14/18 | 400 | 683 |  |
| 3 | browse | 49 |  | 2/2 | 32 | 697 | boot js-start 76146, layout-mounted 76763, cache-read 76866, hydrated 77167, splash-hide 77167, manifest 77918, resolved 78347, core-fetched 83604, core-saved 84199, browse-ready 84234, market-core 84316, details-start 91424, rows-prepared 103219, search-index-idle 103219, detail-filters-idle 103219, leading-requested 103219, last-intent 103219, last-pricing 103849, leading-scoped 116323, leading-page 116323, pricing-ready 119433, last-rows 119433, rates-ready 122593, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 68, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14401, filter-runs 2, filter-rows 37409, filter-yields 36, filter-ms 2337, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 575 |
| 4 | save-alert-open | 42 |  |  |  | 709 |  |
| 5 | save-alert-tap-contains | 93 |  | 14/16 | 93 | 719 |  |
| 6 | save-alert | 38 |  |  |  | 719 |  |
| 7 | save-alert-dismiss-alert | 68 |  | 1/1 | 150 | 721 |  |
| 8 | watchlist-seed-open | 22 |  | 1/1 | 30 | 729 |  |
| 9 | watchlist-seed-2 | 53 |  | 1/1 | 16 | 732 |  |
| 10 | watchlist-seed-2-dismiss-alert | 17 |  |  |  | 737 |  |
| 11 | watchlist-open | 18 |  | 11/19 | 109 | 846 |  |
| 12 | watchlist-tap-1 | 2259 |  | 1/1 | 19 | 848 |  |
| 13 | watchlist | 19 |  |  |  | 835 |  |
| 14 | research-policy-path-open | 17 |  | 14/27 | 97 | 857 |  |
| 15 | research-policy-path-tap-1 | 2437 |  | 27/41 | 81 | 902 |  |
| 16 | research-policy-path-tap-2 | 46 |  | 1/1 | 18 | 881 |  |
| 17 | research-policy-path | 17 |  |  |  | 882 |  |
| 18 | product-disclosures-open | 6969 |  | 23/33 | 250 | 532 | 1 errors |
| 19 | product-disclosures | 750 |  | 31/49 | 69 | 533 |  |
| 20 | published-savings-open | 24 |  | 14/21 | 250 | 561 |  |
| 21 | published-savings | 18 |  |  |  | 558 |  |
| 22 | published-td-open | 23 |  | 14/19 | 65 | 569 |  |
| 23 | published-td | 24 |  |  |  | 570 |  |
| 24 | savings-bands-open | 7392 |  | 25/29 | 300 | 531 | 1 errors |
| 25 | savings-bands | 20 |  |  |  | 532 |  |
| 26 | projections-open | 61 |  | 9/12 | 550 | 237 | 1 errors |
| 27 | projections-scroll | 789 |  | 32/47 | 81 | 185 |  |
| 28 | projections | 25 |  |  |  | 290 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 80 |  | 20/27 | 400 | 537 | 1 errors |
| 30 | product-facts | 750 |  | 34/51 | 69 | 531 |  |
| 31 | rba-open | 34 |  | 13/20 | 133 | 561 |  |
| 32 | rba | 25 |  |  |  | 561 |  |
| 33 | market-open | 2392 |  | 25/36 | 85 | 587 |  |
| 34 | market | 19 |  |  |  | 586 |  |
| 35 | rba-response-open | 18 |  | 23/29 | 150 | 602 |  |
| 36 | rba-response | 18 |  |  |  | 477 |  |
| 37 | bank-behaviour-open | 18 |  | 20/24 | 200 | 729 |  |
| 38 | bank-behaviour | 25 |  |  |  | 707 |  |
| 39 | settings-open | 18 |  | 14/25 | 65 | 500 |  |
| 40 | settings | 2975 |  | 52/83 | 73 | 502 |  |
| 41 | td-after-scroll-open | 24 |  | 25/37 | 133 | 523 | boot js-start 474004, layout-mounted 474218, hydrated 474841, splash-hide 474841, cache-read 476343, core-ready 476371, manifest 480149, resolved 480174, market-core 522682, details-cache-read 570964, suitability-built 570965, post-refresh-wait 571265, rows-prepared 618886, search-index-idle 618886, detail-filters-idle 618886, leading-requested 618886, last-intent 618886, pricing-ready 619587, last-rows 619587, rates-ready 620211, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 9, filter-ms 230, sort-runs 1, sort-rows 3186, sort-yields 9, sort-ms 105 |
| 42 | td-after-scroll-scroll | 744 |  | 35/48 | 77 | 528 |  |
| 43 | td-after-scroll | 18 |  |  |  | 527 |  |
| 44 | profile-open | 18 |  | 14/24 | 81 | 529 |  |
| 45 | profile-tap-id | 48 |  | 15/17 | 109 | 529 |  |
| 46 | profile-scroll | 2751 |  |  |  | 529 |  |
| 47 | profile | 17 |  |  |  | 529 |  |
| 48 | product-history-open | 7553 |  | 21/27 | 350 | 536 | 1 errors |
| 49 | product-history | 23 |  |  |  | 536 |  |
| 50 | bank-history-open | 20227 |  | 21/24 | 150 | 583 | no settle |
| 51 | bank-history | 20249 |  |  |  | 593 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 8163 |  | 23/34 | 200 | 548 | 1 errors |
| 53 | mortgage-history-tap-1 | 20104 |  | 179/289 | 69 | 594 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 8971 |  | 5/7 | 97 | 685 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 05:45:49.795 E/australianrates( 4726): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 05:49:46.260 E/australianrates( 8929): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 05:51:06.892 E/australianrates( 9931): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 05:51:40.555 E/australianrates(10362): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 05:52:28.496 E/australianrates(11067): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 05:56:13.110 E/australianrates(13854): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 05:57:44.237 E/australianrates(14895): Not starting debugger since process cannot load the jdwp agent.
```
