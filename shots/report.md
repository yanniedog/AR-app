# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9024 |  | 43/65 | 150 | 472 | 1 errors; start 2171ms |
| 2 | browse-open | 24 |  | 16/23 | 133 | 540 | boot js-start 69571, layout-mounted 69901, cache-read 69963, hydrated 70059, splash-hide 70059, manifest 71610, resolved 71686, core-fetched 73956, core-saved 74305, browse-ready 74335, market-core 74428, details-start 78948, rows-prepared 89460, search-index-idle 89460, detail-filters-idle 89460, leading-requested 89460, last-intent 89460, last-pricing 89953, leading-scoped 92056, leading-page 92056, pricing-ready 94604, last-rows 94604, rates-ready 95886, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4287, filter-runs 2, filter-rows 36294, filter-yields 19, filter-ms 875, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 236 |
| 3 | browse | 32 |  |  |  | 534 |  |
| 4 | browse-changelog-list | 32 |  |  |  | 542 |  |
| 5 | browse-changelog-target | 2254 |  | 2/3 | 77 | 595 |  |
| 6 | browse-changelog-close | 15 |  |  |  | 627 |  |
| 7 | save-alert-open | 15 |  | 1/2 | 150 | 655 |  |
| 8 | save-alert-tap-contains | 44 |  | 12/18 | 81 | 667 |  |
| 9 | save-alert | 16 |  |  |  | 682 |  |
| 10 | save-alert-dismiss-alert | 52 |  | 1/1 | 121 | 658 |  |
| 11 | watchlist-seed-open | 18 |  | 1/1 | 16 | 680 |  |
| 12 | watchlist-seed-2 | 49 |  | 1/1 | 16 | 661 |  |
| 13 | watchlist-seed-2-dismiss-alert | 15 |  |  |  | 667 |  |
| 14 | watchlist-open | 36 |  | 11/19 | 77 | 684 |  |
| 15 | watchlist-tap-1 | 39 |  | 1/1 | 16 | 666 |  |
| 16 | watchlist | 15 |  |  |  | 656 |  |
| 17 | research-policy-path-open | 14 |  | 12/28 | 69 | 670 |  |
| 18 | research-policy-path-tap-1 | 34 |  | 22/39 | 65 | 701 |  |
| 19 | research-policy-path-tap-2 | 45 |  | 0/1 | 13 | 679 |  |
| 20 | research-policy-path | 18 |  |  |  | 677 |  |
| 21 | product-disclosures-open | 7656 |  | 27/42 | 125 | 584 | 1 errors |
| 22 | product-disclosures | 759 |  | 29/57 | 57 | 525 |  |
| 23 | published-td-open | 19 |  | 21/31 | 150 | 550 |  |
| 24 | published-td | 17 |  |  |  | 544 |  |
| 25 | savings-bands-open | 8048 |  | 19/27 | 250 | 504 | 1 errors |
| 26 | savings-bands | 16 |  |  |  | 501 |  |
| 27 | projections-open | 7656 |  | 17/25 | 250 | 227 | 1 errors |
| 28 | projections-scroll | 765 |  | 26/55 | 61 | 228 |  |
| 29 | projections | 15 |  |  |  | 285 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7268 |  | 18/29 | 300 | 445 | 1 errors |
| 31 | product-facts | 821 |  | 31/56 | 65 | 386 |  |
| 32 | rba-open | 15 |  | 12/18 | 150 | 420 |  |
| 33 | rba | 17 |  |  |  | 421 |  |
| 34 | market-open | 44 |  | 34/57 | 57 | 609 |  |
| 35 | market | 16 |  |  |  | 685 |  |
| 36 | rba-response-open | 13 |  | 15/30 | 101 | 693 |  |
| 37 | rba-response | 15 |  |  |  | 475 |  |
| 38 | bank-behaviour-open | 19 |  | 17/29 | 121 | 480 |  |
| 39 | bank-behaviour | 16 |  |  |  | 479 |  |
| 40 | settings-open | 14 |  | 11/24 | 61 | 488 |  |
| 41 | settings | 2931 |  | 48/100 | 69 | 485 |  |
| 42 | settings-changelog-list | 13 |  | 111/255 | 57 | 490 |  |
| 43 | settings-changelog-target | 14 |  |  |  | 488 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 489 |  |
| 45 | td-after-scroll-open | 14 |  | 21/37 | 113 | 536 | boot js-start 477627, layout-mounted 477793, hydrated 477852, splash-hide 477852, cache-read 479500, core-ready 479518, manifest 483026, resolved 483231, market-core 527587, details-cache-read 535156, suitability-built 535156, post-refresh-wait 535174, rows-prepared 699106, search-index-idle 699106, detail-filters-idle 699106, leading-requested 699106, last-intent 699106, pricing-ready 699622, last-rows 699622, rates-ready 700004, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 7, filter-ms 149, sort-runs 1, sort-rows 2696, sort-yields 5, sort-ms 26 |
| 46 | td-after-scroll-scroll | 761 |  | 33/55 | 69 | 527 |  |
| 47 | td-after-scroll | 15 |  |  |  | 525 |  |
| 48 | profile-open | 14 |  | 10/24 | 65 | 530 |  |
| 49 | profile-tap-id | 40 |  | 13/17 | 89 | 528 |  |
| 50 | profile-scroll | 2741 |  |  |  | 528 |  |
| 51 | profile | 14 |  |  |  | 527 |  |
| 52 | product-history-open | 7132 |  | 20/27 | 150 | 571 | 1 errors |
| 53 | product-history | 18 |  |  |  | 527 |  |
| 54 | bank-history-open | 20019 |  | 16/26 | 150 | 405 | no settle |
| 55 | bank-history | 13 |  | 3/4 | 69 | 453 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7000 |  | 26/42 | 93 | 499 | 1 errors |
| 57 | mortgage-history-tap-1 | 6645 |  | 182/354 | 61 | 721 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 14 |  |  |  | 498 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 2235 |  | 17/31 | 150 | 553 | boot js-start 853035, layout-mounted 853196, hydrated 853331, splash-hide 853331, cache-read 854912, core-ready 855031, manifest 858208, resolved 858358, details-cache-read 914414, suitability-built 914415, post-refresh-wait 914865, rows-prepared 948677, search-index-idle 948677, detail-filters-idle 948677, leading-requested 948677, last-intent 948677, pricing-ready 949119, last-rows 949119, rates-ready 949432, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 99, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 4 |
| 60 | unlisted-savings-filter-tap-1 | 39 |  | 17/20 | 150 | 565 |  |
| 61 | unlisted-savings-filter-tap-2 | 44 |  | 2/2 | 32 | 567 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 563 |  |

## Errors

### 1 cold start
```
12-26 01:32:07.809 E/australianrates( 4863): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 01:36:39.799 E/australianrates( 9263): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 01:37:34.691 E/australianrates(10001): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 01:38:06.612 E/australianrates(10573): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 01:38:56.743 E/australianrates(11224): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 01:43:57.589 E/australianrates(14892): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 01:45:12.177 E/australianrates(15781): Not starting debugger since process cannot load the jdwp agent.
```
