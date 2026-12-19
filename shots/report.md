# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 17.7 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8755 |  | 78/110 | 150 | 644 | 4 errors; start 2013ms |
| 2 | browse-open | 28 |  | 18/27 | 65 | 716 | boot js-start 63575, layout-mounted 63945, cache-read 63998, hydrated 64156, splash-hide 64156, manifest 65180, resolved 65264, core-fetched 67430, core-saved 67931, browse-ready 67951, market-core 68022, details-start 75076, rows-prepared 85901, search-index-idle 85901, detail-filters-idle 85901, leading-requested 85901, last-intent 85901, last-pricing 86275, leading-scoped 89163, leading-page 89163, pricing-ready 90425, last-rows 90425, rates-ready 91562, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3558, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 823, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 203 |
| 3 | browse | 36 |  |  |  | 710 |  |
| 4 | save-alert-open | 31 |  |  |  | 717 |  |
| 5 | save-alert-tap-contains | 47 |  | 14/18 | 77 | 721 |  |
| 6 | save-alert | 17 |  |  |  | 758 |  |
| 7 | save-alert-dismiss-alert | 51 |  | 4/4 | 250 | 778 |  |
| 8 | watchlist-seed-open | 16 |  |  |  | 599 |  |
| 9 | watchlist-seed-2 | 2353 |  | 3/3 | 200 | 644 |  |
| 10 | watchlist-seed-2-dismiss-alert | 17 |  |  |  | 751 |  |
| 11 | watchlist-open | 14 |  | 10/19 | 53 | 775 |  |
| 12 | watchlist-tap-1 | 37 |  | 0/1 | 15 | 756 |  |
| 13 | watchlist | 17 |  |  |  | 755 |  |
| 14 | research-policy-path-open | 15 |  | 14/28 | 101 | 772 |  |
| 15 | research-policy-path-tap-1 | 42 |  | 22/40 | 65 | 805 |  |
| 16 | research-policy-path-tap-2 | 48 |  | 1/1 | 16 | 779 |  |
| 17 | research-policy-path | 15 |  |  |  | 777 |  |
| 18 | product-disclosures-open | 7591 |  | 23/41 | 89 | 626 | 1 errors |
| 19 | product-disclosures | 757 |  | 24/61 | 53 | 562 |  |
| 20 | published-savings-open | 16 |  | 18/23 | 150 | 592 |  |
| 21 | published-savings | 20 |  |  |  | 593 |  |
| 22 | published-td-open | 18 |  | 13/23 | 36 | 612 |  |
| 23 | published-td | 17 |  |  |  | 605 |  |
| 24 | savings-bands-open | 7591 |  | 17/29 | 200 | 584 | 1 errors |
| 25 | savings-bands | 18 |  |  |  | 561 |  |
| 26 | projections-open | 63 |  | 13/21 | 300 | 236 | 1 errors |
| 27 | projections-scroll | 788 |  | 26/57 | 65 | 186 |  |
| 28 | projections | 16 |  |  |  | 291 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7477 |  | 16/30 | 200 | 632 | 1 errors |
| 30 | product-facts | 756 |  | 25/61 | 53 | 560 |  |
| 31 | rba-open | 16 |  | 12/25 | 105 | 594 |  |
| 32 | rba | 19 |  |  |  | 596 |  |
| 33 | market-open | 35 |  | 35/64 | 57 | 626 |  |
| 34 | market | 15 |  |  |  | 437 |  |
| 35 | rba-response-open | 17 |  | 17/33 | 89 | 444 |  |
| 36 | rba-response | 19 |  |  |  | 435 |  |
| 37 | bank-behaviour-open | 14 |  | 19/29 | 125 | 465 |  |
| 38 | bank-behaviour | 17 |  |  |  | 459 |  |
| 39 | settings-open | 15 |  | 12/24 | 81 | 468 |  |
| 40 | settings | 2938 |  | 41/108 | 61 | 465 |  |
| 41 | td-after-scroll-open | 16 |  | 22/37 | 101 | 518 | boot js-start 435154, layout-mounted 435314, hydrated 435409, splash-hide 435409, cache-read 437105, core-ready 437125, manifest 440907, resolved 440924, market-core 484999, details-cache-read 493304, suitability-built 493304, post-refresh-wait 493332, rows-prepared 573074, search-index-idle 573074, detail-filters-idle 573074, leading-requested 573074, last-intent 573074, pricing-ready 573552, last-rows 573552, rates-ready 573972, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 132, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 31 |
| 42 | td-after-scroll-scroll | 763 |  | 26/59 | 69 | 524 |  |
| 43 | td-after-scroll | 17 |  |  |  | 527 |  |
| 44 | profile-open | 15 |  | 17/23 | 73 | 532 |  |
| 45 | profile-tap-id | 41 |  | 13/20 | 101 | 530 |  |
| 46 | profile-scroll | 2738 |  |  |  | 534 |  |
| 47 | profile | 15 |  |  |  | 533 |  |
| 48 | product-history-open | 7839 |  | 16/29 | 250 | 630 | 1 errors |
| 49 | product-history | 16 |  |  |  | 566 |  |
| 50 | bank-history-open | 20022 |  | 16/24 | 150 | 619 | no settle |
| 51 | bank-history | 14 |  | 2/4 | 48 | 460 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7013 |  | 24/43 | 133 | 680 | 1 errors |
| 53 | mortgage-history-tap-1 | 6740 |  | 161/351 | 61 | 420 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 13 |  |  |  | 547 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 12:34:48.802 E/australianrates( 4764): Not starting debugger since process cannot load the jdwp agent.
12-19 12:34:58.549 E/unknown:SurfaceMountingManager( 4764): Stopping surface [1]
12-19 12:34:58.553 E/unknown:SurfaceMountingManager( 4764): Surface [1] was stopped on SurfaceMountingManager.
12-19 12:34:58.571 E/unknown:IntBufferBatchMountItem( 4764): Skipping batch of MountItems; was stopped [1].
```

### 18 product-disclosures-open
```
12-19 12:38:26.638 E/australianrates( 8749): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 12:39:44.351 E/australianrates( 9791): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 12:40:15.827 E/australianrates(10234): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 12:41:00.992 E/australianrates(10914): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 12:44:38.760 E/australianrates(13711): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 12:45:53.681 E/australianrates(14650): Not starting debugger since process cannot load the jdwp agent.
```
