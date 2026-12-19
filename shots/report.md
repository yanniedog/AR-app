# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 18.7 s loading capture window · loading samples at least 16.5 s apart
- #51 bank-history: 18.7 s loading capture window · loading samples at least 16.5 s apart
- #53 mortgage-history-tap-1: 18.6 s loading capture window · loading samples at least 16.5 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 8

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15108 |  | 52/59 | 250 | 431 | 1 errors; start 3936ms |
| 2 | browse-open | 36 |  | 30/37 | 150 | 688 | 3 errors |
| 3 | browse | 34 |  | 2/2 | 77 | 697 | boot js-start 93718, layout-mounted 94491, cache-read 94623, hydrated 95056, splash-hide 95056, manifest 96465, resolved 96702, core-fetched 102272, core-saved 103122, browse-ready 103197, market-core 103586, details-start 110617, rows-prepared 120825, search-index-idle 120825, detail-filters-idle 120825, leading-requested 120825, last-intent 120825, last-pricing 122049, leading-scoped 124206, leading-page 124206, pricing-ready 127432, last-rows 127432, rates-ready 141791, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 73, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3947, filter-runs 2, filter-rows 37409, filter-yields 68, filter-ms 12245, sort-runs 1, sort-rows 2125, sort-yields 8, sort-ms 1302 |
| 4 | save-alert-open | 38 |  |  |  | 705 |  |
| 5 | save-alert-tap-contains | 123 |  | 14/16 | 117 | 710 |  |
| 6 | save-alert | 45 |  |  |  | 711 |  |
| 7 | save-alert-dismiss-alert | 113 |  | 1/2 | 150 | 714 |  |
| 8 | watchlist-seed-open | 75 |  | 1/1 | 34 | 721 |  |
| 9 | watchlist-seed-2 | 70 |  | 1/1 | 25 | 725 |  |
| 10 | watchlist-seed-2-dismiss-alert | 22 |  | 3/3 | 150 | 742 |  |
| 11 | watchlist-open | 22 |  | 14/19 | 150 | 868 |  |
| 12 | watchlist-tap-1 | 58 |  | 1/1 | 32 | 867 |  |
| 13 | watchlist | 22 |  |  |  | 842 |  |
| 14 | research-policy-path-open | 22 |  | 16/24 | 133 | 865 |  |
| 15 | research-policy-path-tap-1 | 2586 |  | 26/38 | 101 | 911 |  |
| 16 | research-policy-path-tap-2 | 58 |  | 1/1 | 32 | 888 |  |
| 17 | research-policy-path | 22 |  |  |  | 887 |  |
| 18 | product-disclosures-open | 8215 |  | 30/36 | 250 | 537 | 1 errors |
| 19 | product-disclosures | 804 |  | 33/44 | 77 | 538 |  |
| 20 | published-savings-open | 23 |  | 14/18 | 650 | 564 |  |
| 21 | published-savings | 24 |  |  |  | 564 |  |
| 22 | published-td-open | 25 |  | 15/19 | 81 | 576 |  |
| 23 | published-td | 25 |  |  |  | 577 |  |
| 24 | savings-bands-open | 2793 |  | 18/23 | 350 | 534 | 1 errors |
| 25 | savings-bands | 25 |  |  |  | 537 |  |
| 26 | projections-open | 9062 |  | 21/25 | 600 | 221 | 1 errors |
| 27 | projections-scroll | 846 |  | 30/43 | 93 | 259 |  |
| 28 | projections | 22 |  |  |  | 300 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 8102 |  | 19/27 | 450 | 543 | 1 errors |
| 30 | product-facts | 738 |  | 14/24 | 73 | 538 |  |
| 31 | rba-open | 40 |  | 15/21 | 113 | 566 |  |
| 32 | rba | 28 |  |  |  | 568 |  |
| 33 | market-open | 2325 |  | 27/35 | 93 | 593 |  |
| 34 | market | 26 |  |  |  | 592 |  |
| 35 | rba-response-open | 24 |  | 18/27 | 150 | 482 |  |
| 36 | rba-response | 22 |  |  |  | 701 |  |
| 37 | bank-behaviour-open | 2331 |  | 19/26 | 250 | 714 |  |
| 38 | bank-behaviour | 33 |  |  |  | 718 |  |
| 39 | settings-open | 19 |  | 15/24 | 89 | 507 |  |
| 40 | settings | 3182 |  | 49/68 | 89 | 500 |  |
| 41 | td-after-scroll-open | 21 |  | 29/33 | 117 | 535 | boot js-start 516505, layout-mounted 516747, hydrated 517507, splash-hide 517507, cache-read 519869, core-ready 519899, manifest 523579, resolved 523619, market-core 571848, details-cache-read 614029, suitability-built 614030, post-refresh-wait 614303, rows-prepared 672794, search-index-idle 672794, detail-filters-idle 672794, leading-requested 672794, last-intent 672794, pricing-ready 673558, last-rows 673558, rates-ready 674220, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 9, filter-ms 276, sort-runs 1, sort-rows 3186, sort-yields 8, sort-ms 48 |
| 42 | td-after-scroll-scroll | 713 |  | 15/22 | 77 | 534 |  |
| 43 | td-after-scroll | 20 |  |  |  | 534 |  |
| 44 | profile-open | 19 |  | 14/21 | 89 | 535 |  |
| 45 | profile-tap-id | 59 |  | 12/13 | 150 | 536 |  |
| 46 | profile-scroll | 2763 |  |  |  | 535 |  |
| 47 | profile | 21 |  |  |  | 537 |  |
| 48 | product-history-open | 7755 |  | 19/28 | 250 | 546 | 1 errors |
| 49 | product-history | 26 |  |  |  | 543 |  |
| 50 | bank-history-open | 21026 |  | 19/28 | 150 | 588 | no settle |
| 51 | bank-history | 21063 |  |  |  | 509 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 151 |  | 19/25 | 500 | 561 | 1 errors |
| 53 | mortgage-history-tap-1 | 21013 |  | 165/249 | 81 | 594 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 11705 |  | 5/7 | 109 | 694 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 01:17:53.138 E/australianrates( 4884): Not starting debugger since process cannot load the jdwp agent.
```

### 2 browse-open
```
12-19 01:18:19.714 E/unknown:SurfaceMountingManager( 4884): Stopping surface [1]
12-19 01:18:19.719 E/unknown:SurfaceMountingManager( 4884): Surface [1] was stopped on SurfaceMountingManager.
12-19 01:18:19.775 E/unknown:IntBufferBatchMountItem( 4884): Skipping batch of MountItems; was stopped [1].
```

### 18 product-disclosures-open
```
12-19 01:22:03.499 E/australianrates( 9048): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 01:23:30.100 E/australianrates(10062): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 01:24:01.578 E/australianrates(10483): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 01:24:57.010 E/australianrates(11131): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 01:28:59.461 E/australianrates(13985): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 01:30:34.782 E/australianrates(14989): Not starting debugger since process cannot load the jdwp agent.
```
