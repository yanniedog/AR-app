# App explorer: 1.0.557 (613)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 23.2 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 5

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 28804 |  | 63/90 | 300 | 475 | 4 errors; start 2840ms |
| 2 | browse-open | 37 |  | 16/22 | 150 | 538 |  |
| 3 | browse | 32 |  |  |  | 589 |  |
| 4 | save-alert-open | 35 |  |  |  | 497 |  |
| 5 | save-alert-tap-contains | 123 |  | 14/15 | 97 | 520 |  |
| 6 | save-alert | 35 |  |  |  | 573 |  |
| 7 | save-alert-dismiss-alert | 53 |  | 1/1 | 200 | 569 |  |
| 8 | watchlist-seed-open | 102 |  | 1/1 | 16 | 585 |  |
| 9 | watchlist-seed-2 | 41 |  | 1/1 | 16 | 604 |  |
| 10 | watchlist-seed-2-dismiss-alert | 17 |  | 2/2 | 32 | 594 | boot js-start 83254, layout-mounted 83678, cache-read 83835, hydrated 84032, splash-hide 84032, manifest 85678, resolved 85701, core-fetched 88779, core-saved 89210, market-core 89283, details-start 89373, details-fetched 105595, suitability-built 107968, details-saved 108458, post-refresh-wait 113977, refresh-done 115754, rows-prepared 120415, search-index-idle 120415, detail-filters-idle 120415, leading-requested 120415, last-intent 120415, last-pricing 122092, leading-scoped 125230, leading-page 125230, pricing-ready 205224, last-rows 205224, rates-ready 205707, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 5236, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 81926, filter-runs 2, filter-rows 37741, filter-yields 34, filter-ms 193, sort-runs 1, sort-rows 2167, sort-yields 8, sort-ms 111 |
| 11 | watchlist-open | 15 |  | 12/18 | 133 | 606 |  |
| 12 | watchlist-tap-1 | 4563 |  | 0/2 | 15 | 606 |  |
| 13 | watchlist | 16 |  |  |  | 600 |  |
| 14 | research-policy-path-open | 18 |  | 15/27 | 89 | 618 |  |
| 15 | research-policy-path-tap-1 | 2442 |  | 26/41 | 85 | 658 |  |
| 16 | research-policy-path-tap-2 | 42 |  | 1/1 | 16 | 629 |  |
| 17 | research-policy-path | 16 |  |  |  | 627 |  |
| 18 | product-disclosures-open | 8227 |  | 27/38 | 350 | 316 | 1 errors |
| 19 | product-disclosures | 1066 |  | 28/51 | 81 | 304 |  |
| 20 | published-savings-open | 17 |  | 13/21 | 250 | 458 |  |
| 21 | published-savings | 24 |  |  |  | 457 |  |
| 22 | published-td-open | 14 |  | 14/21 | 57 | 459 |  |
| 23 | published-td | 17 |  |  |  | 461 |  |
| 24 | filtered-lender-mortgages-open | 15 |  | 14/23 | 73 | 500 |  |
| 25 | filtered-lender-mortgages | 727 |  | 14/24 | 73 | 495 |  |
| 26 | projections-open | 7773 |  | 14/22 | 500 | 217 | 1 errors |
| 27 | projections-scroll | 734 |  | 28/47 | 89 | 189 |  |
| 28 | projections | 19 |  |  |  | 291 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7588 |  | 23/29 | 400 | 335 | 1 errors |
| 30 | product-facts | 1188 |  | 30/55 | 81 | 327 |  |
| 31 | rba-open | 29 |  | 14/19 | 150 | 418 |  |
| 32 | rba | 17 |  |  |  | 425 |  |
| 33 | market-open | 15 |  | 19/37 | 77 | 460 |  |
| 34 | market | 16 |  |  |  | 438 |  |
| 35 | rba-response-open | 16 |  | 14/27 | 133 | 452 |  |
| 36 | rba-response | 17 |  |  |  | 445 |  |
| 37 | bank-behaviour-open | 16 |  | 17/25 | 200 | 477 |  |
| 38 | bank-behaviour | 20 |  |  |  | 471 |  |
| 39 | settings-open | 15 |  | 16/24 | 69 | 479 |  |
| 40 | settings | 2856 |  | 49/76 | 73 | 482 |  |
| 41 | debug-log-open | 16 |  | 14/23 | 73 | 516 |  |
| 42 | debug-log-tap-1 | 38 |  | 14/29 | 69 | 508 |  |
| 43 | debug-log-tap-2 | 40 |  | 15/25 | 65 | 495 |  |
| 44 | debug-log | 16 |  |  |  | 494 |  |
| 45 | profile-open | 14 |  | 13/23 | 77 | 500 |  |
| 46 | profile-tap-id | 40 |  | 15/18 | 93 | 501 |  |
| 47 | profile-scroll | 2750 |  |  |  | 501 |  |
| 48 | profile | 15 |  |  |  | 501 |  |
| 49 | product-history-open | 7963 |  | 22/31 | 350 | 344 | 1 errors |
| 50 | product-history | 26 |  |  |  | 337 |  |
| 51 | bank-history-open | 2256 |  | 21/30 | 200 | 513 |  |
| 52 | bank-history | 15 |  | 2/2 | 27 | 538 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 16 |  | 4/8 | 85 | 547 |  |
| 54 | mortgage-history-tap-1 | 50 |  | 234/376 | 73 | 581 |  |
| 55 | mortgage-history | 15 |  |  |  | 565 |  |

## Errors

### 1 cold start
```
12-17 01:38:36.254 E/australianrates( 4954): Not starting debugger since process cannot load the jdwp agent.
12-17 01:38:50.652 E/unknown:SurfaceMountingManager( 4954): Stopping surface [1]
12-17 01:38:50.657 E/unknown:IntBufferBatchMountItem( 4954): Skipping batch of MountItems; was stopped [1].
12-17 01:38:50.658 E/unknown:SurfaceMountingManager( 4954): Surface [1] was stopped on SurfaceMountingManager.
```

### 18 product-disclosures-open
```
12-17 01:42:02.253 E/australianrates( 9043): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 01:43:26.859 E/australianrates(10158): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 01:44:11.324 E/australianrates(10742): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 01:47:21.049 E/australianrates(13292): Not starting debugger since process cannot load the jdwp agent.
```
