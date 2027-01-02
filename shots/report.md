# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7567 |  | 40/59 | 150 | 568 | 1 errors; start 2066ms |
| 2 | browse-open | 15 |  | 16/25 | 113 | 630 | boot js-start 70351, layout-mounted 70554, cache-read 70612, hydrated 70695, splash-hide 70695, manifest 71642, resolved 71752, core-fetched 73497, core-saved 73813, browse-ready 73831, market-core 73897, details-start 78879, rows-prepared 88850, search-index-idle 88850, detail-filters-idle 88850, leading-requested 88850, last-intent 88850, last-pricing 89073, leading-scoped 90034, leading-page 90034, pricing-ready 92234, last-rows 92234, rates-ready 93965, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2793, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 1103, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 477 |
| 3 | browse | 28 |  |  |  | 625 |  |
| 4 | browse-changelog-list | 29 |  |  |  | 633 |  |
| 5 | browse-changelog-target | 16 |  | 3/3 | 65 | 596 |  |
| 6 | browse-changelog-close | 4641 |  | 2/2 | 150 | 628 |  |
| 7 | save-alert-open | 16 |  |  |  | 631 |  |
| 8 | save-alert-tap-contains | 43 |  | 11/17 | 89 | 648 |  |
| 9 | save-alert | 19 |  |  |  | 629 |  |
| 10 | save-alert-dismiss-alert | 54 |  | 1/1 | 97 | 640 |  |
| 11 | watchlist-seed-open | 28 |  | 1/1 | 18 | 634 |  |
| 12 | watchlist-seed-2 | 45 |  | 1/1 | 17 | 619 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 620 |  |
| 14 | watchlist-open | 15 |  | 10/21 | 77 | 629 |  |
| 15 | watchlist-tap-1 | 42 |  | 1/1 | 16 | 625 |  |
| 16 | watchlist | 17 |  |  |  | 624 |  |
| 17 | research-policy-path-open | 15 |  | 15/28 | 69 | 641 |  |
| 18 | research-policy-path-tap-1 | 2405 |  | 24/44 | 73 | 647 |  |
| 19 | research-policy-path-tap-2 | 43 |  | 1/1 | 16 | 653 |  |
| 20 | research-policy-path | 18 |  |  |  | 649 |  |
| 21 | product-disclosures-open | 177 |  | 24/45 | 129 | 534 | 1 errors |
| 22 | product-disclosures | 809 |  | 32/57 | 65 | 481 |  |
| 23 | published-td-open | 20 |  | 20/33 | 150 | 503 |  |
| 24 | published-td | 19 |  |  |  | 505 |  |
| 25 | savings-bands-open | 7239 |  | 22/30 | 200 | 466 | 1 errors |
| 26 | savings-bands | 17 |  |  |  | 462 |  |
| 27 | projections-open | 83 |  | 17/28 | 350 | 215 | 1 errors |
| 28 | projections-scroll | 774 |  | 25/53 | 69 | 175 |  |
| 29 | projections | 15 |  |  |  | 278 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 76 |  | 18/29 | 200 | 534 | 1 errors |
| 31 | product-facts | 750 |  | 27/58 | 65 | 480 |  |
| 32 | rba-open | 18 |  | 8/17 | 150 | 512 |  |
| 33 | rba | 17 |  |  |  | 515 |  |
| 34 | market-open | 18 |  | 29/56 | 65 | 424 |  |
| 35 | market | 20 |  |  |  | 448 |  |
| 36 | rba-response-open | 17 |  | 19/30 | 113 | 437 |  |
| 37 | rba-response | 17 |  |  |  | 435 |  |
| 38 | bank-behaviour-open | 15 |  | 15/29 | 125 | 448 |  |
| 39 | bank-behaviour | 17 |  |  |  | 446 |  |
| 40 | settings-open | 15 |  | 12/23 | 65 | 454 |  |
| 41 | settings | 3000 |  | 45/107 | 65 | 451 |  |
| 42 | settings-changelog-list | 17 |  | 98/259 | 48 | 456 |  |
| 43 | settings-changelog-target | 14 |  |  |  | 455 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 455 |  |
| 45 | td-after-scroll-open | 15 |  | 22/35 | 101 | 505 | boot js-start 470437, layout-mounted 470611, hydrated 471149, splash-hide 471149, cache-read 472311, core-ready 472330, manifest 476163, resolved 476181, market-core 514847, details-cache-read 520291, suitability-built 520295, post-refresh-wait 520334, rows-prepared 686213, search-index-idle 686213, detail-filters-idle 686213, leading-requested 686213, last-intent 686213, pricing-ready 686795, last-rows 686795, rates-ready 687210, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 4, filter-ms 128, sort-runs 1, sort-rows 1813, sort-yields 3, sort-ms 17 |
| 46 | td-after-scroll-scroll | 758 |  | 31/56 | 61 | 511 |  |
| 47 | td-after-scroll | 16 |  |  |  | 510 |  |
| 48 | profile-open | 14 |  | 10/23 | 57 | 516 |  |
| 49 | profile-tap-id | 47 |  | 15/17 | 113 | 516 |  |
| 50 | profile-scroll | 2751 |  |  |  | 517 |  |
| 51 | profile | 15 |  |  |  | 516 |  |
| 52 | product-history-open | 65 |  | 17/27 | 250 | 502 | 1 errors |
| 53 | product-history | 17 |  |  |  | 483 |  |
| 54 | bank-history-open | 20147 |  | 17/24 | 150 | 370 | no settle |
| 55 | bank-history | 16 |  | 4/4 | 97 | 437 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7071 |  | 23/44 | 85 | 423 | 1 errors |
| 57 | mortgage-history-tap-1 | 40 |  | 176/354 | 65 | 496 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 16 |  |  |  | 503 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 18 |  | 23/33 | 150 | 502 | boot js-start 837026, layout-mounted 837191, hydrated 837303, splash-hide 837303, cache-read 838837, core-ready 838863, manifest 842132, resolved 842472, details-cache-read 891076, suitability-built 891076, post-refresh-wait 891587, rows-prepared 925313, search-index-idle 925313, detail-filters-idle 925313, leading-requested 925313, last-intent 925313, pricing-ready 925734, last-rows 925734, rates-ready 926021, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 49, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 12 |
| 60 | unlisted-savings-filter-tap-1 | 39 |  | 15/17 | 150 | 508 |  |
| 61 | unlisted-savings-filter-tap-2 | 44 |  | 2/2 | 32 | 510 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 505 |  |
| 63 | settings-optional-reporting-open | 15 |  | 14/28 | 73 | 516 |  |
| 64 | settings-optional-reporting-tap-1 | 49 |  | 51/120 | 61 | 512 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 511 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 10:15:06.943 E/australianrates( 5014): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 10:19:40.512 E/australianrates( 9534): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 10:20:30.608 E/australianrates(10188): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 10:21:02.688 E/australianrates(10729): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 10:21:47.694 E/australianrates(11314): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 10:26:43.704 E/australianrates(14940): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 10:27:54.335 E/australianrates(15765): Not starting debugger since process cannot load the jdwp agent.
```
