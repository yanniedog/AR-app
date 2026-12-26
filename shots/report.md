# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.9 s loading capture window · loading samples at least 17.9 s apart
- #58 mortgage-history: 17.8 s loading capture window · loading samples at least 15.7 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9603 |  | 44/68 | 200 | 608 | 1 errors; start 2448ms |
| 2 | browse-open | 30 |  | 14/24 | 133 | 655 |  |
| 3 | browse | 27 |  |  |  | 661 | boot js-start 72410, layout-mounted 72746, cache-read 72891, hydrated 73053, splash-hide 73053, manifest 74428, resolved 74465, core-fetched 76937, core-saved 77291, browse-ready 77323, market-core 77379, details-start 82983, rows-prepared 93479, search-index-idle 93479, detail-filters-idle 93479, leading-requested 93479, last-intent 93479, last-pricing 93792, leading-scoped 95884, leading-page 95884, pricing-ready 102827, last-rows 102827, rates-ready 105758, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8342, filter-runs 2, filter-rows 36294, filter-yields 31, filter-ms 2357, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 408 |
| 4 | browse-changelog-list | 29 |  |  |  | 675 |  |
| 5 | browse-changelog-target | 17 |  |  |  | 680 |  |
| 6 | browse-changelog-close | 5226 |  | 3/3 | 81 | 788 |  |
| 7 | save-alert-open | 13 |  |  |  | 921 |  |
| 8 | save-alert-tap-contains | 57 |  | 14/17 | 109 | 642 |  |
| 9 | save-alert | 19 |  |  |  | 661 |  |
| 10 | save-alert-dismiss-alert | 49 |  | 3/4 | 150 | 697 |  |
| 11 | watchlist-seed-open | 19 |  |  |  | 731 |  |
| 12 | watchlist-seed-2 | 44 |  | 0/1 | 12 | 742 |  |
| 13 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 774 |  |
| 14 | watchlist-open | 14 |  | 12/20 | 85 | 740 |  |
| 15 | watchlist-tap-1 | 36 |  | 1/1 | 16 | 754 |  |
| 16 | watchlist | 16 |  |  |  | 731 |  |
| 17 | research-policy-path-open | 14 |  | 16/28 | 97 | 744 |  |
| 18 | research-policy-path-tap-1 | 43 |  | 24/42 | 69 | 779 |  |
| 19 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 753 |  |
| 20 | research-policy-path | 16 |  |  |  | 751 |  |
| 21 | product-disclosures-open | 7935 |  | 27/42 | 200 | 582 | 1 errors |
| 22 | product-disclosures | 701 |  | 15/26 | 69 | 523 |  |
| 23 | published-td-open | 18 |  | 18/27 | 200 | 546 |  |
| 24 | published-td | 18 |  |  |  | 546 |  |
| 25 | savings-bands-open | 8378 |  | 25/29 | 300 | 505 | 1 errors |
| 26 | savings-bands | 23 |  |  |  | 500 |  |
| 27 | projections-open | 7383 |  | 16/20 | 500 | 280 | 1 errors |
| 28 | projections-scroll | 776 |  | 25/52 | 81 | 230 |  |
| 29 | projections | 13 |  |  |  | 274 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7213 |  | 23/32 | 250 | 582 | 1 errors |
| 31 | product-facts | 780 |  | 31/53 | 65 | 521 |  |
| 32 | rba-open | 17 |  | 13/19 | 109 | 554 |  |
| 33 | rba | 16 |  |  |  | 554 |  |
| 34 | market-open | 16 |  | 26/41 | 69 | 393 |  |
| 35 | market | 21 |  |  |  | 496 |  |
| 36 | rba-response-open | 18 |  | 22/32 | 85 | 451 |  |
| 37 | rba-response | 20 |  |  |  | 456 |  |
| 38 | bank-behaviour-open | 16 |  | 14/26 | 150 | 474 |  |
| 39 | bank-behaviour | 16 |  |  |  | 475 |  |
| 40 | settings-open | 2242 |  | 12/26 | 69 | 483 |  |
| 41 | settings | 2898 |  | 43/84 | 73 | 483 |  |
| 42 | settings-changelog-list | 16 |  | 115/254 | 57 | 488 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 486 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 487 |  |
| 45 | td-after-scroll-open | 13 |  | 24/37 | 105 | 537 | boot js-start 483741, layout-mounted 483930, hydrated 484047, splash-hide 484047, cache-read 485777, core-ready 485800, manifest 489437, resolved 489451, market-core 533316, details-cache-read 554777, suitability-built 554778, post-refresh-wait 554874, rows-prepared 705874, search-index-idle 705874, detail-filters-idle 705874, leading-requested 705874, last-intent 705874, pricing-ready 706455, last-rows 706455, rates-ready 706881, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 7, filter-ms 173, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 34 |
| 46 | td-after-scroll-scroll | 749 |  | 30/48 | 81 | 544 |  |
| 47 | td-after-scroll | 16 |  |  |  | 544 |  |
| 48 | profile-open | 14 |  | 11/25 | 65 | 548 |  |
| 49 | profile-tap-id | 32 |  | 14/17 | 101 | 551 |  |
| 50 | profile-scroll | 2746 |  |  |  | 549 |  |
| 51 | profile | 14 |  |  |  | 549 |  |
| 52 | product-history-open | 7048 |  | 19/29 | 250 | 550 | 1 errors |
| 53 | product-history | 15 |  |  |  | 527 |  |
| 54 | bank-history-open | 22160 |  |  |  | 576 | no settle |
| 55 | bank-history | 8790 |  | 3/4 | 81 | 443 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 8019 |  | 28/45 | 150 | 457 | 1 errors |
| 57 | mortgage-history-tap-1 | 20061 |  | 97/169 | 69 | 462 | no settle |
| 58 | mortgage-history | 20021 |  | 1/3 | 81 | 427 | no settle |
| 59 | unlisted-savings-filter-open | 12 |  | 19/32 | 125 | 571 | boot js-start 870652, layout-mounted 870852, hydrated 870852, splash-hide 870852, cache-read 872893, core-ready 872917, manifest 876411, resolved 876440, details-cache-read 943745, suitability-built 943745, post-refresh-wait 943989, rows-prepared 946689, search-index-idle 946689, detail-filters-idle 946689, leading-requested 946689, last-intent 946689, pricing-ready 947208, last-rows 947208, rates-ready 947664, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 163, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 86 |
| 60 | unlisted-savings-filter-tap-1 | 4682 |  | 13/16 | 250 | 578 |  |
| 61 | unlisted-savings-filter-tap-2 | 43 |  | 1/2 | 32 | 560 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 556 |  |

## Errors

### 1 cold start
```
12-25 23:47:19.612 E/australianrates( 4952): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 23:51:52.378 E/australianrates( 9592): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 23:52:48.385 E/australianrates(10344): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 23:53:21.506 E/australianrates(10918): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 23:54:11.595 E/australianrates(11556): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 23:59:12.365 E/australianrates(15168): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 00:00:38.322 E/australianrates(16190): Not starting debugger since process cannot load the jdwp agent.
```
