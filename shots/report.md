# App explorer: 1.0.566 (622)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 15.3 s loading capture window · loading samples at least 10.4 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 19555 |  | 42/60 | 300 | 501 | 1 errors; start 2721ms |
| 2 | browse-open | 4999 |  | 20/29 | 93 | 529 | boot js-start 60729, layout-mounted 61203, cache-read 61289, hydrated 61482, splash-hide 61482, manifest 62595, resolved 62672, core-fetched 65708, core-saved 66055, market-core 66142, details-start 66390, details-fetched 76067, suitability-built 77869, details-saved 78041, post-refresh-wait 82585, refresh-done 83971, rows-prepared 95639, search-index-idle 95639, detail-filters-idle 95639, leading-requested 95639, last-intent 95639, last-pricing 95912, leading-scoped 96819, leading-page 96819, pricing-ready 103634, last-rows 103634, rates-ready 104019, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 334, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7336, filter-runs 2, filter-rows 37739, filter-yields 23, filter-ms 144, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 55 |
| 3 | browse | 33 |  |  |  | 532 |  |
| 4 | save-alert-open | 29 |  |  |  | 537 |  |
| 5 | save-alert-tap-contains | 35 |  | 13/18 | 81 | 534 |  |
| 6 | save-alert | 13 |  |  |  | 533 |  |
| 7 | save-alert-dismiss-alert | 41 |  | 1/1 | 150 | 534 |  |
| 8 | watchlist-seed-open | 12 |  | 1/1 | 16 | 538 |  |
| 9 | watchlist-seed-2 | 40 |  | 1/1 | 16 | 537 |  |
| 10 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 538 |  |
| 11 | watchlist-open | 15 |  | 10/19 | 73 | 548 |  |
| 12 | watchlist-tap-1 | 40 |  | 2/2 | 20 | 546 |  |
| 13 | watchlist | 14 |  |  |  | 550 |  |
| 14 | research-policy-path-open | 13 |  | 12/27 | 73 | 569 |  |
| 15 | research-policy-path-tap-1 | 35 |  | 22/35 | 61 | 607 |  |
| 16 | research-policy-path-tap-2 | 42 |  | 1/1 | 16 | 582 |  |
| 17 | research-policy-path | 14 |  |  |  | 581 |  |
| 18 | product-disclosures-open | 7576 |  | 29/47 | 250 | 320 | 1 errors |
| 19 | product-disclosures | 742 |  | 26/49 | 69 | 315 |  |
| 20 | published-savings-open | 15 |  | 12/21 | 200 | 489 |  |
| 21 | published-savings | 19 |  |  |  | 471 |  |
| 22 | published-td-open | 14 |  | 11/24 | 48 | 468 |  |
| 23 | published-td | 14 |  |  |  | 465 |  |
| 24 | filtered-lender-mortgages-open | 16 |  | 13/24 | 73 | 481 |  |
| 25 | filtered-lender-mortgages | 723 |  | 13/26 | 65 | 477 |  |
| 26 | projections-open | 7404 |  | 16/25 | 400 | 243 | 1 errors |
| 27 | projections-scroll | 758 |  | 27/54 | 65 | 191 |  |
| 28 | projections | 13 |  |  |  | 276 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3604 |  | 19/30 | 250 | 315 | 1 errors |
| 30 | product-facts | 1064 |  | 26/60 | 69 | 306 |  |
| 31 | rba-open | 12 |  | 11/19 | 101 | 391 |  |
| 32 | rba | 15 |  |  |  | 466 |  |
| 33 | market-open | 19 |  | 18/36 | 81 | 486 |  |
| 34 | market | 13 |  |  |  | 486 |  |
| 35 | rba-response-open | 13 |  | 14/29 | 133 | 495 |  |
| 36 | rba-response | 13 |  |  |  | 494 |  |
| 37 | bank-behaviour-open | 11 |  | 17/27 | 133 | 507 |  |
| 38 | bank-behaviour | 14 |  |  |  | 501 |  |
| 39 | settings-open | 13 |  | 12/24 | 61 | 505 |  |
| 40 | settings | 2891 |  | 48/94 | 65 | 501 |  |
| 41 | debug-log-open | 12 |  | 12/25 | 53 | 503 |  |
| 42 | debug-log-tap-1 | 35 |  | 13/32 | 46 | 502 |  |
| 43 | debug-log-tap-2 | 40 |  | 12/26 | 53 | 506 |  |
| 44 | debug-log | 13 |  |  |  | 505 |  |
| 45 | profile-open | 13 |  | 11/24 | 65 | 509 |  |
| 46 | profile-tap-id | 37 |  | 15/18 | 105 | 509 |  |
| 47 | profile-scroll | 2745 |  |  |  | 510 |  |
| 48 | profile | 12 |  |  |  | 509 |  |
| 49 | product-history-open | 7141 |  | 21/27 | 350 | 323 | 1 errors |
| 50 | product-history | 13 |  |  |  | 310 |  |
| 51 | bank-history-open | 2177 |  | 17/30 | 150 | 507 |  |
| 52 | bank-history | 18 |  | 1/1 | 16 | 537 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7295 |  | 30/45 | 150 | 334 | 1 errors |
| 54 | mortgage-history-tap-1 | 36 |  | 128/241 | 69 | 507 |  |
| 55 | mortgage-history | 13 |  |  |  | 481 |  |

## Errors

### 1 cold start
```
12-17 07:18:09.294 E/australianrates( 4701): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 07:21:12.157 E/australianrates( 8945): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 07:22:31.474 E/australianrates(10067): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 07:23:13.405 E/australianrates(10655): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 07:26:15.044 E/australianrates(13472): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 07:27:09.845 E/australianrates(14202): Not starting debugger since process cannot load the jdwp agent.
```
