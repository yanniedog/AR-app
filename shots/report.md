# App explorer: 1.0.556 (612)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17350 |  | 43/77 | 150 | 502 | 1 errors; start 1810ms |
| 2 | browse-open | 4827 |  | 14/26 | 93 | 508 |  |
| 3 | browse | 2185 |  | 2/2 | 32 | 608 | boot js-start 64547, layout-mounted 64835, cache-read 64920, hydrated 64997, splash-hide 64997, manifest 66044, resolved 66095, core-fetched 67645, core-saved 67843, market-core 67883, details-start 68054, details-fetched 78717, suitability-built 79937, details-saved 79985, post-refresh-wait 83176, refresh-done 83964, rows-prepared 96813, search-index-idle 96813, detail-filters-idle 96813, leading-requested 96813, last-intent 96813, last-pricing 96945, leading-scoped 98050, leading-page 98050, pricing-ready 109228, last-rows 109228, rates-ready 109465, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 883, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11934, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 91, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 34 |
| 4 | save-alert-open | 12 |  |  |  | 619 |  |
| 5 | save-alert-tap-contains | 36 |  | 12/18 | 73 | 643 |  |
| 6 | save-alert | 12 |  |  |  | 634 |  |
| 7 | save-alert-dismiss-alert | 28 |  | 1/1 | 150 | 634 |  |
| 8 | watchlist-seed-open | 13 |  | 1/1 | 16 | 639 |  |
| 9 | watchlist-seed-2 | 29 |  | 1/1 | 32 | 639 |  |
| 10 | watchlist-seed-2-dismiss-alert | 10 |  |  |  | 646 |  |
| 11 | watchlist-open | 11 |  | 10/21 | 61 | 615 |  |
| 12 | watchlist-tap-1 | 28 |  | 2/2 | 16 | 614 |  |
| 13 | watchlist | 11 |  |  |  | 614 |  |
| 14 | research-policy-path-open | 13 |  | 12/29 | 61 | 627 |  |
| 15 | research-policy-path-tap-1 | 6527 |  | 19/42 | 48 | 639 |  |
| 16 | research-policy-path-tap-2 | 26 |  | 1/1 | 16 | 641 |  |
| 17 | research-policy-path | 11 |  |  |  | 636 |  |
| 18 | product-disclosures-open | 4949 |  | 24/45 | 200 | 333 | 1 errors |
| 19 | product-disclosures | 978 |  | 21/66 | 53 | 324 |  |
| 20 | published-savings-open | 10 |  | 10/27 | 150 | 442 |  |
| 21 | published-savings | 18 |  |  |  | 437 |  |
| 22 | published-td-open | 10 |  | 10/26 | 32 | 434 |  |
| 23 | published-td | 12 |  |  |  | 431 |  |
| 24 | filtered-lender-mortgages-open | 10 |  | 10/24 | 61 | 449 |  |
| 25 | filtered-lender-mortgages | 722 |  | 9/31 | 46 | 449 |  |
| 26 | projections-open | 96 |  | 12/27 | 250 | 210 | 1 errors |
| 27 | projections-scroll | 717 |  | 19/63 | 53 | 185 |  |
| 28 | projections | 10 |  |  |  | 289 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3021 |  | 18/32 | 150 | 322 | 1 errors |
| 30 | product-facts | 906 |  | 20/66 | 61 | 316 |  |
| 31 | rba-open | 10 |  | 9/26 | 81 | 453 |  |
| 32 | rba | 13 |  |  |  | 459 |  |
| 33 | market-open | 10 |  | 13/40 | 53 | 462 |  |
| 34 | market | 12 |  |  |  | 457 |  |
| 35 | rba-response-open | 12 |  | 14/33 | 93 | 463 |  |
| 36 | rba-response | 13 |  |  |  | 465 |  |
| 37 | bank-behaviour-open | 11 |  | 16/32 | 97 | 474 |  |
| 38 | bank-behaviour | 12 |  |  |  | 469 |  |
| 39 | settings-open | 11 |  | 10/27 | 53 | 478 |  |
| 40 | settings | 2857 |  | 37/105 | 48 | 475 |  |
| 41 | debug-log-open | 10 |  | 8/27 | 38 | 479 |  |
| 42 | debug-log-tap-1 | 28 |  | 11/35 | 38 | 477 |  |
| 43 | debug-log-tap-2 | 35 |  | 10/26 | 61 | 482 |  |
| 44 | debug-log | 12 |  |  |  | 481 |  |
| 45 | profile-open | 10 |  | 9/26 | 40 | 485 |  |
| 46 | profile-tap-id | 27 |  | 15/19 | 97 | 486 |  |
| 47 | profile-scroll | 2679 |  |  |  | 485 |  |
| 48 | profile | 12 |  |  |  | 485 |  |
| 49 | product-history-open | 3020 |  | 18/31 | 200 | 331 | 1 errors |
| 50 | product-history | 12 |  |  |  | 325 |  |
| 51 | bank-history-open | 4261 |  | 18/38 | 101 | 540 |  |
| 52 | bank-history | 10 |  |  |  | 532 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 4711 |  | 21/48 | 125 | 346 | 1 errors |
| 54 | mortgage-history-tap-1 | 30 |  | 159/474 | 53 | 519 |  |
| 55 | mortgage-history | 11 |  |  |  | 516 |  |

## Errors

### 1 cold start
```
12-17 01:00:56.736 E/australianrates( 5194): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 01:03:59.106 E/australianrates( 8945): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 01:05:13.737 E/australianrates(10036): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 01:05:49.104 E/australianrates(10565): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 01:08:46.403 E/australianrates(13281): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 01:09:39.412 E/australianrates(13994): Not starting debugger since process cannot load the jdwp agent.
```
