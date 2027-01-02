# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.9 s loading capture window · loading samples at least 17.8 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9475 |  | 43/60 | 300 | 566 | 1 errors; start 2284ms |
| 2 | browse-open | 37 |  | 14/19 | 150 | 616 | boot js-start 79614, layout-mounted 80101, cache-read 80200, hydrated 80271, splash-hide 80271, manifest 81608, resolved 81653, core-fetched 84181, core-saved 84599, browse-ready 84622, market-core 84693, details-start 89235, rows-prepared 99493, search-index-idle 99493, detail-filters-idle 99493, leading-requested 99493, last-intent 99493, last-pricing 99793, leading-scoped 101571, leading-page 101571, pricing-ready 104942, last-rows 104942, rates-ready 106464, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4269, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1087, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 278 |
| 3 | browse | 96 |  |  |  | 622 |  |
| 4 | browse-changelog-list | 15 |  |  |  | 630 |  |
| 5 | browse-changelog-target | 28 |  |  |  | 637 |  |
| 6 | browse-changelog-close | 23 |  | 2/3 | 117 | 809 |  |
| 7 | save-alert-open | 18 |  |  |  | 592 |  |
| 8 | save-alert-tap-contains | 39 |  | 13/17 | 105 | 607 |  |
| 9 | save-alert | 17 |  | 1/2 | 133 | 705 |  |
| 10 | save-alert-dismiss-alert | 52 |  | 2/2 | 150 | 680 |  |
| 11 | watchlist-seed-open | 19 |  | 1/1 | 16 | 700 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 23 | 715 |  |
| 13 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 699 |  |
| 14 | watchlist-open | 15 |  | 13/21 | 69 | 686 |  |
| 15 | watchlist-tap-1 | 43 |  | 1/1 | 16 | 689 |  |
| 16 | watchlist | 14 |  |  |  | 672 |  |
| 17 | research-policy-path-open | 15 |  | 14/27 | 65 | 685 |  |
| 18 | research-policy-path-tap-1 | 2389 |  | 23/42 | 73 | 721 |  |
| 19 | research-policy-path-tap-2 | 37 |  | 1/1 | 16 | 693 |  |
| 20 | research-policy-path | 14 |  |  |  | 692 |  |
| 21 | product-disclosures-open | 27 |  | 27/41 | 113 | 497 | 1 errors |
| 22 | product-disclosures | 757 |  | 31/54 | 69 | 478 |  |
| 23 | published-td-open | 19 |  | 18/29 | 150 | 500 |  |
| 24 | published-td | 16 |  |  |  | 499 |  |
| 25 | savings-bands-open | 7965 |  | 18/29 | 250 | 545 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 478 |  |
| 27 | projections-open | 63 |  | 17/28 | 400 | 211 | 1 errors |
| 28 | projections-scroll | 741 |  | 29/54 | 69 | 172 |  |
| 29 | projections | 19 |  |  |  | 281 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 75 |  | 17/29 | 300 | 532 | 1 errors |
| 31 | product-facts | 771 |  | 31/55 | 65 | 477 |  |
| 32 | rba-open | 14 |  | 12/22 | 113 | 508 |  |
| 33 | rba | 16 |  |  |  | 509 |  |
| 34 | market-open | 17 |  | 25/42 | 65 | 533 |  |
| 35 | market | 15 |  |  |  | 540 |  |
| 36 | rba-response-open | 14 |  | 13/22 | 129 | 452 |  |
| 37 | rba-response | 16 |  |  |  | 429 |  |
| 38 | bank-behaviour-open | 13 |  | 15/25 | 117 | 439 |  |
| 39 | bank-behaviour | 15 |  |  |  | 440 |  |
| 40 | settings-open | 15 |  | 13/24 | 65 | 457 |  |
| 41 | settings | 3038 |  | 54/98 | 73 | 452 |  |
| 42 | settings-changelog-list | 13 |  | 113/245 | 61 | 456 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 454 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 454 |  |
| 45 | td-after-scroll-open | 13 |  | 25/38 | 93 | 504 | boot js-start 471182, layout-mounted 471362, hydrated 471830, splash-hide 471830, cache-read 473171, core-ready 473191, manifest 476997, resolved 477014, market-core 516215, details-cache-read 535726, suitability-built 535726, post-refresh-wait 535753, rows-prepared 686871, search-index-idle 686871, detail-filters-idle 686871, leading-requested 686871, last-intent 686871, pricing-ready 687557, last-rows 687557, rates-ready 687932, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 5, filter-ms 145, sort-runs 1, sort-rows 1813, sort-yields 4, sort-ms 19 |
| 46 | td-after-scroll-scroll | 779 |  | 34/50 | 81 | 512 |  |
| 47 | td-after-scroll | 15 |  |  |  | 511 |  |
| 48 | profile-open | 13 |  | 11/23 | 61 | 519 |  |
| 49 | profile-tap-id | 39 |  | 16/17 | 125 | 518 |  |
| 50 | profile-scroll | 2743 |  |  |  | 518 |  |
| 51 | profile | 13 |  |  |  | 517 |  |
| 52 | product-history-open | 7438 |  | 16/25 | 300 | 536 | 1 errors |
| 53 | product-history | 15 |  |  |  | 480 |  |
| 54 | bank-history-open | 22089 |  | 17/27 | 117 | 370 | no settle |
| 55 | bank-history | 2240 |  | 4/4 | 65 | 434 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7635 |  | 29/43 | 150 | 420 | 1 errors |
| 57 | mortgage-history-tap-1 | 13291 |  | 192/341 | 65 | 518 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 14 |  |  |  | 507 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 4536 |  | 23/36 | 150 | 521 | boot js-start 843956, layout-mounted 844145, hydrated 844146, splash-hide 844146, cache-read 846115, core-ready 846171, manifest 849503, resolved 849755, details-cache-read 912803, suitability-built 912804, post-refresh-wait 913306, rows-prepared 948723, search-index-idle 948723, detail-filters-idle 948723, leading-requested 948723, last-intent 948723, pricing-ready 949173, last-rows 949173, rates-ready 949485, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 90, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 5 |
| 60 | unlisted-savings-filter-tap-1 | 45 |  | 14/17 | 150 | 519 |  |
| 61 | unlisted-savings-filter-tap-2 | 37 |  | 2/2 | 32 | 512 |  |
| 62 | unlisted-savings-filter | 17 |  |  |  | 508 |  |
| 63 | settings-optional-reporting-open | 15 |  | 12/26 | 105 | 518 |  |
| 64 | settings-optional-reporting-tap-1 | 38 |  | 59/114 | 69 | 515 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 514 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 14:09:22.975 E/australianrates( 5225): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 14:13:49.419 E/australianrates( 9663): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 14:14:39.578 E/australianrates(10314): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 14:15:11.471 E/australianrates(10883): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 14:15:55.092 E/australianrates(11452): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 14:20:49.591 E/australianrates(15092): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 14:22:07.899 E/australianrates(16000): Not starting debugger since process cannot load the jdwp agent.
```
