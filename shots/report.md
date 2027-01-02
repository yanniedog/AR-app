# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 4 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #58 mortgage-history: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.7 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.7 s apart
- #55 bank-history: 16.3 s loading capture window · loading samples at least 11.3 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10981 |  | 54/66 | 129 | 451 | 1 errors; start 2735ms |
| 2 | browse-open | 2486 |  | 16/21 | 150 | 476 |  |
| 3 | browse | 35 |  | 1/2 | 48 | 491 | boot js-start 78527, layout-mounted 79053, cache-read 79190, hydrated 79345, splash-hide 79345, manifest 80969, resolved 81005, core-fetched 83771, core-saved 84138, browse-ready 84181, market-core 84259, details-start 90943, rows-prepared 101832, search-index-idle 101832, detail-filters-idle 101832, leading-requested 101832, last-intent 101832, last-pricing 102396, leading-scoped 106262, leading-page 106262, pricing-ready 116790, last-rows 116790, rates-ready 119623, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13168, filter-runs 2, filter-rows 34851, filter-yields 28, filter-ms 1940, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 572 |
| 4 | browse-changelog-list | 32 |  |  |  | 499 |  |
| 5 | browse-changelog-target | 16 |  |  |  | 505 |  |
| 6 | browse-changelog-close | 18 |  |  |  | 509 |  |
| 7 | save-alert-open | 19 |  | 1/2 | 105 | 532 |  |
| 8 | save-alert-tap-contains | 43 |  | 11/16 | 97 | 626 |  |
| 9 | save-alert | 25 |  |  |  | 576 |  |
| 10 | save-alert-dismiss-alert | 57 |  | 1/1 | 150 | 587 |  |
| 11 | watchlist-seed-open | 18 |  | 0/1 | 13 | 612 |  |
| 12 | watchlist-seed-2 | 47 |  | 1/1 | 19 | 605 |  |
| 13 | watchlist-seed-2-dismiss-alert | 18 |  |  |  | 635 |  |
| 14 | watchlist-open | 16 |  | 15/20 | 105 | 612 |  |
| 15 | watchlist-tap-1 | 50 |  | 1/1 | 32 | 615 |  |
| 16 | watchlist | 18 |  |  |  | 594 |  |
| 17 | research-policy-path-open | 16 |  | 19/26 | 101 | 607 |  |
| 18 | research-policy-path-tap-1 | 2325 |  | 30/43 | 69 | 642 |  |
| 19 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 616 |  |
| 20 | research-policy-path | 18 |  |  |  | 615 |  |
| 21 | product-disclosures-open | 7666 |  | 28/39 | 250 | 457 | 1 errors |
| 22 | product-disclosures | 804 |  | 31/51 | 85 | 458 |  |
| 23 | published-td-open | 17 |  | 19/26 | 250 | 479 |  |
| 24 | published-td | 25 |  |  |  | 478 |  |
| 25 | savings-bands-open | 7595 |  | 21/24 | 350 | 532 | 1 errors |
| 26 | savings-bands | 24 |  |  |  | 476 |  |
| 27 | projections-open | 7789 |  | 17/23 | 400 | 207 | 1 errors |
| 28 | projections-scroll | 739 |  | 27/49 | 77 | 214 |  |
| 29 | projections | 17 |  |  |  | 277 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 85 |  | 19/26 | 350 | 540 | 1 errors |
| 31 | product-facts | 721 |  | 16/25 | 53 | 476 |  |
| 32 | rba-open | 18 |  | 13/18 | 150 | 505 |  |
| 33 | rba | 20 |  |  |  | 505 |  |
| 34 | market-open | 2256 |  | 26/36 | 77 | 530 |  |
| 35 | market | 19 |  |  |  | 530 |  |
| 36 | rba-response-open | 19 |  | 19/28 | 150 | 549 |  |
| 37 | rba-response | 18 |  |  |  | 420 |  |
| 38 | bank-behaviour-open | 16 |  | 13/23 | 200 | 421 |  |
| 39 | bank-behaviour | 18 |  |  |  | 418 |  |
| 40 | settings-open | 15 |  | 14/23 | 69 | 430 |  |
| 41 | settings | 3010 |  | 51/86 | 81 | 434 |  |
| 42 | settings-changelog-list | 15 |  | 122/231 | 65 | 437 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 436 |  |
| 44 | settings-changelog-close | 21 |  |  |  | 436 |  |
| 45 | td-after-scroll-open | 16 |  | 26/36 | 121 | 485 | boot js-start 502914, layout-mounted 503117, hydrated 503733, splash-hide 503733, cache-read 505324, core-ready 505348, manifest 509481, resolved 509497, market-core 548925, details-cache-read 580286, suitability-built 580287, post-refresh-wait 580500, rows-prepared 723825, search-index-idle 723825, detail-filters-idle 723825, leading-requested 723825, last-intent 723825, pricing-ready 724514, last-rows 724514, rates-ready 724952, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 8, filter-ms 167, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 26 |
| 46 | td-after-scroll-scroll | 763 |  | 35/47 | 89 | 492 |  |
| 47 | td-after-scroll | 17 |  |  |  | 492 |  |
| 48 | profile-open | 15 |  | 17/24 | 65 | 496 |  |
| 49 | profile-tap-id | 39 |  | 12/16 | 150 | 499 |  |
| 50 | profile-scroll | 2740 |  |  |  | 497 |  |
| 51 | profile | 16 |  |  |  | 497 |  |
| 52 | product-history-open | 7517 |  | 19/26 | 350 | 462 | 1 errors |
| 53 | product-history | 17 |  |  |  | 462 |  |
| 54 | bank-history-open | 20057 |  | 20/27 | 150 | 509 | no settle |
| 55 | bank-history | 20727 |  | 4/4 | 81 | 631 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7964 |  | 28/40 | 200 | 440 | 1 errors |
| 57 | mortgage-history-tap-1 | 20154 |  | 108/160 | 73 | 429 | no settle |
| 58 | mortgage-history | 20252 |  |  |  | 437 | no settle |
| 59 | unlisted-savings-filter-open | 24 |  | 27/40 | 101 | 527 | boot js-start 895621, layout-mounted 895826, hydrated 896448, splash-hide 896448, cache-read 898265, core-ready 898292, manifest 902043, resolved 902209, rows-prepared 973497, search-index-idle 973497, detail-filters-idle 973497, leading-requested 973497, last-intent 973497, pricing-ready 974090, last-rows 974090, rates-ready 974684, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 192, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 148 |
| 60 | unlisted-savings-filter-tap-1 | 4517 |  | 14/15 | 250 | 517 |  |
| 61 | unlisted-savings-filter-tap-2 | 42 |  | 2/2 | 34 | 516 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 513 |  |
| 63 | settings-optional-reporting-open | 15 |  | 18/27 | 101 | 520 |  |
| 64 | settings-optional-reporting-tap-1 | 41 |  | 69/104 | 73 | 518 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 517 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 02:57:22.030 E/australianrates( 4854): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 03:02:06.253 E/australianrates( 9495): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 03:03:03.209 E/australianrates(10193): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 03:03:35.620 E/australianrates(10606): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 03:04:26.813 E/australianrates(11250): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 03:09:28.619 E/australianrates(14783): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 03:10:59.402 E/australianrates(15859): Not starting debugger since process cannot load the jdwp agent.
```
