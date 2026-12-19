# App explorer: 1.0.585 (641)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.9 s loading capture window · loading samples at least 17.8 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9239 |  | 49/61 | 250 | 496 | 1 errors; start 2179ms |
| 2 | browse-open | 2464 |  | 22/28 | 97 | 556 | boot js-start 61743, layout-mounted 62072, cache-read 62147, hydrated 62380, splash-hide 62380, manifest 63273, resolved 63421, core-fetched 66259, core-saved 66598, browse-ready 66623, market-core 66684, details-start 71162, rows-prepared 81984, search-index-idle 81984, detail-filters-idle 81984, leading-requested 81984, last-intent 81984, last-pricing 82225, leading-scoped 88382, leading-page 88382, pricing-ready 91920, last-rows 91920, rates-ready 93503, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8935, filter-runs 2, filter-rows 37409, filter-yields 23, filter-ms 1035, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 366 |
| 3 | browse | 28 |  |  |  | 567 |  |
| 4 | save-alert-open | 46 |  |  |  | 567 |  |
| 5 | save-alert-tap-contains | 57 |  | 12/17 | 81 | 569 |  |
| 6 | save-alert | 14 |  |  |  | 572 |  |
| 7 | save-alert-dismiss-alert | 38 |  | 4/4 | 125 | 545 |  |
| 8 | watchlist-seed-open | 15 |  |  |  | 697 |  |
| 9 | watchlist-seed-2 | 40 |  | 1/1 | 16 | 632 |  |
| 10 | watchlist-seed-2-dismiss-alert | 2246 |  | 1/2 | 150 | 670 |  |
| 11 | watchlist-open | 13 |  | 11/21 | 53 | 686 |  |
| 12 | watchlist-tap-1 | 38 |  | 1/1 | 16 | 680 |  |
| 13 | watchlist | 14 |  |  |  | 671 |  |
| 14 | research-policy-path-open | 16 |  | 16/29 | 81 | 687 |  |
| 15 | research-policy-path-tap-1 | 2355 |  | 25/44 | 65 | 724 |  |
| 16 | research-policy-path-tap-2 | 41 |  | 1/1 | 18 | 695 |  |
| 17 | research-policy-path | 15 |  |  |  | 695 |  |
| 18 | product-disclosures-open | 8123 |  | 25/42 | 150 | 601 | 1 errors |
| 19 | product-disclosures | 757 |  | 26/59 | 61 | 561 |  |
| 20 | published-savings-open | 24 |  | 17/29 | 129 | 592 |  |
| 21 | published-savings | 17 |  |  |  | 591 |  |
| 22 | published-td-open | 15 |  | 13/22 | 40 | 593 |  |
| 23 | published-td | 16 |  |  |  | 603 |  |
| 24 | savings-bands-open | 7635 |  | 19/29 | 200 | 556 | 1 errors |
| 25 | savings-bands | 19 |  |  |  | 558 |  |
| 26 | projections-open | 7168 |  | 13/20 | 400 | 215 | 1 errors |
| 27 | projections-scroll | 781 |  | 25/52 | 73 | 235 |  |
| 28 | projections | 14 |  |  |  | 292 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7523 |  | 21/30 | 250 | 560 | 1 errors |
| 30 | product-facts | 783 |  | 30/57 | 61 | 534 |  |
| 31 | rba-open | 32 |  | 12/23 | 77 | 567 |  |
| 32 | rba | 16 |  |  |  | 568 |  |
| 33 | market-open | 52 |  | 22/44 | 65 | 594 |  |
| 34 | market | 16 |  | 9/19 | 48 | 465 |  |
| 35 | rba-response-open | 16 |  | 13/27 | 97 | 471 |  |
| 36 | rba-response | 16 |  |  |  | 462 |  |
| 37 | bank-behaviour-open | 14 |  | 18/29 | 133 | 473 |  |
| 38 | bank-behaviour | 20 |  |  |  | 480 |  |
| 39 | settings-open | 14 |  | 11/25 | 65 | 480 |  |
| 40 | settings | 2941 |  | 45/102 | 65 | 477 |  |
| 41 | td-after-scroll-open | 14 |  | 24/35 | 129 | 512 | boot js-start 441422, layout-mounted 441641, hydrated 441641, splash-hide 441641, cache-read 443461, core-ready 443480, manifest 447015, resolved 447262, market-core 491363, details-cache-read 503846, suitability-built 503846, post-refresh-wait 503877, rows-prepared 581828, search-index-idle 581828, detail-filters-idle 581828, leading-requested 581828, last-intent 581828, pricing-ready 582375, last-rows 582375, rates-ready 582814, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 7, filter-ms 180, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 33 |
| 42 | td-after-scroll-scroll | 789 |  | 32/53 | 77 | 518 |  |
| 43 | td-after-scroll | 15 |  |  |  | 517 |  |
| 44 | profile-open | 13 |  | 11/26 | 65 | 522 |  |
| 45 | profile-tap-id | 40 |  | 15/17 | 101 | 524 |  |
| 46 | profile-scroll | 2767 |  |  |  | 525 |  |
| 47 | profile | 14 |  |  |  | 524 |  |
| 48 | product-history-open | 7474 |  | 16/27 | 200 | 636 | 1 errors |
| 49 | product-history | 16 |  |  |  | 563 |  |
| 50 | bank-history-open | 22078 |  | 17/27 | 150 | 615 | no settle |
| 51 | bank-history | 14 |  | 4/4 | 65 | 455 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7793 |  | 25/44 | 250 | 468 | 1 errors |
| 53 | mortgage-history-tap-1 | 9050 |  | 177/348 | 61 | 439 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 14 |  |  |  | 538 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 04:05:39.258 E/australianrates( 4725): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 04:09:19.444 E/australianrates( 8698): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 04:10:36.888 E/australianrates( 9726): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 04:11:08.712 E/australianrates(10167): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 04:11:59.440 E/australianrates(10914): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 04:15:39.673 E/australianrates(13708): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 04:16:55.047 E/australianrates(14624): Not starting debugger since process cannot load the jdwp agent.
```
