# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 18.3 s loading capture window · loading samples at least 16.1 s apart
- #51 bank-history: 15.8 s loading capture window · loading samples at least 11.5 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 11537 |  | 48/62 | 200 | 644 | 1 errors; start 2801ms |
| 2 | browse-open | 5081 |  | 15/20 | 200 | 688 |  |
| 3 | browse | 42 |  |  |  | 703 | boot js-start 74505, layout-mounted 75060, cache-read 75129, hydrated 75387, splash-hide 75387, manifest 76628, resolved 76708, core-fetched 80441, core-saved 81001, browse-ready 81069, market-core 81241, details-start 87870, rows-prepared 98420, search-index-idle 98420, detail-filters-idle 98420, leading-requested 98420, last-intent 98420, last-pricing 98772, leading-scoped 105916, leading-page 105916, pricing-ready 112847, last-rows 112847, rates-ready 117912, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12909, filter-runs 2, filter-rows 37409, filter-yields 42, filter-ms 4142, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 461 |
| 4 | save-alert-open | 37 |  |  |  | 712 |  |
| 5 | save-alert-tap-contains | 104 |  | 13/14 | 125 | 717 |  |
| 6 | save-alert | 27 |  |  |  | 719 |  |
| 7 | save-alert-dismiss-alert | 71 |  | 1/1 | 150 | 722 |  |
| 8 | watchlist-seed-open | 21 |  | 1/1 | 24 | 742 |  |
| 9 | watchlist-seed-2 | 57 |  | 3/4 | 97 | 809 |  |
| 10 | watchlist-seed-2-dismiss-alert | 21 |  |  |  | 617 |  |
| 11 | watchlist-open | 18 |  | 15/18 | 89 | 629 |  |
| 12 | watchlist-tap-1 | 54 |  | 1/1 | 16 | 634 |  |
| 13 | watchlist | 19 |  |  |  | 619 |  |
| 14 | research-policy-path-open | 19 |  | 18/27 | 150 | 636 |  |
| 15 | research-policy-path-tap-1 | 2405 |  | 27/38 | 101 | 668 |  |
| 16 | research-policy-path-tap-2 | 50 |  | 1/1 | 32 | 642 |  |
| 17 | research-policy-path | 21 |  |  |  | 642 |  |
| 18 | product-disclosures-open | 93 |  | 25/32 | 150 | 537 | 1 errors |
| 19 | product-disclosures | 834 |  | 28/46 | 81 | 536 |  |
| 20 | published-savings-open | 21 |  | 18/22 | 200 | 565 |  |
| 21 | published-savings | 27 |  |  |  | 564 |  |
| 22 | published-td-open | 26 |  | 16/21 | 77 | 576 |  |
| 23 | published-td | 21 |  |  |  | 577 |  |
| 24 | savings-bands-open | 6989 |  | 21/25 | 300 | 543 | 1 errors |
| 25 | savings-bands | 20 |  |  |  | 536 |  |
| 26 | projections-open | 8206 |  | 18/21 | 350 | 218 | 1 errors |
| 27 | projections-scroll | 786 |  | 13/22 | 85 | 240 |  |
| 28 | projections | 20 |  |  |  | 292 |  |
| 29 | product-facts-open | 7260 |  | 22/28 | 300 | 535 | 1 errors |
| 30 | product-facts | 745 |  | 14/24 | 61 | 535 |  |
| 31 | rba-open | 20 |  | 14/20 | 133 | 565 |  |
| 32 | rba | 26 |  |  |  | 567 |  |
| 33 | market-open | 20 |  | 26/38 | 69 | 592 |  |
| 34 | market | 24 |  |  |  | 592 |  |
| 35 | rba-response-open | 25 |  | 24/34 | 101 | 668 |  |
| 36 | rba-response | 22 |  |  |  | 497 |  |
| 37 | bank-behaviour-open | 18 |  | 16/24 | 200 | 481 |  |
| 38 | bank-behaviour | 19 |  |  |  | 474 |  |
| 39 | settings-open | 18 |  | 18/24 | 73 | 481 |  |
| 40 | settings | 3126 |  | 58/83 | 81 | 483 |  |
| 41 | td-after-scroll-open | 20 |  | 25/36 | 117 | 517 | boot js-start 466500, layout-mounted 466716, hydrated 467416, splash-hide 467416, cache-read 469257, core-ready 469281, manifest 472645, resolved 472670, market-core 518581, details-cache-read 546738, suitability-built 546739, post-refresh-wait 546966, rows-prepared 612509, search-index-idle 612509, detail-filters-idle 612509, leading-requested 612509, last-intent 612509, pricing-ready 613346, last-rows 613346, rates-ready 613992, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 9, filter-ms 296, sort-runs 1, sort-rows 3186, sort-yields 7, sort-ms 42 |
| 42 | td-after-scroll-scroll | 800 |  | 31/42 | 85 | 518 |  |
| 43 | td-after-scroll | 19 |  |  |  | 522 |  |
| 44 | profile-open | 17 |  | 14/21 | 69 | 525 |  |
| 45 | profile-tap-id | 53 |  | 12/15 | 105 | 525 |  |
| 46 | profile-scroll | 2756 |  |  |  | 525 |  |
| 47 | profile | 19 |  |  |  | 524 |  |
| 48 | product-history-open | 7990 |  | 21/27 | 300 | 541 | 1 errors |
| 49 | product-history | 24 |  |  |  | 541 |  |
| 50 | bank-history-open | 20576 |  | 21/27 | 117 | 591 | no settle |
| 51 | bank-history | 20319 |  | 3/4 | 97 | 709 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7498 |  | 30/44 | 129 | 559 | 1 errors |
| 53 | mortgage-history-tap-1 | 50 |  | 92/130 | 81 | 609 |  |
| 54 | mortgage-history | 21 |  |  |  | 594 |  |

## Errors

### 1 cold start
```
12-19 07:27:52.922 E/australianrates( 4703): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 07:31:52.379 E/australianrates( 8961): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 07:33:10.090 E/australianrates( 9937): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 07:33:42.790 E/australianrates(10354): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 07:34:25.784 E/australianrates(10920): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 07:38:15.216 E/australianrates(13684): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 07:39:47.474 E/australianrates(14683): Not starting debugger since process cannot load the jdwp agent.
```
