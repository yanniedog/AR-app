# App explorer: 1.0.559 (615)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 19.3 s loading capture window · loading samples at least 13.7 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 5

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 22201 |  | 41/66 | 250 | 480 | 1 errors; start 1905ms |
| 2 | browse-open | 22 |  |  |  | 578 |  |
| 3 | browse | 33 |  | 16/22 | 150 | 524 |  |
| 4 | save-alert-open | 33 |  |  |  | 538 |  |
| 5 | save-alert-tap-contains | 59 |  | 14/17 | 93 | 621 |  |
| 6 | save-alert | 19 |  |  |  | 601 |  |
| 7 | save-alert-dismiss-alert | 51 |  | 1/1 | 150 | 608 |  |
| 8 | watchlist-seed-open | 16 |  | 0/1 | 10 | 632 |  |
| 9 | watchlist-seed-2 | 2295 |  | 3/3 | 16 | 619 | boot js-start 70929, layout-mounted 71165, cache-read 71242, hydrated 71322, splash-hide 71322, manifest 72082, resolved 72378, core-fetched 75476, core-saved 76006, market-core 76122, details-start 76607, details-fetched 89663, suitability-built 91734, details-saved 91873, post-refresh-wait 97804, refresh-done 98984, rows-prepared 111705, search-index-idle 111705, detail-filters-idle 111705, leading-requested 111705, last-intent 111705, last-pricing 112088, leading-scoped 114018, leading-page 114018, pricing-ready 168531, last-rows 168531, rates-ready 168898, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4233, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 55907, filter-runs 2, filter-rows 37741, filter-yields 27, filter-ms 154, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 49 |
| 10 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 611 |  |
| 11 | watchlist-open | 13 |  | 12/20 | 81 | 614 |  |
| 12 | watchlist-tap-1 | 42 |  | 2/2 | 16 | 610 |  |
| 13 | watchlist | 14 |  |  |  | 609 |  |
| 14 | research-policy-path-open | 14 |  | 14/27 | 61 | 626 |  |
| 15 | research-policy-path-tap-1 | 2347 |  | 26/44 | 73 | 665 |  |
| 16 | research-policy-path-tap-2 | 41 |  | 1/1 | 17 | 636 |  |
| 17 | research-policy-path | 14 |  |  |  | 634 |  |
| 18 | product-disclosures-open | 7302 |  | 28/44 | 150 | 321 | 1 errors |
| 19 | product-disclosures | 706 |  | 15/26 | 73 | 312 |  |
| 20 | published-savings-open | 15 |  | 14/25 | 150 | 463 |  |
| 21 | published-savings | 16 |  |  |  | 461 |  |
| 22 | published-td-open | 14 |  | 13/22 | 61 | 461 |  |
| 23 | published-td | 13 |  |  |  | 459 |  |
| 24 | filtered-lender-mortgages-open | 14 |  | 12/24 | 97 | 478 |  |
| 25 | filtered-lender-mortgages | 709 |  | 12/24 | 46 | 472 |  |
| 26 | projections-open | 7599 |  | 16/25 | 400 | 214 | 1 errors |
| 27 | projections-scroll | 746 |  | 28/52 | 77 | 186 |  |
| 28 | projections | 15 |  |  |  | 281 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7769 |  | 22/31 | 300 | 315 | 1 errors |
| 30 | product-facts | 766 |  | 16/28 | 61 | 304 |  |
| 31 | rba-open | 15 |  | 12/19 | 89 | 384 |  |
| 32 | rba | 16 |  |  |  | 467 |  |
| 33 | market-open | 20 |  | 19/39 | 65 | 502 |  |
| 34 | market | 20 |  |  |  | 481 |  |
| 35 | rba-response-open | 15 |  | 17/29 | 117 | 477 |  |
| 36 | rba-response | 15 |  |  |  | 482 |  |
| 37 | bank-behaviour-open | 2223 |  | 14/30 | 150 | 484 |  |
| 38 | bank-behaviour | 15 |  |  |  | 485 |  |
| 39 | settings-open | 14 |  | 13/27 | 73 | 494 |  |
| 40 | settings | 2888 |  | 53/91 | 69 | 491 |  |
| 41 | debug-log-open | 17 |  | 13/23 | 48 | 524 |  |
| 42 | debug-log-tap-1 | 38 |  | 15/31 | 53 | 500 |  |
| 43 | debug-log-tap-2 | 40 |  | 15/27 | 65 | 504 |  |
| 44 | debug-log | 14 |  |  |  | 503 |  |
| 45 | profile-open | 14 |  | 12/23 | 81 | 507 |  |
| 46 | profile-tap-id | 52 |  | 13/16 | 117 | 508 |  |
| 47 | profile-scroll | 2740 |  |  |  | 508 |  |
| 48 | profile | 15 |  |  |  | 507 |  |
| 49 | product-history-open | 7282 |  | 23/33 | 250 | 351 | 1 errors |
| 50 | product-history | 14 |  |  |  | 342 |  |
| 51 | bank-history-open | 2192 |  | 23/34 | 105 | 517 |  |
| 52 | bank-history | 15 |  | 1/1 | 16 | 538 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 18 |  | 14/26 | 81 | 571 |  |
| 54 | mortgage-history-tap-1 | 11 |  | 224/434 | 65 | 622 | not found: {"label":"30 days"} |
| 55 | mortgage-history | 11 |  |  |  | 608 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-17 02:55:17.352 E/australianrates( 4967): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 02:58:25.952 E/australianrates( 9084): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 02:59:45.434 E/australianrates(10226): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 03:00:28.654 E/australianrates(10838): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 03:03:38.173 E/australianrates(13459): Not starting debugger since process cannot load the jdwp agent.
```
