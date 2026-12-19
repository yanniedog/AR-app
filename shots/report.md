# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.3 s loading capture window · loading samples at least 17.3 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7184 |  | 40/56 | 250 | 648 | 1 errors; start 1984ms |
| 2 | browse-open | 27 |  | 17/27 | 150 | 709 | boot js-start 67609, layout-mounted 67889, cache-read 67944, hydrated 68058, splash-hide 68058, manifest 68748, resolved 68793, core-fetched 70662, core-saved 70924, browse-ready 70945, market-core 70998, details-start 75326, rows-prepared 85457, search-index-idle 85457, detail-filters-idle 85457, leading-requested 85457, last-intent 85457, last-pricing 85957, leading-scoped 88491, leading-page 88491, pricing-ready 89487, last-rows 89487, rates-ready 90516, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2971, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 706, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 209 |
| 3 | browse | 39 |  |  |  | 703 |  |
| 4 | save-alert-open | 43 |  |  |  | 713 |  |
| 5 | save-alert-tap-contains | 40 |  | 11/17 | 65 | 717 |  |
| 6 | save-alert | 14 |  | 3/3 | 48 | 736 |  |
| 7 | save-alert-dismiss-alert | 31 |  | 3/3 | 150 | 821 |  |
| 8 | watchlist-seed-open | 17 |  |  |  | 627 |  |
| 9 | watchlist-seed-2 | 35 |  | 1/1 | 16 | 635 |  |
| 10 | watchlist-seed-2-dismiss-alert | 15 |  |  |  | 722 |  |
| 11 | watchlist-open | 12 |  | 10/20 | 77 | 723 |  |
| 12 | watchlist-tap-1 | 38 |  | 1/1 | 16 | 713 |  |
| 13 | watchlist | 14 |  |  |  | 713 |  |
| 14 | research-policy-path-open | 16 |  | 15/31 | 69 | 740 |  |
| 15 | research-policy-path-tap-1 | 2301 |  | 20/43 | 65 | 784 |  |
| 16 | research-policy-path-tap-2 | 35 |  | 0/1 | 10 | 756 |  |
| 17 | research-policy-path | 15 |  |  |  | 754 |  |
| 18 | product-disclosures-open | 7278 |  | 23/42 | 150 | 585 | 1 errors |
| 19 | product-disclosures | 798 |  | 26/58 | 61 | 562 |  |
| 20 | published-savings-open | 14 |  | 15/26 | 150 | 592 |  |
| 21 | published-savings | 16 |  |  |  | 594 |  |
| 22 | published-td-open | 18 |  | 12/26 | 34 | 373 |  |
| 23 | published-td | 12 |  |  |  | 370 |  |
| 24 | savings-bands-open | 6680 |  | 17/29 | 150 | 609 | 1 errors |
| 25 | savings-bands | 17 |  |  |  | 561 |  |
| 26 | projections-open | 168 |  | 12/16 | 400 | 215 | 1 errors |
| 27 | projections-scroll | 726 |  | 24/59 | 65 | 188 |  |
| 28 | projections | 14 |  |  |  | 284 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7037 |  | 23/27 | 200 | 609 | 1 errors |
| 30 | product-facts | 757 |  | 26/60 | 53 | 561 |  |
| 31 | rba-open | 13 |  | 11/24 | 65 | 595 |  |
| 32 | rba | 13 |  |  |  | 598 |  |
| 33 | market-open | 26 |  | 23/57 | 61 | 647 |  |
| 34 | market | 15 |  |  |  | 435 |  |
| 35 | rba-response-open | 13 |  | 11/30 | 109 | 442 |  |
| 36 | rba-response | 13 |  |  |  | 444 |  |
| 37 | bank-behaviour-open | 12 |  | 14/29 | 109 | 462 |  |
| 38 | bank-behaviour | 14 |  |  |  | 457 |  |
| 39 | settings-open | 13 |  | 10/28 | 53 | 465 |  |
| 40 | settings | 2863 |  | 40/103 | 61 | 461 |  |
| 41 | td-after-scroll-open | 12 |  | 23/37 | 73 | 530 | boot js-start 415911, layout-mounted 416086, hydrated 416495, splash-hide 416495, cache-read 417826, core-ready 417846, manifest 421531, resolved 421621, market-core 463949, details-cache-read 468020, suitability-built 468020, post-refresh-wait 468058, rows-prepared 548290, search-index-idle 548290, detail-filters-idle 548290, leading-requested 548290, last-intent 548290, pricing-ready 548733, last-rows 548733, rates-ready 549150, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 152, sort-runs 1, sort-rows 3186, sort-yields 5, sort-ms 29 |
| 42 | td-after-scroll-scroll | 719 |  | 25/58 | 57 | 523 |  |
| 43 | td-after-scroll | 13 |  |  |  | 521 |  |
| 44 | profile-open | 13 |  | 9/28 | 48 | 529 |  |
| 45 | profile-tap-id | 31 |  | 16/19 | 113 | 527 |  |
| 46 | profile-scroll | 2743 |  |  |  | 527 |  |
| 47 | profile | 13 |  |  |  | 527 |  |
| 48 | product-history-open | 115 |  | 18/28 | 250 | 635 | 1 errors |
| 49 | product-history | 13 |  |  |  | 564 |  |
| 50 | bank-history-open | 21475 |  | 11/23 | 150 | 423 | no settle |
| 51 | bank-history | 10 |  | 3/4 | 32 | 456 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 6339 |  | 19/29 | 150 | 471 | 1 errors |
| 53 | mortgage-history-tap-1 | 2177 |  | 144/366 | 57 | 428 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 11 |  |  |  | 495 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-18 23:47:24.906 E/australianrates( 5367): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-18 23:50:46.271 E/australianrates( 9272): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-18 23:52:00.247 E/australianrates(10317): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-18 23:52:29.389 E/australianrates(10746): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-18 23:53:13.425 E/australianrates(11554): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-18 23:56:42.363 E/australianrates(14313): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-18 23:57:51.699 E/australianrates(15181): Not starting debugger since process cannot load the jdwp agent.
```
