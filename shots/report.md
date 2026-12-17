# App explorer: 1.0.563 (619)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17488 |  | 48/65 | 200 | 483 | 1 errors; start 2428ms |
| 2 | browse-open | 38 |  | 20/26 | 150 | 592 |  |
| 3 | browse | 30 |  |  |  | 480 |  |
| 4 | save-alert-open | 37 |  |  |  | 522 |  |
| 5 | save-alert-tap-contains | 73 |  | 13/15 | 85 | 609 |  |
| 6 | save-alert | 28 |  |  |  | 592 |  |
| 7 | save-alert-dismiss-alert | 37 |  | 1/1 | 150 | 600 |  |
| 8 | watchlist-seed-open | 4392 |  | 2/3 | 32 | 596 | boot js-start 62973, layout-mounted 63431, cache-read 63531, hydrated 63747, splash-hide 63747, manifest 65005, resolved 65065, core-fetched 68285, core-saved 68618, market-core 68704, details-start 68926, details-fetched 78013, suitability-built 80608, details-saved 80873, post-refresh-wait 85233, refresh-done 86632, rows-prepared 90078, search-index-idle 90078, detail-filters-idle 90078, leading-requested 90078, last-intent 90078, last-pricing 90621, leading-scoped 93558, leading-page 93558, pricing-ready 149832, last-rows 149832, rates-ready 150152, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4334, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 58551, filter-runs 2, filter-rows 37739, filter-yields 25, filter-ms 139, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 45 |
| 9 | watchlist-seed-2 | 46 |  | 0/1 | 11 | 612 |  |
| 10 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 602 |  |
| 11 | watchlist-open | 12 |  | 12/20 | 89 | 611 |  |
| 12 | watchlist-tap-1 | 2207 |  | 1/2 | 16 | 626 |  |
| 13 | watchlist | 14 |  |  |  | 613 |  |
| 14 | research-policy-path-open | 12 |  | 14/29 | 85 | 625 |  |
| 15 | research-policy-path-tap-1 | 2313 |  | 22/42 | 69 | 661 |  |
| 16 | research-policy-path-tap-2 | 32 |  | 1/1 | 16 | 635 |  |
| 17 | research-policy-path | 14 |  |  |  | 633 |  |
| 18 | product-disclosures-open | 5159 |  | 25/43 | 250 | 342 | 1 errors |
| 19 | product-disclosures | 1128 |  | 27/59 | 73 | 330 |  |
| 20 | published-savings-open | 14 |  | 13/25 | 150 | 430 |  |
| 21 | published-savings | 15 |  |  |  | 436 |  |
| 22 | published-td-open | 14 |  | 16/20 | 61 | 431 |  |
| 23 | published-td | 14 |  |  |  | 431 |  |
| 24 | filtered-lender-mortgages-open | 14 |  | 14/21 | 81 | 473 |  |
| 25 | filtered-lender-mortgages | 712 |  | 14/27 | 53 | 464 |  |
| 26 | projections-open | 7859 |  | 16/25 | 400 | 243 | 1 errors |
| 27 | projections-scroll | 728 |  | 15/24 | 81 | 190 |  |
| 28 | projections | 16 |  |  |  | 254 |  |
| 29 | product-facts-open | 7285 |  | 20/34 | 250 | 336 | 1 errors |
| 30 | product-facts | 1057 |  | 31/58 | 69 | 325 |  |
| 31 | rba-open | 13 |  | 13/20 | 81 | 400 |  |
| 32 | rba | 14 |  |  |  | 423 |  |
| 33 | market-open | 25 |  | 19/38 | 89 | 439 |  |
| 34 | market | 18 |  |  |  | 435 |  |
| 35 | rba-response-open | 17 |  | 16/31 | 93 | 443 |  |
| 36 | rba-response | 14 |  |  |  | 436 |  |
| 37 | bank-behaviour-open | 14 |  | 16/26 | 150 | 469 |  |
| 38 | bank-behaviour | 20 |  |  |  | 460 |  |
| 39 | settings-open | 15 |  | 14/27 | 65 | 475 |  |
| 40 | settings | 2971 |  | 55/97 | 65 | 470 |  |
| 41 | debug-log-open | 14 |  | 11/25 | 48 | 476 |  |
| 42 | debug-log-tap-1 | 40 |  | 13/32 | 46 | 475 |  |
| 43 | debug-log-tap-2 | 37 |  | 12/26 | 73 | 480 |  |
| 44 | debug-log | 14 |  |  |  | 479 |  |
| 45 | profile-open | 14 |  | 13/26 | 53 | 486 |  |
| 46 | profile-tap-id | 43 |  | 15/16 | 117 | 487 |  |
| 47 | profile-scroll | 2751 |  |  |  | 487 |  |
| 48 | profile | 14 |  |  |  | 487 |  |
| 49 | product-history-open | 7277 |  | 23/31 | 250 | 344 | 1 errors |
| 50 | product-history | 14 |  |  |  | 341 |  |
| 51 | bank-history-open | 2193 |  | 20/31 | 133 | 474 |  |
| 52 | bank-history | 15 |  |  |  | 508 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 8935 |  | 26/43 | 350 | 318 | 1 errors |
| 54 | mortgage-history-tap-1 | 36 |  | 233/417 | 65 | 535 |  |
| 55 | mortgage-history | 18 |  |  |  | 528 |  |

## Errors

### 1 cold start
```
12-17 04:51:54.743 E/australianrates( 4709): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 04:55:04.579 E/australianrates( 8794): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 04:56:23.525 E/australianrates( 9907): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 04:56:57.205 E/australianrates(10415): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 05:00:02.135 E/australianrates(13003): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 05:00:58.112 E/australianrates(13730): Not starting debugger since process cannot load the jdwp agent.
```
