# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.7 s loading capture window · loading samples at least 17.6 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 6679 |  | 43/66 | 150 | 475 | 1 errors; start 1601ms |
| 2 | browse-open | 52 |  | 17/23 | 150 | 520 |  |
| 3 | browse | 27 |  |  |  | 537 | boot js-start 54665, layout-mounted 54931, cache-read 54981, hydrated 55073, splash-hide 55073, manifest 56022, resolved 56097, core-fetched 57680, core-saved 57903, browse-ready 57930, market-core 57980, details-start 62223, rows-prepared 73068, search-index-idle 73068, detail-filters-idle 73068, leading-requested 73068, last-intent 73068, last-pricing 73274, leading-scoped 75411, leading-page 75411, pricing-ready 81888, last-rows 81888, rates-ready 84916, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7764, filter-runs 2, filter-rows 36294, filter-yields 29, filter-ms 1905, sort-runs 1, sort-rows 1997, sort-yields 6, sort-ms 935 |
| 4 | browse-changelog-list | 31 |  |  |  | 541 |  |
| 5 | browse-changelog-target | 4433 |  | 3/3 | 65 | 584 |  |
| 6 | browse-changelog-close | 15 |  | 1/1 | 150 | 648 |  |
| 7 | save-alert-open | 12 |  |  |  | 663 |  |
| 8 | save-alert-tap-contains | 4393 |  | 12/19 | 85 | 690 |  |
| 9 | save-alert | 14 |  |  |  | 681 |  |
| 10 | save-alert-dismiss-alert | 47 |  | 1/1 | 150 | 682 |  |
| 11 | watchlist-seed-open | 14 |  | 1/1 | 16 | 685 |  |
| 12 | watchlist-seed-2 | 35 |  | 1/1 | 32 | 685 |  |
| 13 | watchlist-seed-2-dismiss-alert | 13 |  |  |  | 686 |  |
| 14 | watchlist-open | 14 |  | 11/21 | 57 | 692 |  |
| 15 | watchlist-tap-1 | 35 |  | 1/1 | 16 | 703 |  |
| 16 | watchlist | 17 |  |  |  | 697 |  |
| 17 | research-policy-path-open | 14 |  | 11/27 | 81 | 706 |  |
| 18 | research-policy-path-tap-1 | 2295 |  | 19/44 | 53 | 741 |  |
| 19 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 712 |  |
| 20 | research-policy-path | 14 |  |  |  | 711 |  |
| 21 | product-disclosures-open | 45 |  | 23/42 | 150 | 561 | 1 errors |
| 22 | product-disclosures | 733 |  | 25/63 | 57 | 525 |  |
| 23 | published-td-open | 17 |  | 19/34 | 133 | 550 |  |
| 24 | published-td | 17 |  |  |  | 553 |  |
| 25 | savings-bands-open | 6946 |  | 17/28 | 200 | 570 | 1 errors |
| 26 | savings-bands | 16 |  |  |  | 527 |  |
| 27 | projections-open | 7674 |  | 16/23 | 400 | 230 | 1 errors |
| 28 | projections-scroll | 731 |  | 22/59 | 61 | 249 |  |
| 29 | projections | 13 |  |  |  | 277 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 6524 |  | 17/29 | 250 | 585 | 1 errors |
| 31 | product-facts | 739 |  | 28/60 | 61 | 527 |  |
| 32 | rba-open | 18 |  | 15/25 | 65 | 561 |  |
| 33 | rba | 15 |  |  |  | 564 |  |
| 34 | market-open | 77 |  | 15/34 | 77 | 464 |  |
| 35 | market | 14 |  |  |  | 455 |  |
| 36 | rba-response-open | 14 |  | 11/29 | 125 | 469 |  |
| 37 | rba-response | 15 |  |  |  | 470 |  |
| 38 | bank-behaviour-open | 13 |  | 12/27 | 150 | 489 |  |
| 39 | bank-behaviour | 14 |  |  |  | 482 |  |
| 40 | settings-open | 13 |  | 14/27 | 57 | 494 |  |
| 41 | settings | 2887 |  | 41/105 | 57 | 490 |  |
| 42 | settings-changelog-list | 13 |  | 88/279 | 48 | 496 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 495 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 495 |  |
| 45 | td-after-scroll-open | 13 |  | 18/36 | 117 | 560 | boot js-start 451616, layout-mounted 451759, hydrated 452158, splash-hide 452158, cache-read 453128, core-ready 453148, manifest 456785, resolved 456797, market-core 499538, details-cache-read 500700, suitability-built 500700, post-refresh-wait 500738, rows-prepared 664338, search-index-idle 664338, detail-filters-idle 664338, leading-requested 664338, last-intent 664338, pricing-ready 664780, last-rows 664780, rates-ready 665210, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 5, filter-ms 214, sort-runs 1, sort-rows 2696, sort-yields 4, sort-ms 23 |
| 46 | td-after-scroll-scroll | 784 |  | 28/61 | 53 | 557 |  |
| 47 | td-after-scroll | 14 |  |  |  | 555 |  |
| 48 | profile-open | 13 |  | 9/26 | 57 | 560 |  |
| 49 | profile-tap-id | 37 |  | 15/17 | 93 | 560 |  |
| 50 | profile-scroll | 2738 |  |  |  | 561 |  |
| 51 | profile | 16 |  |  |  | 560 |  |
| 52 | product-history-open | 6838 |  | 16/27 | 250 | 574 | 1 errors |
| 53 | product-history | 17 |  |  |  | 531 |  |
| 54 | bank-history-open | 21879 |  | 13/28 | 150 | 382 | no settle |
| 55 | bank-history | 14 |  | 4/4 | 65 | 446 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 6962 |  | 24/43 | 250 | 472 | 1 errors |
| 57 | mortgage-history-tap-1 | 33 |  | 74/161 | 57 | 467 |  |
| 58 | mortgage-history | 16 |  |  |  | 467 |  |
| 59 | unlisted-savings-filter-open | 2150 |  | 21/39 | 133 | 487 | boot js-start 815938, layout-mounted 816112, hydrated 816113, splash-hide 816113, cache-read 817657, core-ready 817677, manifest 820964, resolved 821028, rows-prepared 862600, search-index-idle 862600, detail-filters-idle 862600, leading-requested 862600, last-intent 862600, pricing-ready 863032, last-rows 863032, rates-ready 863416, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 138, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 55 |
| 60 | unlisted-savings-filter-tap-1 | 2201 |  | 14/17 | 150 | 494 |  |
| 61 | unlisted-savings-filter-tap-2 | 37 |  | 2/2 | 48 | 487 |  |
| 62 | unlisted-savings-filter | 12 |  |  |  | 483 |  |

## Errors

### 1 cold start
```
12-25 16:32:48.791 E/australianrates( 4872): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 16:37:19.868 E/australianrates( 9740): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 16:38:07.203 E/australianrates(10415): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 16:38:36.966 E/australianrates(10840): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 16:39:25.845 E/australianrates(11817): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 16:44:15.765 E/australianrates(15475): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 16:45:30.263 E/australianrates(16369): Not starting debugger since process cannot load the jdwp agent.
```
