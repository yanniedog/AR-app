# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 19.8 s loading capture window · loading samples at least 17.7 s apart
- #54 bank-history-open: 19.7 s loading capture window · loading samples at least 17.6 s apart
- #58 mortgage-history: 17.9 s loading capture window · loading samples at least 13.4 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8248 |  | 45/56 | 250 | 619 | 1 errors; start 1707ms |
| 2 | browse-open | 43 |  | 19/25 | 125 | 661 | boot js-start 69989, layout-mounted 70200, cache-read 70274, hydrated 70385, splash-hide 70385, manifest 71326, resolved 71556, core-fetched 73775, core-saved 74157, browse-ready 74190, market-core 74244, details-start 80393, rows-prepared 89835, search-index-idle 89835, detail-filters-idle 89835, leading-requested 89835, last-intent 89835, last-pricing 90171, leading-scoped 92255, leading-page 92255, pricing-ready 96726, last-rows 96726, rates-ready 98701, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5896, filter-runs 2, filter-rows 36294, filter-yields 28, filter-ms 1441, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 382 |
| 3 | browse | 32 |  |  |  | 668 |  |
| 4 | browse-changelog-list | 29 |  |  |  | 667 |  |
| 5 | browse-changelog-target | 17 |  |  |  | 673 |  |
| 6 | browse-changelog-close | 4563 |  | 3/3 | 65 | 765 |  |
| 7 | save-alert-open | 13 |  |  |  | 895 |  |
| 8 | save-alert-tap-contains | 43 |  | 12/17 | 109 | 637 |  |
| 9 | save-alert | 14 |  |  |  | 654 |  |
| 10 | save-alert-dismiss-alert | 40 |  | 1/1 | 105 | 680 |  |
| 11 | watchlist-seed-open | 14 |  |  |  | 727 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 16 | 738 |  |
| 13 | watchlist-seed-2-dismiss-alert | 19 |  |  |  | 769 |  |
| 14 | watchlist-open | 14 |  | 12/22 | 69 | 730 |  |
| 15 | watchlist-tap-1 | 41 |  | 1/1 | 16 | 732 |  |
| 16 | watchlist | 15 |  |  |  | 721 |  |
| 17 | research-policy-path-open | 14 |  | 14/25 | 101 | 736 |  |
| 18 | research-policy-path-tap-1 | 2336 |  | 22/42 | 73 | 773 |  |
| 19 | research-policy-path-tap-2 | 38 |  | 0/1 | 13 | 745 |  |
| 20 | research-policy-path | 15 |  |  |  | 742 |  |
| 21 | product-disclosures-open | 7421 |  | 25/43 | 150 | 381 | 1 errors |
| 22 | product-disclosures | 752 |  | 33/56 | 65 | 384 |  |
| 23 | published-td-open | 14 |  | 22/30 | 150 | 408 |  |
| 24 | published-td | 20 |  |  |  | 407 |  |
| 25 | savings-bands-open | 7526 |  | 22/28 | 250 | 499 | 1 errors |
| 26 | savings-bands | 20 |  |  |  | 500 |  |
| 27 | projections-open | 62 |  | 14/25 | 350 | 243 | 3 errors |
| 28 | projections-scroll | 745 |  | 28/53 | 69 | 182 |  |
| 29 | projections | 15 |  |  |  | 286 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 103 |  | 18/28 | 250 | 564 | 1 errors |
| 31 | product-facts | 750 |  | 28/51 | 73 | 520 |  |
| 32 | rba-open | 14 |  | 14/23 | 89 | 552 |  |
| 33 | rba | 16 |  |  |  | 554 |  |
| 34 | market-open | 17 |  | 21/41 | 61 | 394 |  |
| 35 | market | 15 |  |  |  | 393 |  |
| 36 | rba-response-open | 14 |  | 16/27 | 113 | 379 |  |
| 37 | rba-response | 18 |  |  |  | 479 |  |
| 38 | bank-behaviour-open | 12 |  | 12/26 | 117 | 470 |  |
| 39 | bank-behaviour | 15 |  |  |  | 468 |  |
| 40 | settings-open | 13 |  | 15/26 | 65 | 491 |  |
| 41 | settings | 2884 |  | 48/94 | 73 | 488 |  |
| 42 | settings-changelog-list | 12 |  | 111/244 | 57 | 489 |  |
| 43 | settings-changelog-target | 12 |  |  |  | 487 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 487 |  |
| 45 | td-after-scroll-open | 13 |  | 19/36 | 85 | 539 | boot js-start 469968, layout-mounted 470163, hydrated 470164, splash-hide 470164, cache-read 471883, core-ready 471904, manifest 475810, resolved 475824, market-core 514320, details-cache-read 542199, suitability-built 542199, post-refresh-wait 542416, rows-prepared 682743, search-index-idle 682743, detail-filters-idle 682743, leading-requested 682743, last-intent 682743, pricing-ready 683328, last-rows 683328, rates-ready 683766, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 8, filter-ms 178, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 33 |
| 46 | td-after-scroll-scroll | 752 |  | 36/51 | 73 | 545 |  |
| 47 | td-after-scroll | 14 |  |  |  | 544 |  |
| 48 | profile-open | 13 |  | 13/25 | 65 | 551 |  |
| 49 | profile-tap-id | 34 |  | 14/16 | 121 | 550 |  |
| 50 | profile-scroll | 2744 |  |  |  | 550 |  |
| 51 | profile | 14 |  |  |  | 549 |  |
| 52 | product-history-open | 7346 |  | 19/28 | 250 | 570 | 1 errors |
| 53 | product-history | 15 |  |  |  | 525 |  |
| 54 | bank-history-open | 21869 |  | 15/26 | 150 | 575 | no settle |
| 55 | bank-history | 8814 |  | 4/4 | 46 | 440 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7812 |  | 27/42 | 150 | 481 | 1 errors |
| 57 | mortgage-history-tap-1 | 22057 |  | 95/172 | 69 | 463 | no settle |
| 58 | mortgage-history | 20132 |  | 7/8 | 85 | 428 | no settle |
| 59 | unlisted-savings-filter-open | 13 |  | 19/34 | 200 | 574 | boot js-start 845841, layout-mounted 846002, hydrated 846122, splash-hide 846122, cache-read 848202, core-ready 848226, manifest 851520, resolved 851760, details-cache-read 918756, suitability-built 918757, post-refresh-wait 918924, rows-prepared 924237, search-index-idle 924237, detail-filters-idle 924237, leading-requested 924237, last-intent 924237, pricing-ready 924684, last-rows 924684, rates-ready 925071, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 68, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 8 |
| 60 | unlisted-savings-filter-tap-1 | 2245 |  | 15/17 | 200 | 575 |  |
| 61 | unlisted-savings-filter-tap-2 | 34 |  | 2/2 | 32 | 559 |  |
| 62 | unlisted-savings-filter | 29 |  |  |  | 556 |  |

## Errors

### 1 cold start
```
12-25 19:58:56.647 E/australianrates( 4993): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 20:03:26.779 E/australianrates( 9636): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 20:04:21.233 E/australianrates(10362): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 20:04:53.362 E/australianrates(10876): Not starting debugger since process cannot load the jdwp agent.
12-25 20:04:54.558 E/unknown:StateWrapperImpl(10876): Race between StateWrapperImpl destruction and updateState
12-25 20:04:54.559 E/unknown:StateWrapperImpl(10876): Race between StateWrapperImpl destruction and updateState
```

### 30 product-facts-open
```
12-25 20:05:37.034 E/australianrates(11475): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 20:10:28.176 E/australianrates(15109): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 20:11:52.893 E/australianrates(16082): Not starting debugger since process cannot load the jdwp agent.
```
