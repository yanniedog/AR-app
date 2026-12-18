# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #53 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.8 s apart
- #51 bank-history: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 11037 |  | 52/63 | 200 | 578 | 1 errors; start 2612ms |
| 2 | browse-open | 5168 |  | 20/24 | 97 | 695 | boot js-start 81941, layout-mounted 82355, cache-read 82419, hydrated 82659, splash-hide 82659, manifest 83864, resolved 84038, core-fetched 87329, core-saved 87999, browse-ready 88096, market-core 88372, details-start 94325, rows-prepared 105050, search-index-idle 105050, detail-filters-idle 105050, leading-requested 105050, last-intent 105050, last-pricing 105709, leading-scoped 114934, leading-page 114934, pricing-ready 117219, last-rows 117219, rates-ready 121785, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10660, filter-runs 2, filter-rows 37409, filter-yields 40, filter-ms 3631, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 658 |
| 3 | browse | 51 |  |  |  | 705 |  |
| 4 | save-alert-open | 34 |  |  |  | 711 |  |
| 5 | save-alert-tap-contains | 58 |  | 12/16 | 150 | 717 |  |
| 6 | save-alert | 18 |  |  |  | 718 |  |
| 7 | save-alert-dismiss-alert | 50 |  | 1/1 | 150 | 720 |  |
| 8 | watchlist-seed-open | 17 |  | 1/1 | 32 | 728 |  |
| 9 | watchlist-seed-2 | 100 |  | 1/1 | 32 | 731 |  |
| 10 | watchlist-seed-2-dismiss-alert | 2311 |  | 3/3 | 101 | 804 |  |
| 11 | watchlist-open | 16 |  | 14/19 | 89 | 908 |  |
| 12 | watchlist-tap-1 | 52 |  | 1/1 | 16 | 908 |  |
| 13 | watchlist | 17 |  |  |  | 904 |  |
| 14 | research-policy-path-open | 15 |  | 15/25 | 117 | 926 |  |
| 15 | research-policy-path-tap-1 | 2382 |  | 29/41 | 89 | 971 |  |
| 16 | research-policy-path-tap-2 | 42 |  | 1/1 | 16 | 947 |  |
| 17 | research-policy-path | 17 |  |  |  | 948 |  |
| 18 | product-disclosures-open | 8591 |  | 29/39 | 250 | 536 | 1 errors |
| 19 | product-disclosures | 785 |  | 33/44 | 85 | 536 |  |
| 20 | published-savings-open | 21 |  | 14/21 | 200 | 561 |  |
| 21 | published-savings | 22 |  |  |  | 561 |  |
| 22 | published-td-open | 16 |  | 13/22 | 65 | 572 |  |
| 23 | published-td | 19 |  |  |  | 572 |  |
| 24 | savings-bands-open | 8139 |  | 18/27 | 300 | 544 | 1 errors |
| 25 | savings-bands | 23 |  |  |  | 534 |  |
| 26 | projections-open | 8086 |  | 18/24 | 450 | 214 | 1 errors |
| 27 | projections-scroll | 767 |  | 32/44 | 89 | 235 |  |
| 28 | projections | 16 |  |  |  | 293 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7701 |  | 16/27 | 300 | 534 | 1 errors |
| 30 | product-facts | 837 |  | 31/47 | 81 | 535 |  |
| 31 | rba-open | 18 |  | 15/18 | 109 | 566 |  |
| 32 | rba | 20 |  |  |  | 566 |  |
| 33 | market-open | 22 |  | 25/36 | 77 | 589 |  |
| 34 | market | 20 |  |  |  | 592 |  |
| 35 | rba-response-open | 18 |  | 20/26 | 150 | 606 |  |
| 36 | rba-response | 19 |  |  |  | 468 |  |
| 37 | bank-behaviour-open | 21 |  | 22/24 | 150 | 500 |  |
| 38 | bank-behaviour | 23 |  |  |  | 499 |  |
| 39 | settings-open | 15 |  | 15/21 | 77 | 479 |  |
| 40 | settings | 2985 |  | 60/81 | 89 | 476 |  |
| 41 | td-after-scroll-open | 16 |  | 27/37 | 109 | 512 | boot js-start 481463, layout-mounted 481660, hydrated 482292, splash-hide 482292, cache-read 483988, core-ready 484014, manifest 487965, resolved 487985, market-core 533549, details-cache-read 583483, suitability-built 583484, post-refresh-wait 583782, rows-prepared 627421, search-index-idle 627421, detail-filters-idle 627421, leading-requested 627421, last-intent 627421, pricing-ready 628184, last-rows 628184, rates-ready 628765, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 9, filter-ms 204, sort-runs 1, sort-rows 3186, sort-yields 9, sort-ms 95 |
| 42 | td-after-scroll-scroll | 717 |  | 16/22 | 73 | 511 |  |
| 43 | td-after-scroll | 18 |  |  |  | 510 |  |
| 44 | profile-open | 15 |  | 16/22 | 73 | 513 |  |
| 45 | profile-tap-id | 48 |  | 15/16 | 121 | 514 |  |
| 46 | profile-scroll | 2747 |  |  |  | 514 |  |
| 47 | profile | 17 |  |  |  | 513 |  |
| 48 | product-history-open | 7718 |  | 22/26 | 300 | 538 | 1 errors |
| 49 | product-history | 22 |  |  |  | 539 |  |
| 50 | bank-history-open | 20101 |  | 20/26 | 150 | 588 | no settle |
| 51 | bank-history | 20025 |  |  |  | 597 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 8053 |  | 32/41 | 200 | 539 | 1 errors |
| 53 | mortgage-history-tap-1 | 20097 |  | 177/264 | 73 | 585 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 13404 |  | 7/7 | 81 | 450 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-18 21:47:51.946 E/australianrates( 5128): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-18 21:51:45.198 E/australianrates( 9135): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-18 21:53:07.006 E/australianrates(10170): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-18 21:53:40.359 E/australianrates(10636): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-18 21:54:32.334 E/australianrates(11295): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-18 21:58:17.166 E/australianrates(14073): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-18 21:59:47.466 E/australianrates(15084): Not starting debugger since process cannot load the jdwp agent.
```
