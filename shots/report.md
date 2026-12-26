# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.9 s loading capture window · loading samples at least 17.9 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7222 |  | 44/63 | 150 | 610 | 1 errors; start 1572ms |
| 2 | browse-open | 26 |  | 15/23 | 150 | 679 | boot js-start 65971, layout-mounted 66202, cache-read 66263, hydrated 66352, splash-hide 66352, manifest 67380, resolved 67408, core-fetched 69145, core-saved 69449, browse-ready 69487, market-core 69554, details-start 73927, rows-prepared 85199, search-index-idle 85199, detail-filters-idle 85199, leading-requested 85199, last-intent 85199, last-pricing 85558, leading-scoped 86865, leading-page 86865, pricing-ready 89485, last-rows 89485, rates-ready 91094, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3185, filter-runs 2, filter-rows 36294, filter-yields 22, filter-ms 848, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 624 |
| 3 | browse | 34 |  |  |  | 674 |  |
| 4 | browse-changelog-list | 24 |  |  |  | 681 |  |
| 5 | browse-changelog-target | 2281 |  | 3/3 | 81 | 618 |  |
| 6 | browse-changelog-close | 14 |  |  |  | 654 |  |
| 7 | save-alert-open | 17 |  | 1/2 | 150 | 685 |  |
| 8 | save-alert-tap-contains | 59 |  | 12/17 | 85 | 685 |  |
| 9 | save-alert | 14 |  |  |  | 696 |  |
| 10 | save-alert-dismiss-alert | 43 |  | 2/2 | 121 | 671 |  |
| 11 | watchlist-seed-open | 19 |  | 1/1 | 15 | 694 |  |
| 12 | watchlist-seed-2 | 51 |  | 1/1 | 18 | 677 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 678 |  |
| 14 | watchlist-open | 14 |  | 10/20 | 65 | 687 |  |
| 15 | watchlist-tap-1 | 39 |  | 1/1 | 16 | 669 |  |
| 16 | watchlist | 15 |  |  |  | 669 |  |
| 17 | research-policy-path-open | 14 |  | 16/26 | 113 | 684 |  |
| 18 | research-policy-path-tap-1 | 2315 |  | 22/44 | 65 | 719 |  |
| 19 | research-policy-path-tap-2 | 38 |  | 1/1 | 16 | 694 |  |
| 20 | research-policy-path | 15 |  |  |  | 690 |  |
| 21 | product-disclosures-open | 7383 |  | 27/43 | 150 | 433 | 1 errors |
| 22 | product-disclosures | 742 |  | 29/57 | 61 | 390 |  |
| 23 | published-td-open | 14 |  | 21/34 | 117 | 416 |  |
| 24 | published-td | 17 |  |  |  | 410 |  |
| 25 | savings-bands-open | 7192 |  | 17/28 | 200 | 586 | 1 errors |
| 26 | savings-bands | 15 |  |  |  | 527 |  |
| 27 | projections-open | 35 |  | 15/29 | 300 | 223 | 2 errors |
| 28 | projections-scroll | 789 |  | 25/58 | 65 | 184 |  |
| 29 | projections | 17 |  |  |  | 289 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7080 |  | 20/29 | 150 | 586 | 1 errors |
| 31 | product-facts | 742 |  | 29/54 | 61 | 527 |  |
| 32 | rba-open | 14 |  | 13/20 | 101 | 560 |  |
| 33 | rba | 17 |  |  |  | 562 |  |
| 34 | market-open | 45 |  | 29/53 | 65 | 388 |  |
| 35 | market | 14 |  |  |  | 487 |  |
| 36 | rba-response-open | 13 |  | 16/26 | 113 | 493 |  |
| 37 | rba-response | 13 |  |  |  | 480 |  |
| 38 | bank-behaviour-open | 13 |  | 17/27 | 150 | 502 |  |
| 39 | bank-behaviour | 13 |  |  |  | 497 |  |
| 40 | settings-open | 13 |  | 12/27 | 53 | 506 |  |
| 41 | settings | 2887 |  | 46/100 | 61 | 502 |  |
| 42 | settings-changelog-list | 13 |  | 97/253 | 48 | 508 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 506 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 506 |  |
| 45 | td-after-scroll-open | 13 |  | 20/37 | 113 | 568 | boot js-start 463947, layout-mounted 464108, hydrated 464194, splash-hide 464194, cache-read 465820, core-ready 465838, manifest 469369, resolved 469469, market-core 512684, details-cache-read 520369, suitability-built 520370, post-refresh-wait 520408, rows-prepared 682135, search-index-idle 682135, detail-filters-idle 682135, leading-requested 682135, last-intent 682135, pricing-ready 682598, last-rows 682598, rates-ready 682998, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 6, filter-ms 171, sort-runs 1, sort-rows 2696, sort-yields 5, sort-ms 25 |
| 46 | td-after-scroll-scroll | 782 |  | 29/56 | 65 | 566 |  |
| 47 | td-after-scroll | 13 |  |  |  | 566 |  |
| 48 | profile-open | 13 |  | 10/27 | 53 | 571 |  |
| 49 | profile-tap-id | 36 |  | 15/18 | 89 | 571 |  |
| 50 | profile-scroll | 2748 |  |  |  | 571 |  |
| 51 | profile | 13 |  |  |  | 571 |  |
| 52 | product-history-open | 7248 |  | 17/31 | 200 | 590 | 1 errors |
| 53 | product-history | 16 |  |  |  | 531 |  |
| 54 | bank-history-open | 22142 |  | 18/25 | 150 | 410 | no settle |
| 55 | bank-history | 13 |  | 3/4 | 65 | 457 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7217 |  | 26/42 | 93 | 461 | 1 errors |
| 57 | mortgage-history-tap-1 | 6684 |  | 177/349 | 61 | 442 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 14 |  |  |  | 528 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 4741 |  | 21/35 | 93 | 570 | boot js-start 837873, layout-mounted 838035, hydrated 838573, splash-hide 838573, cache-read 840056, core-ready 840077, manifest 843384, resolved 843401, details-cache-read 903847, suitability-built 903847, post-refresh-wait 904012, rows-prepared 937970, search-index-idle 937970, detail-filters-idle 937970, leading-requested 937970, last-intent 937970, pricing-ready 938439, last-rows 938439, rates-ready 938749, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 94, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 4 |
| 60 | unlisted-savings-filter-tap-1 | 34 |  | 13/17 | 113 | 570 |  |
| 61 | unlisted-savings-filter-tap-2 | 41 |  | 2/2 | 32 | 564 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 560 |  |

## Errors

### 1 cold start
```
12-26 03:13:37.001 E/australianrates( 4813): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 03:18:06.919 E/australianrates( 9240): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 03:19:01.165 E/australianrates(10051): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 03:19:31.964 E/australianrates(10503): Not starting debugger since process cannot load the jdwp agent.
12-26 03:19:32.916 E/unknown:StateWrapperImpl(10503): Race between StateWrapperImpl destruction and updateState
```

### 30 product-facts-open
```
12-26 03:20:15.529 E/australianrates(11089): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 03:25:12.486 E/australianrates(14698): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 03:26:29.458 E/australianrates(15651): Not starting debugger since process cannot load the jdwp agent.
```
