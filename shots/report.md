# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 18.3 s loading capture window · loading samples at least 16.2 s apart
- #51 bank-history: 18.3 s loading capture window · loading samples at least 16.1 s apart
- #53 mortgage-history-tap-1: 18.2 s loading capture window · loading samples at least 16.1 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17224 |  | 48/61 | 400 | 639 | 1 errors; start 4288ms |
| 2 | browse-open | 4904 |  | 18/23 | 150 | 538 |  |
| 3 | browse | 59 |  |  |  | 546 | boot js-start 76966, layout-mounted 77529, cache-read 77779, hydrated 78339, splash-hide 78339, manifest 80509, resolved 80788, core-fetched 85210, core-saved 85820, browse-ready 85895, market-core 85997, details-start 94779, rows-prepared 104144, search-index-idle 104144, detail-filters-idle 104144, leading-requested 104144, last-intent 104144, last-pricing 104565, leading-scoped 112870, leading-page 112870, pricing-ready 116905, last-rows 116905, rates-ready 122083, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 65, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11604, filter-runs 2, filter-rows 37409, filter-yields 43, filter-ms 3492, sort-runs 1, sort-rows 2125, sort-yields 8, sort-ms 1487 |
| 4 | save-alert-open | 36 |  |  |  | 558 |  |
| 5 | save-alert-tap-contains | 89 |  | 13/16 | 101 | 565 |  |
| 6 | save-alert | 27 |  |  |  | 566 |  |
| 7 | save-alert-dismiss-alert | 97 |  | 1/1 | 200 | 568 |  |
| 8 | watchlist-seed-open | 19 |  | 1/1 | 32 | 575 |  |
| 9 | watchlist-seed-2 | 53 |  | 1/1 | 17 | 578 |  |
| 10 | watchlist-seed-2-dismiss-alert | 25 |  | 3/3 | 113 | 532 |  |
| 11 | watchlist-open | 18 |  | 11/19 | 101 | 601 |  |
| 12 | watchlist-tap-1 | 2316 |  | 1/1 | 17 | 611 |  |
| 13 | watchlist | 21 |  |  |  | 592 |  |
| 14 | research-policy-path-open | 21 |  | 17/24 | 129 | 611 |  |
| 15 | research-policy-path-tap-1 | 58 |  | 22/36 | 97 | 653 |  |
| 16 | research-policy-path-tap-2 | 57 |  | 1/1 | 32 | 632 |  |
| 17 | research-policy-path | 24 |  |  |  | 631 |  |
| 18 | product-disclosures-open | 8785 |  | 19/26 | 350 | 529 | 1 errors |
| 19 | product-disclosures | 865 |  | 35/47 | 81 | 531 |  |
| 20 | published-savings-open | 22 |  | 16/22 | 250 | 555 |  |
| 21 | published-savings | 20 |  |  |  | 556 |  |
| 22 | published-td-open | 21 |  | 16/23 | 65 | 567 |  |
| 23 | published-td | 26 |  |  |  | 567 |  |
| 24 | savings-bands-open | 7554 |  | 21/27 | 450 | 528 | 1 errors |
| 25 | savings-bands | 28 |  |  |  | 530 |  |
| 26 | projections-open | 7493 |  | 15/18 | 650 | 213 | 1 errors |
| 27 | projections-scroll | 787 |  | 32/48 | 89 | 238 |  |
| 28 | projections | 19 |  |  |  | 290 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7286 |  | 23/28 | 300 | 546 | 1 errors |
| 30 | product-facts | 742 |  | 16/22 | 65 | 530 |  |
| 31 | rba-open | 22 |  | 12/19 | 150 | 558 |  |
| 32 | rba | 22 |  |  |  | 559 |  |
| 33 | market-open | 2394 |  | 24/37 | 85 | 583 |  |
| 34 | market | 22 |  |  |  | 583 |  |
| 35 | rba-response-open | 24 |  | 22/29 | 150 | 598 |  |
| 36 | rba-response | 22 |  |  |  | 603 |  |
| 37 | bank-behaviour-open | 22 |  |  |  | 474 |  |
| 38 | bank-behaviour | 95 |  | 9/13 | 77 | 469 |  |
| 39 | settings-open | 22 |  | 14/23 | 81 | 476 |  |
| 40 | settings | 3130 |  | 51/78 | 81 | 473 |  |
| 41 | td-after-scroll-open | 21 |  | 24/32 | 133 | 518 | boot js-start 491644, layout-mounted 491893, hydrated 492585, splash-hide 492585, cache-read 494416, core-ready 494447, manifest 498073, resolved 498100, market-core 544217, details-cache-read 589916, suitability-built 589916, post-refresh-wait 590260, rows-prepared 639300, search-index-idle 639300, detail-filters-idle 639300, leading-requested 639300, last-intent 639300, pricing-ready 640138, last-rows 640138, rates-ready 640810, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 10, filter-ms 292, sort-runs 1, sort-rows 3186, sort-yields 9, sort-ms 61 |
| 42 | td-after-scroll-scroll | 780 |  | 36/46 | 77 | 515 |  |
| 43 | td-after-scroll | 20 |  |  |  | 515 |  |
| 44 | profile-open | 20 |  | 12/20 | 89 | 517 |  |
| 45 | profile-tap-id | 45 |  | 15/16 | 121 | 517 |  |
| 46 | profile-scroll | 2757 |  |  |  | 517 |  |
| 47 | profile | 21 |  |  |  | 517 |  |
| 48 | product-history-open | 2630 |  | 23/29 | 450 | 532 | 1 errors |
| 49 | product-history | 23 |  |  |  | 533 |  |
| 50 | bank-history-open | 20654 |  | 19/26 | 150 | 579 | no settle |
| 51 | bank-history | 20536 |  |  |  | 590 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7807 |  | 28/33 | 500 | 534 | 1 errors |
| 53 | mortgage-history-tap-1 | 20473 |  | 180/279 | 73 | 584 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 9160 |  | 5/6 | 101 | 451 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 09:47:10.720 E/australianrates( 4431): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 09:51:11.727 E/australianrates( 8484): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 09:52:39.304 E/australianrates( 9526): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 09:53:12.786 E/australianrates( 9963): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 09:54:06.523 E/australianrates(10605): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 09:57:58.548 E/australianrates(13390): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 09:59:28.928 E/australianrates(14355): Not starting debugger since process cannot load the jdwp agent.
```
