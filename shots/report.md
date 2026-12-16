# App explorer: 1.0.549 (605)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 19.0 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 20457 |  | 74/97 | 117 | 506 | 5 errors; start 1912ms |
| 2 | browse-open | 2412 |  | 14/22 | 125 | 548 |  |
| 3 | browse | 38 |  |  |  | 550 |  |
| 4 | save-alert-open | 12 |  |  |  | 598 |  |
| 5 | save-alert-tap-contains | 37 |  | 13/17 | 97 | 617 |  |
| 6 | save-alert | 14 |  |  |  | 603 |  |
| 7 | save-alert-dismiss-alert | 67 |  | 3/3 | 117 | 626 | boot js-start 63174, layout-mounted 63447, cache-read 63528, hydrated 63662, splash-hide 63662, manifest 64815, resolved 64889, core-fetched 67176, core-saved 67499, market-core 67563, details-start 67818, details-fetched 81068, suitability-built 83446, details-saved 83676, post-refresh-wait 87335, refresh-done 88078, rows-prepared 98144, search-index-idle 98144, detail-filters-idle 98144, leading-requested 98144, last-intent 98144, last-pricing 98497, leading-scoped 99337, leading-page 99337, pricing-ready 141631, last-rows 141631, rates-ready 141924, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4212, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 42832, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 110, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 8 | watchlist-seed-open | 17 |  | 1/1 | 15 | 656 |  |
| 9 | watchlist-seed-2 | 44 |  | 1/1 | 16 | 624 |  |
| 10 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 628 |  |
| 11 | watchlist-open | 13 |  | 10/19 | 61 | 632 |  |
| 12 | watchlist-tap-1 | 35 |  | 2/2 | 34 | 631 |  |
| 13 | watchlist | 13 |  |  |  | 630 |  |
| 14 | research-policy-path-open | 13 |  | 15/27 | 65 | 646 |  |
| 15 | research-policy-path-tap-1 | 2328 |  | 26/45 | 65 | 685 |  |
| 16 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 657 |  |
| 17 | research-policy-path | 14 |  |  |  | 656 |  |
| 18 | product-disclosures-open | 5720 |  | 29/46 | 101 | 347 | 1 errors |
| 19 | product-disclosures | 1005 |  | 23/62 | 57 | 340 |  |
| 20 | published-savings-open | 13 |  | 14/26 | 150 | 440 |  |
| 21 | published-savings | 15 |  |  |  | 437 |  |
| 22 | published-td-open | 13 |  | 13/24 | 46 | 442 |  |
| 23 | published-td | 15 |  |  |  | 452 |  |
| 24 | filtered-lender-mortgages-open | 2224 |  | 9/25 | 53 | 485 |  |
| 25 | filtered-lender-mortgages | 769 |  | 12/29 | 46 | 482 |  |
| 26 | projections-open | 119 |  | 14/23 | 250 | 269 | 1 errors |
| 27 | projections-scroll | 749 |  | 26/51 | 69 | 242 |  |
| 28 | projections | 13 |  |  |  | 246 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7420 |  | 19/31 | 200 | 326 | 1 errors |
| 30 | product-facts | 1021 |  | 28/61 | 65 | 321 |  |
| 31 | rba-open | 22 |  | 12/24 | 93 | 451 |  |
| 32 | rba | 19 |  |  |  | 437 |  |
| 33 | market-open | 14 |  | 19/38 | 61 | 456 |  |
| 34 | market | 14 |  |  |  | 440 |  |
| 35 | rba-response-open | 14 |  | 15/27 | 113 | 450 |  |
| 36 | rba-response | 15 |  |  |  | 447 |  |
| 37 | bank-behaviour-open | 13 |  | 17/29 | 150 | 463 |  |
| 38 | bank-behaviour | 19 |  |  |  | 457 |  |
| 39 | settings-open | 13 |  | 10/25 | 57 | 465 |  |
| 40 | settings | 2900 |  | 46/96 | 61 | 462 |  |
| 41 | debug-log-open | 14 |  | 11/25 | 53 | 466 |  |
| 42 | debug-log-tap-1 | 39 |  | 12/33 | 46 | 464 |  |
| 43 | debug-log-tap-2 | 42 |  | 11/26 | 53 | 469 |  |
| 44 | debug-log | 14 |  |  |  | 468 |  |
| 45 | profile-open | 14 |  | 12/25 | 57 | 472 |  |
| 46 | profile-tap-id | 35 |  | 16/21 | 97 | 473 |  |
| 47 | profile-scroll | 2741 |  |  |  | 473 |  |
| 48 | profile | 15 |  |  |  | 473 |  |
| 49 | product-history-open | 7231 |  | 20/31 | 150 | 296 | 1 errors |
| 50 | product-history | 15 |  |  |  | 296 |  |
| 51 | bank-history-open | 2290 |  | 21/36 | 109 | 523 |  |
| 52 | bank-history | 14 |  | 1/1 | 16 | 561 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7450 |  | 24/46 | 150 | 365 | 1 errors |
| 54 | mortgage-history-tap-1 | 4500 |  | 169/379 | 65 | 531 |  |
| 55 | mortgage-history | 13 |  |  |  | 520 |  |

## Errors

### 1 cold start
```
12-16 18:57:25.941 E/australianrates( 4729): Not starting debugger since process cannot load the jdwp agent.
12-16 18:57:35.403 E/unknown:IntBufferBatchMountItem( 4729): Skipping batch of MountItems; was stopped [1].
12-16 18:57:35.403 E/unknown:SurfaceMountingManager( 4729): Stopping surface [1]
12-16 18:57:35.438 E/unknown:IntBufferBatchMountItem( 4729): Skipping batch of MountItems; was stopped [1].
12-16 18:57:35.438 E/unknown:SurfaceMountingManager( 4729): Surface [1] was stopped on SurfaceMountingManager.
```

### 18 product-disclosures-open
```
12-16 19:00:32.218 E/australianrates( 8689): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-16 19:01:53.562 E/australianrates( 9799): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-16 19:02:29.993 E/australianrates(10349): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-16 19:05:37.441 E/australianrates(13075): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-16 19:06:32.812 E/australianrates(13783): Not starting debugger since process cannot load the jdwp agent.
```
