# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.8 s apart
- #55 bank-history: 16.8 s loading capture window · loading samples at least 11.3 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 14376 |  | 45/62 | 200 | 566 | 1 errors; start 3669ms |
| 2 | browse-open | 33 |  | 19/23 | 150 | 609 |  |
| 3 | browse | 39 |  |  |  | 611 | boot js-start 74184, layout-mounted 74785, cache-read 74981, hydrated 75215, splash-hide 75215, manifest 76671, resolved 76839, core-fetched 79899, core-saved 80513, browse-ready 80551, market-core 80638, details-start 88797, rows-prepared 98738, search-index-idle 98738, detail-filters-idle 98738, leading-requested 98738, last-intent 98738, last-pricing 98953, leading-scoped 101059, leading-page 101059, pricing-ready 106306, last-rows 106306, rates-ready 109611, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6642, filter-runs 2, filter-rows 34851, filter-yields 29, filter-ms 2245, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 696 |
| 4 | browse-changelog-list | 29 |  |  |  | 620 |  |
| 5 | browse-changelog-target | 34 |  |  |  | 624 |  |
| 6 | browse-changelog-close | 19 |  |  |  | 629 |  |
| 7 | save-alert-open | 23 |  | 1/1 | 32 | 463 |  |
| 8 | save-alert-tap-contains | 81 |  | 14/15 | 129 | 552 |  |
| 9 | save-alert | 23 |  |  |  | 628 |  |
| 10 | save-alert-dismiss-alert | 75 |  | 1/1 | 150 | 685 |  |
| 11 | watchlist-seed-open | 22 |  | 1/1 | 16 | 603 |  |
| 12 | watchlist-seed-2 | 63 |  | 0/1 | 15 | 614 |  |
| 13 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 614 |  |
| 14 | watchlist-open | 19 |  | 13/20 | 125 | 635 |  |
| 15 | watchlist-tap-1 | 49 |  | 1/1 | 16 | 647 |  |
| 16 | watchlist | 21 |  |  |  | 619 |  |
| 17 | research-policy-path-open | 18 |  | 16/25 | 81 | 636 |  |
| 18 | research-policy-path-tap-1 | 2395 |  | 26/41 | 85 | 672 |  |
| 19 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 646 |  |
| 20 | research-policy-path | 16 |  |  |  | 646 |  |
| 21 | product-disclosures-open | 7958 |  | 28/37 | 200 | 468 | 1 errors |
| 22 | product-disclosures | 784 |  | 12/24 | 61 | 462 |  |
| 23 | published-td-open | 21 |  | 20/28 | 250 | 483 |  |
| 24 | published-td | 23 |  |  |  | 483 |  |
| 25 | savings-bands-open | 7994 |  | 21/26 | 350 | 460 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 460 |  |
| 27 | projections-open | 7998 |  | 18/20 | 650 | 218 | 1 errors |
| 28 | projections-scroll | 781 |  | 31/46 | 73 | 221 |  |
| 29 | projections | 19 |  |  |  | 279 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7589 |  | 18/28 | 350 | 460 | 1 errors |
| 31 | product-facts | 775 |  | 34/52 | 73 | 461 |  |
| 32 | rba-open | 64 |  | 14/17 | 150 | 490 |  |
| 33 | rba | 20 |  |  |  | 490 |  |
| 34 | market-open | 23 |  | 24/37 | 81 | 514 |  |
| 35 | market | 18 |  |  |  | 514 |  |
| 36 | rba-response-open | 19 |  | 19/27 | 150 | 563 |  |
| 37 | rba-response | 23 |  |  |  | 415 |  |
| 38 | bank-behaviour-open | 18 |  | 14/21 | 250 | 423 |  |
| 39 | bank-behaviour | 18 |  |  |  | 420 |  |
| 40 | settings-open | 17 |  | 17/23 | 69 | 434 |  |
| 41 | settings | 2998 |  | 52/80 | 77 | 433 |  |
| 42 | settings-changelog-list | 17 |  | 126/230 | 65 | 431 |  |
| 43 | settings-changelog-target | 18 |  |  |  | 429 |  |
| 44 | settings-changelog-close | 17 |  |  |  | 429 |  |
| 45 | td-after-scroll-open | 17 |  | 22/34 | 150 | 464 | boot js-start 502120, layout-mounted 502320, hydrated 502920, splash-hide 502920, cache-read 504633, core-ready 504660, manifest 508439, resolved 508463, market-core 553858, details-cache-read 582498, suitability-built 582499, post-refresh-wait 582724, rows-prepared 728071, search-index-idle 728071, detail-filters-idle 728071, leading-requested 728071, last-intent 728071, pricing-ready 728726, last-rows 728726, rates-ready 729191, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 7, filter-ms 188, sort-runs 1, sort-rows 1813, sort-yields 4, sort-ms 24 |
| 46 | td-after-scroll-scroll | 779 |  | 16/23 | 73 | 463 |  |
| 47 | td-after-scroll | 17 |  |  |  | 464 |  |
| 48 | profile-open | 17 |  | 17/23 | 61 | 465 |  |
| 49 | profile-tap-id | 45 |  | 17/18 | 150 | 466 |  |
| 50 | profile-scroll | 2752 |  |  |  | 466 |  |
| 51 | profile | 17 |  |  |  | 466 |  |
| 52 | product-history-open | 7881 |  | 19/27 | 400 | 463 | 1 errors |
| 53 | product-history | 24 |  |  |  | 463 |  |
| 54 | bank-history-open | 20217 |  | 16/25 | 250 | 510 | no settle |
| 55 | bank-history | 21355 |  | 4/4 | 65 | 634 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 2524 |  | 27/43 | 150 | 430 | 1 errors |
| 57 | mortgage-history-tap-1 | 20130 |  | 175/280 | 69 | 463 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 18 |  | 6/8 | 65 | 448 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 17 |  | 20/31 | 200 | 575 | boot js-start 901827, layout-mounted 902048, hydrated 902208, splash-hide 902208, cache-read 904596, core-ready 904622, manifest 907249, resolved 907366, details-cache-read 984408, suitability-built 984409, post-refresh-wait 984969, rows-prepared 996128, search-index-idle 996128, detail-filters-idle 996128, leading-requested 996128, last-intent 996128, pricing-ready 996739, last-rows 996739, rates-ready 997335, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 2, filter-ms 345, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 34 |
| 60 | unlisted-savings-filter-tap-1 | 6856 |  | 15/16 | 150 | 553 |  |
| 61 | unlisted-savings-filter-tap-2 | 45 |  | 2/2 | 32 | 552 |  |
| 62 | unlisted-savings-filter | 17 |  |  |  | 547 |  |
| 63 | settings-optional-reporting-open | 17 |  | 15/23 | 133 | 556 |  |
| 64 | settings-optional-reporting-tap-1 | 39 |  | 69/104 | 77 | 552 |  |
| 65 | settings-optional-reporting | 17 |  |  |  | 551 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 18:51:11.428 E/australianrates( 4648): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 18:55:57.090 E/australianrates( 9479): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 18:56:55.197 E/australianrates(10188): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 18:57:28.081 E/australianrates(10612): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 18:58:19.871 E/australianrates(11233): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 19:03:27.251 E/australianrates(14786): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 19:04:59.486 E/australianrates(15821): Not starting debugger since process cannot load the jdwp agent.
```
