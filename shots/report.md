# App explorer: 1.0.553 (609)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 16422 |  | 38/72 | 150 | 527 | 1 errors; start 2485ms |
| 2 | browse-open | 2264 |  | 17/27 | 93 | 514 | boot js-start 61814, layout-mounted 62391, cache-read 62563, hydrated 62712, splash-hide 62712, manifest 63982, resolved 64006, core-fetched 66163, core-saved 66486, market-core 66569, details-start 66698, details-fetched 76072, suitability-built 77323, details-saved 77357, post-refresh-wait 80985, refresh-done 81769, rows-prepared 91868, search-index-idle 91868, detail-filters-idle 91868, leading-requested 91868, last-intent 91868, last-pricing 92025, leading-scoped 92838, leading-page 92838, pricing-ready 99053, last-rows 99053, rates-ready 99284, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 486, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6639, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 88, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 43 |
| 3 | browse | 14 |  |  |  | 582 |  |
| 4 | save-alert-open | 12 |  |  |  | 611 |  |
| 5 | save-alert-tap-contains | 36 |  | 14/19 | 65 | 625 |  |
| 6 | save-alert | 12 |  |  |  | 619 |  |
| 7 | save-alert-dismiss-alert | 24 |  | 1/1 | 77 | 619 |  |
| 8 | watchlist-seed-open | 11 |  | 1/1 | 16 | 621 |  |
| 9 | watchlist-seed-2 | 27 |  | 0/1 | 10 | 622 |  |
| 10 | watchlist-seed-2-dismiss-alert | 10 |  |  |  | 622 |  |
| 11 | watchlist-open | 10 |  | 9/22 | 48 | 628 |  |
| 12 | watchlist-tap-1 | 36 |  | 2/2 | 16 | 631 |  |
| 13 | watchlist | 11 |  |  |  | 634 |  |
| 14 | research-policy-path-open | 10 |  | 8/28 | 65 | 652 |  |
| 15 | research-policy-path-tap-1 | 6507 |  | 17/47 | 48 | 677 |  |
| 16 | research-policy-path-tap-2 | 29 |  | 1/1 | 16 | 674 |  |
| 17 | research-policy-path | 11 |  |  |  | 668 |  |
| 18 | product-disclosures-open | 5117 |  | 18/31 | 200 | 333 | 1 errors |
| 19 | product-disclosures | 970 |  | 20/67 | 53 | 319 |  |
| 20 | published-savings-open | 11 |  | 12/29 | 150 | 380 |  |
| 21 | published-savings | 11 |  |  |  | 466 |  |
| 22 | published-td-open | 11 |  | 11/26 | 42 | 460 |  |
| 23 | published-td | 11 |  |  |  | 457 |  |
| 24 | filtered-lender-mortgages-open | 10 |  | 9/26 | 69 | 469 |  |
| 25 | filtered-lender-mortgages | 698 |  | 9/28 | 48 | 473 |  |
| 26 | projections-open | 46 |  | 13/30 | 350 | 214 | 2 errors |
| 27 | projections-scroll | 768 |  | 18/63 | 53 | 188 |  |
| 28 | projections | 10 |  |  |  | 280 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3369 |  | 17/35 | 200 | 310 | 1 errors |
| 30 | product-facts | 942 |  | 17/71 | 48 | 295 |  |
| 31 | rba-open | 11 |  | 7/21 | 48 | 415 |  |
| 32 | rba | 12 |  |  |  | 451 |  |
| 33 | market-open | 31 |  | 17/39 | 61 | 465 |  |
| 34 | market | 11 |  |  |  | 460 |  |
| 35 | rba-response-open | 10 |  | 13/29 | 93 | 474 |  |
| 36 | rba-response | 12 |  |  |  | 479 |  |
| 37 | bank-behaviour-open | 11 |  | 12/29 | 117 | 490 |  |
| 38 | bank-behaviour | 12 |  |  |  | 491 |  |
| 39 | settings-open | 11 |  | 9/28 | 57 | 504 |  |
| 40 | settings | 2907 |  | 34/114 | 53 | 500 |  |
| 41 | debug-log-open | 10 |  | 7/26 | 36 | 507 |  |
| 42 | debug-log-tap-1 | 26 |  | 8/35 | 34 | 506 |  |
| 43 | debug-log-tap-2 | 26 |  | 10/28 | 65 | 510 |  |
| 44 | debug-log | 11 |  |  |  | 509 |  |
| 45 | profile-open | 11 |  | 10/29 | 48 | 516 |  |
| 46 | profile-tap-id | 27 |  | 12/18 | 89 | 517 |  |
| 47 | profile-scroll | 2693 |  |  |  | 517 |  |
| 48 | profile | 11 |  |  |  | 517 |  |
| 49 | product-history-open | 3414 |  | 20/31 | 200 | 307 | 1 errors |
| 50 | product-history | 11 |  |  |  | 302 |  |
| 51 | bank-history-open | 4242 |  | 18/38 | 69 | 487 |  |
| 52 | bank-history | 9 |  |  |  | 492 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 5612 |  | 15/34 | 200 | 354 | 1 errors |
| 54 | mortgage-history-tap-1 | 10 |  | 151/496 | 48 | 522 | not found: {"label":"30 days"} |
| 55 | mortgage-history | 10 |  |  |  | 515 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 22:58:49.870 E/australianrates( 5149): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-16 23:01:46.392 E/australianrates( 8751): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-16 23:02:59.873 E/australianrates( 9833): Not starting debugger since process cannot load the jdwp agent.
12-16 23:03:00.752 E/unknown:StateWrapperImpl( 9833): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-16 23:03:34.890 E/australianrates(10381): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-16 23:06:29.953 E/australianrates(12948): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-16 23:07:22.802 E/australianrates(13658): Not starting debugger since process cannot load the jdwp agent.
```
