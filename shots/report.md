# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.0 s loading capture window · loading samples at least 15.9 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8433 |  | 39/53 | 150 | 563 | 1 errors; start 2341ms |
| 2 | browse-open | 29 |  | 17/24 | 117 | 630 | boot js-start 72448, layout-mounted 72903, cache-read 72999, hydrated 73228, splash-hide 73228, manifest 74409, resolved 74467, core-fetched 76698, core-saved 76963, browse-ready 76980, market-core 77037, details-start 80979, rows-prepared 91844, search-index-idle 91844, detail-filters-idle 91844, leading-requested 91844, last-intent 91844, last-pricing 91994, leading-scoped 93440, leading-page 93440, pricing-ready 96325, last-rows 96325, rates-ready 97339, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3780, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 673, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 203 |
| 3 | browse | 35 |  |  |  | 625 |  |
| 4 | browse-changelog-list | 15 |  |  |  | 717 |  |
| 5 | browse-changelog-target | 15 |  | 3/3 | 81 | 673 |  |
| 6 | browse-changelog-close | 18 |  |  |  | 622 |  |
| 7 | save-alert-open | 19 |  | 2/2 | 150 | 644 |  |
| 8 | save-alert-tap-contains | 45 |  | 12/18 | 73 | 625 |  |
| 9 | save-alert | 20 |  |  |  | 637 |  |
| 10 | save-alert-dismiss-alert | 70 |  | 1/1 | 150 | 652 |  |
| 11 | watchlist-seed-open | 15 |  | 1/1 | 17 | 637 |  |
| 12 | watchlist-seed-2 | 47 |  | 0/1 | 13 | 627 |  |
| 13 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 644 |  |
| 14 | watchlist-open | 15 |  | 9/20 | 89 | 644 |  |
| 15 | watchlist-tap-1 | 44 |  | 1/1 | 16 | 635 |  |
| 16 | watchlist | 16 |  |  |  | 633 |  |
| 17 | research-policy-path-open | 16 |  | 16/28 | 85 | 648 |  |
| 18 | research-policy-path-tap-1 | 2334 |  | 22/42 | 65 | 682 |  |
| 19 | research-policy-path-tap-2 | 48 |  | 1/1 | 32 | 671 |  |
| 20 | research-policy-path | 16 |  |  |  | 670 |  |
| 21 | product-disclosures-open | 40 |  | 25/41 | 150 | 541 | 1 errors |
| 22 | product-disclosures | 779 |  | 30/57 | 65 | 479 |  |
| 23 | published-td-open | 16 |  | 22/32 | 150 | 503 |  |
| 24 | published-td | 20 |  |  |  | 501 |  |
| 25 | savings-bands-open | 2532 |  | 22/27 | 200 | 532 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 478 |  |
| 27 | projections-open | 6901 |  | 17/28 | 250 | 242 | 1 errors |
| 28 | projections-scroll | 761 |  | 26/53 | 65 | 225 |  |
| 29 | projections | 16 |  |  |  | 276 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 6812 |  | 18/31 | 200 | 517 | 1 errors |
| 31 | product-facts | 760 |  | 30/59 | 61 | 479 |  |
| 32 | rba-open | 15 |  | 11/24 | 85 | 511 |  |
| 33 | rba | 18 |  |  |  | 497 |  |
| 34 | market-open | 18 |  | 20/33 | 81 | 422 |  |
| 35 | market | 16 |  |  |  | 420 |  |
| 36 | rba-response-open | 17 |  | 13/28 | 109 | 436 |  |
| 37 | rba-response | 21 |  |  |  | 437 |  |
| 38 | bank-behaviour-open | 16 |  | 15/26 | 150 | 442 |  |
| 39 | bank-behaviour | 16 |  |  |  | 440 |  |
| 40 | settings-open | 16 |  | 12/25 | 61 | 450 |  |
| 41 | settings | 2914 |  | 41/104 | 61 | 446 |  |
| 42 | settings-changelog-list | 14 |  | 105/248 | 53 | 452 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 450 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 450 |  |
| 45 | td-after-scroll-open | 16 |  | 21/34 | 89 | 500 | boot js-start 468365, layout-mounted 468524, hydrated 468605, splash-hide 468605, cache-read 470183, core-ready 470202, manifest 473434, resolved 473448, details-cache-read 516770, suitability-built 516770, post-refresh-wait 516886, market-core 517548, rows-prepared 689153, search-index-idle 689153, detail-filters-idle 689153, leading-requested 689153, last-intent 689153, pricing-ready 689638, last-rows 689638, rates-ready 690108, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 4, filter-ms 143, sort-runs 1, sort-rows 1813, sort-yields 3, sort-ms 37 |
| 46 | td-after-scroll-scroll | 785 |  | 29/55 | 69 | 508 |  |
| 47 | td-after-scroll | 16 |  |  |  | 508 |  |
| 48 | profile-open | 15 |  | 12/27 | 57 | 513 |  |
| 49 | profile-tap-id | 37 |  | 14/18 | 93 | 514 |  |
| 50 | profile-scroll | 2737 |  |  |  | 514 |  |
| 51 | profile | 16 |  |  |  | 513 |  |
| 52 | product-history-open | 6915 |  | 20/29 | 200 | 514 | 1 errors |
| 53 | product-history | 13 |  |  |  | 482 |  |
| 54 | bank-history-open | 21260 |  | 20/29 | 150 | 430 | no settle |
| 55 | bank-history | 15 |  | 1/1 | 16 | 418 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7142 |  | 24/41 | 150 | 436 | 1 errors |
| 57 | mortgage-history-tap-1 | 14 |  | 172/353 | 57 | 490 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 16 |  |  |  | 499 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 16 |  | 16/31 | 113 | 506 | boot js-start 843772, layout-mounted 843955, hydrated 843955, splash-hide 843955, cache-read 845599, core-ready 845628, manifest 848935, resolved 849023, details-cache-read 897481, suitability-built 897482, post-refresh-wait 897918, rows-prepared 931531, search-index-idle 931531, detail-filters-idle 931531, leading-requested 931531, last-intent 931531, pricing-ready 931902, last-rows 931902, rates-ready 932201, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 2, filter-ms 120, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 9 |
| 60 | unlisted-savings-filter-tap-1 | 36 |  | 13/16 | 121 | 508 |  |
| 61 | unlisted-savings-filter-tap-2 | 52 |  | 2/2 | 32 | 511 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 506 |  |
| 63 | settings-optional-reporting-open | 13 |  | 13/26 | 93 | 516 |  |
| 64 | settings-optional-reporting-tap-1 | 42 |  | 53/124 | 61 | 513 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 512 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 09:53:01.915 E/australianrates( 5101): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 09:57:31.955 E/australianrates( 9459): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 09:58:21.620 E/australianrates(10089): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 09:58:48.921 E/australianrates(10486): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 09:59:38.263 E/australianrates(11091): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 10:04:39.169 E/australianrates(14709): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 10:05:53.804 E/australianrates(15633): Not starting debugger since process cannot load the jdwp agent.
```
