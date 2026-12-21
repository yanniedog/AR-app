# App explorer: 1.0.594 (650)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #48 bank-history-open: 19.4 s loading capture window · loading samples at least 17.4 s apart

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-21

Mode script | 56 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8832 |  | 40/59 | 200 | 653 | 1 errors; start 2276ms |
| 2 | browse-open | 2309 |  | 18/27 | 117 | 708 | boot js-start 73321, layout-mounted 73754, cache-read 73858, hydrated 74018, splash-hide 74018, manifest 75011, resolved 75145, core-fetched 77228, core-saved 77642, browse-ready 77679, market-core 77732, details-start 82004, rows-prepared 92250, search-index-idle 92250, detail-filters-idle 92250, leading-requested 92250, last-intent 92250, last-pricing 92423, leading-scoped 96267, leading-page 96267, pricing-ready 97581, last-rows 97581, rates-ready 99041, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4629, filter-runs 2, filter-rows 37458, filter-yields 25, filter-ms 983, sort-runs 1, sort-rows 2128, sort-yields 4, sort-ms 358 |
| 3 | browse | 26 |  |  |  | 710 |  |
| 4 | save-alert-open | 27 |  |  |  | 722 |  |
| 5 | save-alert-tap-contains | 75 |  | 13/18 | 117 | 724 |  |
| 6 | save-alert | 17 |  |  |  | 694 |  |
| 7 | save-alert-dismiss-alert | 56 |  | 4/4 | 150 | 772 |  |
| 8 | watchlist-seed-open | 17 |  | 3/3 | 150 | 920 |  |
| 9 | watchlist-seed-2 | 35 |  | 1/1 | 16 | 677 |  |
| 10 | watchlist-seed-2-dismiss-alert | 18 |  |  |  | 725 |  |
| 11 | watchlist-open | 12 |  | 9/20 | 69 | 724 |  |
| 12 | watchlist-tap-1 | 37 |  | 1/1 | 16 | 717 |  |
| 13 | watchlist | 13 |  |  |  | 717 |  |
| 14 | research-policy-path-open | 14 |  | 17/31 | 81 | 742 |  |
| 15 | research-policy-path-tap-1 | 2339 |  | 20/43 | 53 | 785 |  |
| 16 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 761 |  |
| 17 | research-policy-path | 14 |  |  |  | 759 |  |
| 18 | product-disclosures-open | 7250 |  | 24/42 | 150 | 631 | 1 errors |
| 19 | product-disclosures | 877 |  | 27/59 | 61 | 567 |  |
| 20 | published-td-open | 13 |  | 18/29 | 150 | 593 |  |
| 21 | published-td | 16 |  |  |  | 593 |  |
| 22 | savings-bands-open | 7209 |  | 18/29 | 200 | 564 | 1 errors |
| 23 | savings-bands | 14 |  |  |  | 565 |  |
| 24 | projections-open | 8396 |  | 15/25 | 350 | 243 | 2 errors |
| 25 | projections-scroll | 732 |  | 21/57 | 57 | 235 |  |
| 26 | projections | 14 |  |  |  | 295 | timeout waiting for {"label":"Regular repayment"} |
| 27 | product-facts-open | 62 |  | 19/30 | 250 | 436 | 1 errors |
| 28 | product-facts | 749 |  | 30/60 | 61 | 413 |  |
| 29 | rba-open | 16 |  | 13/19 | 150 | 446 |  |
| 30 | rba | 14 |  |  |  | 450 |  |
| 31 | market-open | 19 |  | 23/43 | 61 | 474 |  |
| 32 | market | 15 |  | 11/18 | 69 | 435 |  |
| 33 | rba-response-open | 2444 |  | 12/29 | 101 | 449 |  |
| 34 | rba-response | 14 |  |  |  | 447 |  |
| 35 | bank-behaviour-open | 15 |  | 16/24 | 200 | 472 |  |
| 36 | bank-behaviour | 16 |  |  |  | 469 |  |
| 37 | settings-open | 13 |  | 11/25 | 65 | 477 |  |
| 38 | settings | 2844 |  | 35/107 | 53 | 473 |  |
| 39 | td-after-scroll-open | 14 |  | 22/36 | 93 | 524 | boot js-start 412441, layout-mounted 412590, hydrated 413001, splash-hide 413001, cache-read 414110, core-ready 414128, manifest 417946, resolved 418157, market-core 456031, details-cache-read 469943, suitability-built 469943, post-refresh-wait 469993, rows-prepared 544595, search-index-idle 544595, detail-filters-idle 544595, leading-requested 544595, last-intent 544595, pricing-ready 545148, last-rows 545148, rates-ready 545680, pricing-starts 1, filter-runs 1, filter-rows 6328, filter-yields 6, filter-ms 225, sort-runs 1, sort-rows 3175, sort-yields 6, sort-ms 34 |
| 40 | td-after-scroll-scroll | 744 |  | 28/54 | 65 | 533 |  |
| 41 | td-after-scroll | 14 |  |  |  | 532 |  |
| 42 | profile-open | 15 |  | 11/26 | 48 | 539 |  |
| 43 | profile-tap-id | 33 |  | 14/19 | 129 | 538 |  |
| 44 | profile-scroll | 2744 |  |  |  | 538 |  |
| 45 | profile | 15 |  |  |  | 537 |  |
| 46 | product-history-open | 7544 |  | 19/29 | 300 | 634 | 1 errors |
| 47 | product-history | 18 |  |  |  | 570 |  |
| 48 | bank-history-open | 21535 |  | 15/26 | 150 | 428 | no settle |
| 49 | bank-history | 11 |  | 4/4 | 48 | 460 | timeout waiting for {"label":"Move detail"} |
| 50 | mortgage-history-open | 253 |  | 23/42 | 133 | 485 | 1 errors |
| 51 | mortgage-history-tap-1 | 10777 |  | 162/369 | 57 | 449 | not found: {"label":"30 days"} |
| 52 | mortgage-history | 13 |  |  |  | 519 | timeout waiting for {"contains":"Observed"} |
| 53 | unlisted-savings-filter-open | 4459 |  | 19/35 | 150 | 586 | boot js-start 697242, layout-mounted 697415, hydrated 697539, splash-hide 697539, cache-read 699035, core-ready 699064, manifest 702356, resolved 702412, details-cache-read 756738, suitability-built 756739, post-refresh-wait 756918, rows-prepared 790454, search-index-idle 790454, detail-filters-idle 790454, leading-requested 790454, last-intent 790454, pricing-ready 790855, last-rows 790855, rates-ready 791207, pricing-starts 1, filter-runs 1, filter-rows 2148, filter-yields 2, filter-ms 158, sort-runs 1, sort-rows 370, sort-yields 1, sort-ms 8 |
| 54 | unlisted-savings-filter-tap-1 | 28 |  | 15/15 | 250 | 593 |  |
| 55 | unlisted-savings-filter-tap-2 | 30 |  | 2/2 | 85 | 592 |  |
| 56 | unlisted-savings-filter | 12 |  |  |  | 588 |  |

## Errors

### 1 cold start
```
12-21 05:46:15.702 E/australianrates( 5293): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-21 05:49:42.101 E/australianrates( 9260): Not starting debugger since process cannot load the jdwp agent.
```

### 22 savings-bands-open
```
12-21 05:50:35.497 E/australianrates(10004): Not starting debugger since process cannot load the jdwp agent.
```

### 24 projections-open
```
12-21 05:51:06.041 E/australianrates(10459): Not starting debugger since process cannot load the jdwp agent.
12-21 05:51:07.112 E/unknown:StateWrapperImpl(10459): Race between StateWrapperImpl destruction and updateState
```

### 27 product-facts-open
```
12-21 05:51:55.556 E/australianrates(11236): Not starting debugger since process cannot load the jdwp agent.
```

### 46 product-history-open
```
12-21 05:55:25.707 E/australianrates(13982): Not starting debugger since process cannot load the jdwp agent.
```

### 50 mortgage-history-open
```
12-21 05:56:40.423 E/australianrates(14940): Not starting debugger since process cannot load the jdwp agent.
```
