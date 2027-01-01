# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9881 |  | 42/62 | 117 | 467 | 1 errors; start 2487ms |
| 2 | browse-open | 19 |  | 20/26 | 93 | 508 | boot js-start 79555, layout-mounted 79991, cache-read 80098, hydrated 80253, splash-hide 80253, manifest 81445, resolved 81470, core-fetched 84250, core-saved 84662, browse-ready 84688, market-core 84823, details-start 89996, rows-prepared 99665, search-index-idle 99665, detail-filters-idle 99665, leading-requested 99665, last-intent 99665, last-pricing 99856, leading-scoped 101024, leading-page 101024, pricing-ready 103098, last-rows 103098, rates-ready 104298, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2671, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 856, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 223 |
| 3 | browse | 46 |  |  |  | 503 |  |
| 4 | browse-changelog-list | 18 |  |  |  | 540 |  |
| 5 | browse-changelog-target | 19 |  | 3/3 | 81 | 662 |  |
| 6 | browse-changelog-close | 4636 |  | 2/2 | 133 | 616 |  |
| 7 | save-alert-open | 19 |  |  |  | 639 |  |
| 8 | save-alert-tap-contains | 45 |  | 13/18 | 81 | 623 |  |
| 9 | save-alert | 20 |  |  |  | 640 |  |
| 10 | save-alert-dismiss-alert | 57 |  | 2/2 | 150 | 627 |  |
| 11 | watchlist-seed-open | 16 |  | 1/1 | 16 | 637 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 16 | 607 |  |
| 13 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 607 |  |
| 14 | watchlist-open | 14 |  | 11/21 | 61 | 615 |  |
| 15 | watchlist-tap-1 | 47 |  | 1/1 | 16 | 613 |  |
| 16 | watchlist | 15 |  |  |  | 612 |  |
| 17 | research-policy-path-open | 16 |  | 14/29 | 65 | 626 |  |
| 18 | research-policy-path-tap-1 | 54 |  | 21/40 | 73 | 640 |  |
| 19 | research-policy-path-tap-2 | 46 |  | 0/1 | 13 | 637 |  |
| 20 | research-policy-path | 15 |  |  |  | 636 |  |
| 21 | product-disclosures-open | 2532 |  | 23/43 | 133 | 517 | 1 errors |
| 22 | product-disclosures | 784 |  | 26/58 | 61 | 480 |  |
| 23 | published-td-open | 17 |  | 17/26 | 150 | 505 |  |
| 24 | published-td | 17 |  |  |  | 500 |  |
| 25 | savings-bands-open | 7412 |  | 15/27 | 250 | 519 | 1 errors |
| 26 | savings-bands | 17 |  |  |  | 480 |  |
| 27 | projections-open | 7241 |  | 16/25 | 250 | 214 | 1 errors |
| 28 | projections-scroll | 757 |  | 26/57 | 65 | 218 |  |
| 29 | projections | 15 |  |  |  | 275 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7318 |  | 15/25 | 250 | 535 | 1 errors |
| 31 | product-facts | 781 |  | 28/59 | 61 | 481 |  |
| 32 | rba-open | 19 |  | 14/24 | 97 | 512 |  |
| 33 | rba | 19 |  |  |  | 511 |  |
| 34 | market-open | 15 |  | 21/44 | 61 | 477 |  |
| 35 | market | 16 |  |  |  | 460 |  |
| 36 | rba-response-open | 14 |  | 15/30 | 101 | 457 |  |
| 37 | rba-response | 16 |  |  |  | 460 |  |
| 38 | bank-behaviour-open | 15 |  | 12/25 | 125 | 466 |  |
| 39 | bank-behaviour | 17 |  |  |  | 464 |  |
| 40 | settings-open | 15 |  | 10/25 | 57 | 473 |  |
| 41 | settings | 2914 |  | 42/103 | 57 | 470 |  |
| 42 | settings-changelog-list | 15 |  | 101/246 | 53 | 476 |  |
| 43 | settings-changelog-target | 14 |  |  |  | 475 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 475 |  |
| 45 | td-after-scroll-open | 15 |  | 20/36 | 85 | 527 | boot js-start 487156, layout-mounted 487347, hydrated 487347, splash-hide 487347, cache-read 489013, core-ready 489031, manifest 492606, resolved 492622, details-cache-read 535049, suitability-built 535050, post-refresh-wait 535145, market-core 536691, rows-prepared 707540, search-index-idle 707540, detail-filters-idle 707540, leading-requested 707540, last-intent 707540, pricing-ready 708006, last-rows 708006, rates-ready 708427, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 3, filter-ms 115, sort-runs 1, sort-rows 1813, sort-yields 3, sort-ms 18 |
| 46 | td-after-scroll-scroll | 748 |  | 26/58 | 61 | 536 |  |
| 47 | td-after-scroll | 15 |  |  |  | 535 |  |
| 48 | profile-open | 15 |  | 15/25 | 61 | 542 |  |
| 49 | profile-tap-id | 46 |  | 14/17 | 150 | 542 |  |
| 50 | profile-scroll | 2749 |  |  |  | 543 |  |
| 51 | profile | 18 |  |  |  | 542 |  |
| 52 | product-history-open | 124 |  | 18/28 | 200 | 537 | 1 errors |
| 53 | product-history | 20 |  |  |  | 483 |  |
| 54 | bank-history-open | 20115 |  | 17/29 | 101 | 372 | no settle |
| 55 | bank-history | 15 |  | 4/4 | 53 | 434 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7635 |  | 22/39 | 200 | 441 | 1 errors |
| 57 | mortgage-history-tap-1 | 46 |  | 173/341 | 65 | 416 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 14 |  |  |  | 525 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 15 |  | 16/31 | 150 | 519 | boot js-start 857346, layout-mounted 857534, hydrated 857534, splash-hide 857534, cache-read 859200, core-ready 859259, manifest 863026, resolved 863131, details-cache-read 910974, suitability-built 910975, post-refresh-wait 911142, rows-prepared 944903, search-index-idle 944903, detail-filters-idle 944903, leading-requested 944903, last-intent 944903, pricing-ready 945287, last-rows 945287, rates-ready 945583, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 63, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 5 |
| 60 | unlisted-savings-filter-tap-1 | 42 |  | 14/18 | 105 | 524 |  |
| 61 | unlisted-savings-filter-tap-2 | 41 |  | 2/2 | 30 | 525 |  |
| 62 | unlisted-savings-filter | 17 |  |  |  | 522 |  |
| 63 | settings-optional-reporting-open | 14 |  | 12/27 | 81 | 532 |  |
| 64 | settings-optional-reporting-tap-1 | 44 |  | 53/122 | 61 | 529 |  |
| 65 | settings-optional-reporting | 14 |  |  |  | 528 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 20:22:47.266 E/australianrates( 5109): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 20:27:23.086 E/australianrates( 9560): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 20:28:14.794 E/australianrates(10319): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 20:28:45.859 E/australianrates(10767): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 20:29:35.579 E/australianrates(11379): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 20:34:36.004 E/australianrates(14980): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 20:35:45.836 E/australianrates(15796): Not starting debugger since process cannot load the jdwp agent.
```
