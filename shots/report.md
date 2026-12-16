# App explorer: 1.0.547 (603)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 16840 |  | 43/67 | 200 | 412 | 1 errors; start 2303ms |
| 2 | browse-open | 4750 |  | 13/18 | 133 | 509 | boot js-start 68309, layout-mounted 68770, cache-read 68868, hydrated 69048, splash-hide 69048, manifest 70040, resolved 70434, core-fetched 73015, core-saved 73374, details-start 73621, details-fetched 82812, suitability-built 84504, post-refresh-wait 85965, rows-prepared 92590, search-index-idle 92590, detail-filters-idle 92590, leading-requested 92590, last-intent 92590, last-pricing 92780, leading-scoped 93927, leading-page 93927, pricing-ready 101934, last-rows 101934, rates-ready 102175, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 145, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8769, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 57, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 20 |
| 3 | browse | 13 |  |  |  | 519 |  |
| 4 | save-alert-open | 15 |  |  |  | 606 |  |
| 5 | save-alert-tap-contains | 82 |  | 12/18 | 85 | 622 |  |
| 6 | save-alert | 12 |  |  |  | 627 |  |
| 7 | save-alert-dismiss-alert | 47 |  | 1/1 | 150 | 610 |  |
| 8 | watchlist-seed-open | 12 |  | 1/1 | 16 | 607 |  |
| 9 | watchlist-seed-2 | 43 |  | 0/1 | 11 | 607 |  |
| 10 | watchlist-seed-2-dismiss-alert | 12 |  |  |  | 608 |  |
| 11 | watchlist-open | 12 |  | 10/21 | 44 | 616 |  |
| 12 | watchlist-tap-1 | 25 |  | 2/2 | 16 | 614 |  |
| 13 | watchlist | 13 |  |  |  | 613 |  |
| 14 | research-policy-path-open | 11 |  | 13/27 | 73 | 628 |  |
| 15 | research-policy-path-tap-1 | 2247 |  | 20/47 | 65 | 669 |  |
| 16 | research-policy-path-tap-2 | 26 |  | 1/1 | 16 | 643 |  |
| 17 | research-policy-path | 12 |  |  |  | 636 |  |
| 18 | product-disclosures-open | 3781 |  | 18/30 | 150 | 344 | 1 errors |
| 19 | product-disclosures | 929 |  | 24/66 | 57 | 335 |  |
| 20 | published-savings-open | 10 |  | 14/30 | 117 | 398 |  |
| 21 | published-savings | 13 |  |  |  | 446 |  |
| 22 | published-td-open | 12 |  | 12/25 | 38 | 448 |  |
| 23 | published-td | 12 |  |  |  | 442 |  |
| 24 | filtered-lender-mortgages-open | 11 |  | 11/25 | 69 | 479 |  |
| 25 | filtered-lender-mortgages | 704 |  | 10/23 | 44 | 474 |  |
| 26 | projections-open | 3108 |  | 9/14 | 500 | 218 | 1 errors |
| 27 | projections-scroll | 920 |  | 26/60 | 69 | 187 |  |
| 28 | projections | 13 |  |  |  | 284 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3142 |  | 17/30 | 133 | 317 | 1 errors |
| 30 | product-facts | 942 |  | 22/64 | 57 | 301 |  |
| 31 | rba-open | 12 |  | 11/24 | 65 | 382 |  |
| 32 | rba | 12 |  |  |  | 455 |  |
| 33 | market-open | 11 |  | 17/44 | 57 | 476 |  |
| 34 | market | 12 |  |  |  | 476 |  |
| 35 | rba-response-open | 11 |  | 10/35 | 69 | 485 |  |
| 36 | rba-response | 12 |  |  |  | 482 |  |
| 37 | bank-behaviour-open | 11 |  | 15/32 | 85 | 503 |  |
| 38 | bank-behaviour | 12 |  |  |  | 494 |  |
| 39 | settings-open | 11 |  | 8/27 | 48 | 499 |  |
| 40 | settings | 2795 |  | 32/105 | 53 | 495 |  |
| 41 | debug-log-open | 11 |  | 8/28 | 48 | 497 |  |
| 42 | debug-log-tap-1 | 30 |  | 12/35 | 38 | 496 |  |
| 43 | debug-log-tap-2 | 34 |  | 9/27 | 48 | 500 |  |
| 44 | debug-log | 12 |  |  |  | 499 |  |
| 45 | profile-open | 10 |  | 10/27 | 53 | 503 |  |
| 46 | profile-tap-id | 25 |  | 13/17 | 89 | 503 |  |
| 47 | profile-scroll | 2715 |  |  |  | 503 |  |
| 48 | profile | 12 |  |  |  | 503 |  |
| 49 | product-history-open | 3868 |  | 16/26 | 200 | 338 | 1 errors |
| 50 | product-history | 12 |  |  |  | 339 |  |
| 51 | bank-history-open | 2137 |  | 20/34 | 101 | 490 |  |
| 52 | bank-history | 11 |  |  |  | 506 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 4009 |  | 18/31 | 125 | 355 | 1 errors |
| 54 | mortgage-history-tap-1 | 10 |  | 167/483 | 53 | 516 | not found: {"label":"30 days"} |
| 55 | mortgage-history | 9 |  |  |  | 521 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 17:23:22.694 E/australianrates( 5440): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-16 17:26:18.642 E/australianrates( 9194): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-16 17:27:33.498 E/australianrates(10267): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-16 17:28:13.059 E/australianrates(10851): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-16 17:31:10.572 E/australianrates(13421): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-16 17:32:01.901 E/australianrates(14107): Not starting debugger since process cannot load the jdwp agent.
```
