# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.6 s loading capture window · loading samples at least 17.6 s apart
- #57 mortgage-history-tap-1: 19.3 s loading capture window · loading samples at least 13.4 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9391 |  | 43/61 | 200 | 603 | 1 errors; start 2305ms |
| 2 | browse-open | 57 |  | 15/20 | 150 | 657 | boot js-start 74161, layout-mounted 74507, cache-read 74626, hydrated 74821, splash-hide 74821, manifest 76082, resolved 76105, core-fetched 78410, core-saved 78992, browse-ready 79048, market-core 79192, details-start 85095, rows-prepared 94867, search-index-idle 94867, detail-filters-idle 94867, leading-requested 94867, last-intent 94867, last-pricing 95123, leading-scoped 96610, leading-page 96610, pricing-ready 102711, last-rows 102711, rates-ready 105060, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6801, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 1470, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 701 |
| 3 | browse | 30 |  |  |  | 663 |  |
| 4 | browse-changelog-list | 38 |  |  |  | 670 |  |
| 5 | browse-changelog-target | 20 |  |  |  | 675 |  |
| 6 | browse-changelog-close | 2601 |  | 3/3 | 101 | 771 |  |
| 7 | save-alert-open | 21 |  |  |  | 558 |  |
| 8 | save-alert-tap-contains | 70 |  | 12/16 | 105 | 573 |  |
| 9 | save-alert | 15 |  |  |  | 661 |  |
| 10 | save-alert-dismiss-alert | 49 |  | 1/1 | 150 | 696 |  |
| 11 | watchlist-seed-open | 22 |  |  |  | 718 |  |
| 12 | watchlist-seed-2 | 54 |  | 1/1 | 16 | 733 |  |
| 13 | watchlist-seed-2-dismiss-alert | 15 |  |  |  | 713 |  |
| 14 | watchlist-open | 14 |  | 12/20 | 85 | 737 |  |
| 15 | watchlist-tap-1 | 43 |  | 1/1 | 18 | 729 |  |
| 16 | watchlist | 16 |  |  |  | 719 |  |
| 17 | research-policy-path-open | 16 |  | 18/30 | 113 | 734 |  |
| 18 | research-policy-path-tap-1 | 39 |  | 23/39 | 61 | 767 |  |
| 19 | research-policy-path-tap-2 | 39 |  | 0/1 | 13 | 745 |  |
| 20 | research-policy-path | 16 |  |  |  | 742 |  |
| 21 | product-disclosures-open | 7456 |  | 25/40 | 150 | 588 | 1 errors |
| 22 | product-disclosures | 785 |  | 31/55 | 65 | 528 |  |
| 23 | published-td-open | 16 |  | 19/26 | 200 | 551 |  |
| 24 | published-td | 18 |  |  |  | 550 |  |
| 25 | savings-bands-open | 7778 |  | 19/31 | 250 | 503 | 1 errors |
| 26 | savings-bands | 18 |  |  |  | 504 |  |
| 27 | projections-open | 7504 |  | 17/24 | 350 | 225 | 1 errors |
| 28 | projections-scroll | 745 |  | 27/52 | 69 | 224 |  |
| 29 | projections | 15 |  |  |  | 291 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 6689 |  | 20/27 | 250 | 571 | 1 errors |
| 31 | product-facts | 871 |  | 30/52 | 65 | 527 |  |
| 32 | rba-open | 22 |  | 15/22 | 97 | 560 |  |
| 33 | rba | 22 |  |  |  | 560 |  |
| 34 | market-open | 19 |  | 23/40 | 77 | 403 |  |
| 35 | market | 17 |  |  |  | 560 |  |
| 36 | rba-response-open | 15 |  | 21/39 | 89 | 465 |  |
| 37 | rba-response | 17 |  |  |  | 466 |  |
| 38 | bank-behaviour-open | 15 |  | 13/27 | 150 | 474 |  |
| 39 | bank-behaviour | 16 |  |  |  | 473 |  |
| 40 | settings-open | 2200 |  | 14/25 | 77 | 485 |  |
| 41 | settings | 2911 |  | 47/86 | 69 | 487 |  |
| 42 | settings-changelog-list | 15 |  | 113/247 | 57 | 489 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 487 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 488 |  |
| 45 | td-after-scroll-open | 15 |  | 23/37 | 101 | 550 | boot js-start 483777, layout-mounted 483947, hydrated 484437, splash-hide 484437, cache-read 485686, core-ready 485708, manifest 489340, resolved 489354, market-core 534193, details-cache-read 554544, suitability-built 554545, post-refresh-wait 554594, rows-prepared 706131, search-index-idle 706131, detail-filters-idle 706131, leading-requested 706131, last-intent 706131, pricing-ready 706715, last-rows 706715, rates-ready 707172, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 6, filter-ms 192, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 35 |
| 46 | td-after-scroll-scroll | 748 |  | 31/53 | 65 | 548 |  |
| 47 | td-after-scroll | 16 |  |  |  | 546 |  |
| 48 | profile-open | 15 |  | 14/25 | 57 | 550 |  |
| 49 | profile-tap-id | 40 |  | 16/18 | 150 | 551 |  |
| 50 | profile-scroll | 2750 |  |  |  | 551 |  |
| 51 | profile | 14 |  |  |  | 550 |  |
| 52 | product-history-open | 7595 |  | 21/28 | 300 | 592 | 1 errors |
| 53 | product-history | 18 |  |  |  | 532 |  |
| 54 | bank-history-open | 21783 |  | 17/24 | 150 | 408 | no settle |
| 55 | bank-history | 8796 |  | 5/5 | 48 | 447 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7607 |  | 27/43 | 101 | 463 | 1 errors |
| 57 | mortgage-history-tap-1 | 21470 |  | 186/336 | 69 | 544 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 13 |  |  |  | 458 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 12 |  | 22/35 | 150 | 571 | boot js-start 869994, layout-mounted 870162, hydrated 870223, splash-hide 870223, cache-read 872256, core-ready 872314, manifest 875778, resolved 875914, details-cache-read 944556, suitability-built 944557, post-refresh-wait 945008, rows-prepared 968320, search-index-idle 968320, detail-filters-idle 968320, leading-requested 968320, last-intent 968320, pricing-ready 968840, last-rows 968840, rates-ready 969150, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 62, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 6 |
| 60 | unlisted-savings-filter-tap-1 | 2215 |  | 15/16 | 200 | 564 |  |
| 61 | unlisted-savings-filter-tap-2 | 35 |  | 2/2 | 38 | 566 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 556 |  |

## Errors

### 1 cold start
```
12-26 05:54:39.083 E/australianrates( 5065): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 05:59:10.691 E/australianrates( 9575): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 06:00:06.685 E/australianrates(10312): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 06:00:39.197 E/australianrates(11100): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 06:01:29.005 E/australianrates(11756): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 06:06:30.347 E/australianrates(15361): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 06:07:55.160 E/australianrates(16348): Not starting debugger since process cannot load the jdwp agent.
```
