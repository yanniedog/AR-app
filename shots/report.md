# App explorer: 1.0.554 (610)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17748 |  | 42/67 | 150 | 517 | 1 errors; start 2595ms |
| 2 | browse-open | 2368 |  | 15/27 | 117 | 518 |  |
| 3 | browse | 15 |  | 2/2 | 18 | 565 | boot js-start 62659, layout-mounted 63081, cache-read 63264, hydrated 63581, splash-hide 63581, manifest 64694, resolved 64729, core-fetched 67405, core-saved 67899, market-core 67946, details-start 68461, details-fetched 77815, suitability-built 79683, details-saved 79926, post-refresh-wait 82794, refresh-done 83440, rows-prepared 94410, search-index-idle 94410, detail-filters-idle 94410, leading-requested 94410, last-intent 94410, last-pricing 94618, leading-scoped 95541, leading-page 95541, pricing-ready 102147, last-rows 102147, rates-ready 102460, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 527, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7109, filter-runs 2, filter-rows 37741, filter-yields 22, filter-ms 117, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 50 |
| 4 | save-alert-open | 13 |  |  |  | 608 |  |
| 5 | save-alert-tap-contains | 40 |  | 8/16 | 61 | 629 |  |
| 6 | save-alert | 13 |  |  |  | 629 |  |
| 7 | save-alert-dismiss-alert | 40 |  | 1/1 | 101 | 626 |  |
| 8 | watchlist-seed-open | 12 |  | 1/1 | 16 | 628 |  |
| 9 | watchlist-seed-2 | 33 |  | 0/1 | 12 | 627 |  |
| 10 | watchlist-seed-2-dismiss-alert | 12 |  |  |  | 630 |  |
| 11 | watchlist-open | 12 |  | 9/21 | 61 | 636 |  |
| 12 | watchlist-tap-1 | 31 |  | 2/2 | 16 | 635 |  |
| 13 | watchlist | 13 |  |  |  | 634 |  |
| 14 | research-policy-path-open | 11 |  | 12/29 | 81 | 650 |  |
| 15 | research-policy-path-tap-1 | 2312 |  | 23/47 | 53 | 675 |  |
| 16 | research-policy-path-tap-2 | 35 |  | 1/1 | 16 | 674 |  |
| 17 | research-policy-path | 12 |  |  |  | 673 |  |
| 18 | product-disclosures-open | 4817 |  | 24/48 | 150 | 344 | 1 errors |
| 19 | product-disclosures | 941 |  | 24/63 | 61 | 342 |  |
| 20 | published-savings-open | 12 |  | 10/27 | 150 | 403 |  |
| 21 | published-savings | 11 |  |  |  | 450 |  |
| 22 | published-td-open | 26 |  | 13/24 | 40 | 451 |  |
| 23 | published-td | 11 |  |  |  | 444 |  |
| 24 | filtered-lender-mortgages-open | 11 |  | 9/26 | 53 | 488 |  |
| 25 | filtered-lender-mortgages | 714 |  | 9/31 | 36 | 476 |  |
| 26 | projections-open | 7265 |  | 17/30 | 300 | 258 | 2 errors |
| 27 | projections-scroll | 729 |  | 23/59 | 65 | 191 |  |
| 28 | projections | 11 |  |  |  | 285 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 5778 |  | 18/34 | 200 | 347 | 1 errors |
| 30 | product-facts | 976 |  | 20/68 | 57 | 338 |  |
| 31 | rba-open | 11 |  | 8/25 | 65 | 407 |  |
| 32 | rba | 12 |  |  |  | 431 |  |
| 33 | market-open | 11 |  | 17/40 | 57 | 475 |  |
| 34 | market | 11 |  |  |  | 458 |  |
| 35 | rba-response-open | 11 |  | 14/32 | 89 | 461 |  |
| 36 | rba-response | 12 |  |  |  | 465 |  |
| 37 | bank-behaviour-open | 11 |  | 11/33 | 101 | 475 |  |
| 38 | bank-behaviour | 12 |  |  |  | 472 |  |
| 39 | settings-open | 11 |  | 10/27 | 57 | 486 |  |
| 40 | settings | 2822 |  | 31/111 | 48 | 482 |  |
| 41 | debug-log-open | 10 |  | 6/27 | 42 | 490 |  |
| 42 | debug-log-tap-1 | 26 |  | 8/35 | 32 | 490 |  |
| 43 | debug-log-tap-2 | 31 |  |  |  | 494 |  |
| 44 | debug-log | 12 |  |  |  | 493 |  |
| 45 | profile-open | 11 |  | 7/26 | 42 | 498 |  |
| 46 | profile-tap-id | 27 |  | 12/18 | 73 | 500 |  |
| 47 | profile-scroll | 2705 |  |  |  | 500 |  |
| 48 | profile | 12 |  |  |  | 499 |  |
| 49 | product-history-open | 5321 |  | 19/32 | 200 | 357 | 1 errors |
| 50 | product-history | 11 |  |  |  | 337 |  |
| 51 | bank-history-open | 4249 |  | 18/32 | 81 | 559 |  |
| 52 | bank-history | 9 |  |  |  | 536 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 3279 |  | 17/31 | 200 | 340 | 1 errors |
| 54 | mortgage-history-tap-1 | 9 |  | 152/504 | 53 | 534 | not found: {"label":"30 days"} |
| 55 | mortgage-history | 9 |  |  |  | 530 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 23:52:54.129 E/australianrates( 5049): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-16 23:55:51.830 E/australianrates( 8945): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-16 23:57:06.891 E/australianrates(10065): Not starting debugger since process cannot load the jdwp agent.
12-16 23:57:07.909 E/unknown:StateWrapperImpl(10065): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-16 23:57:47.936 E/australianrates(10648): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 00:00:45.333 E/australianrates(13360): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 00:01:38.344 E/australianrates(14078): Not starting debugger since process cannot load the jdwp agent.
```
