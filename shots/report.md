# App explorer: 1.0.555 (611)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 23.0 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 4

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 28122 |  | 69/90 | 200 | 501 | 4 errors; start 2612ms |
| 2 | browse-open | 51 |  |  |  | 562 |  |
| 3 | browse | 6370 |  | 13/20 | 150 | 506 |  |
| 4 | save-alert-open | 39 |  |  |  | 544 |  |
| 5 | save-alert-tap-contains | 120 |  | 13/15 | 129 | 570 |  |
| 6 | save-alert | 38 |  |  |  | 579 |  |
| 7 | save-alert-dismiss-alert | 68 |  | 1/1 | 150 | 585 |  |
| 8 | watchlist-seed-open | 21 |  | 1/1 | 16 | 608 |  |
| 9 | watchlist-seed-2 | 58 |  | 2/2 | 48 | 590 |  |
| 10 | watchlist-seed-2-dismiss-alert | 25 |  | 1/1 | 36 | 625 | boot js-start 86010, layout-mounted 86480, cache-read 86639, hydrated 86835, splash-hide 86835, manifest 88322, resolved 88374, core-fetched 91352, core-saved 91711, market-core 91794, details-start 92147, details-fetched 108289, suitability-built 110385, details-saved 110596, post-refresh-wait 115856, refresh-done 117135, rows-prepared 139495, search-index-idle 139495, detail-filters-idle 139495, leading-requested 139495, last-intent 139495, last-pricing 139976, leading-scoped 141366, leading-page 141366, pricing-ready 207140, last-rows 207140, rates-ready 208381, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4463, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 66698, filter-runs 2, filter-rows 37741, filter-yields 68, filter-ms 576, sort-runs 1, sort-rows 2167, sort-yields 13, sort-ms 265 |
| 11 | watchlist-open | 18 |  | 14/18 | 97 | 640 |  |
| 12 | watchlist-tap-1 | 49 |  | 2/2 | 44 | 635 |  |
| 13 | watchlist | 21 |  |  |  | 630 |  |
| 14 | research-policy-path-open | 20 |  | 19/27 | 101 | 655 |  |
| 15 | research-policy-path-tap-1 | 51 |  | 25/35 | 65 | 643 |  |
| 16 | research-policy-path-tap-2 | 56 |  | 1/1 | 18 | 621 |  |
| 17 | research-policy-path | 21 |  |  |  | 621 |  |
| 18 | product-disclosures-open | 10358 |  | 31/45 | 150 | 345 | 1 errors |
| 19 | product-disclosures | 738 |  | 27/40 | 97 | 327 |  |
| 20 | published-savings-open | 21 |  | 14/21 | 200 | 441 |  |
| 21 | published-savings | 26 |  |  |  | 436 |  |
| 22 | published-td-open | 18 |  | 16/20 | 81 | 438 |  |
| 23 | published-td | 20 |  |  |  | 434 |  |
| 24 | filtered-lender-mortgages-open | 19 |  | 15/22 | 77 | 453 |  |
| 25 | filtered-lender-mortgages | 765 |  | 16/25 | 77 | 451 |  |
| 26 | projections-open | 2317 |  | 20/29 | 97 | 461 |  |
| 27 | projections-scroll | 824 |  | 28/45 | 89 | 461 |  |
| 28 | projections | 20 |  |  |  | 457 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 9811 |  | 21/30 | 250 | 308 | 1 errors |
| 30 | product-facts | 1087 |  | 34/50 | 85 | 315 |  |
| 31 | rba-open | 25 |  | 14/18 | 97 | 465 |  |
| 32 | rba | 22 |  |  |  | 456 |  |
| 33 | market-open | 19 |  | 21/33 | 81 | 480 |  |
| 34 | market | 21 |  |  |  | 482 |  |
| 35 | rba-response-open | 20 |  | 19/28 | 117 | 491 |  |
| 36 | rba-response | 19 |  |  |  | 488 |  |
| 37 | bank-behaviour-open | 19 |  | 19/24 | 200 | 507 |  |
| 38 | bank-behaviour | 21 |  |  |  | 500 |  |
| 39 | settings-open | 22 |  | 18/24 | 73 | 511 |  |
| 40 | settings | 3030 |  | 55/81 | 89 | 508 |  |
| 41 | debug-log-open | 22 |  | 14/22 | 97 | 527 |  |
| 42 | debug-log-tap-1 | 49 |  | 18/26 | 73 | 514 |  |
| 43 | debug-log-tap-2 | 51 |  | 19/26 | 69 | 511 |  |
| 44 | debug-log | 19 |  |  |  | 510 |  |
| 45 | profile-open | 20 |  | 13/25 | 65 | 513 |  |
| 46 | profile-tap-id | 59 |  | 15/16 | 150 | 513 |  |
| 47 | profile-scroll | 2761 |  |  |  | 513 |  |
| 48 | profile | 19 |  |  |  | 513 |  |
| 49 | product-history-open | 9853 |  | 20/28 | 350 | 347 | 1 errors |
| 50 | product-history | 18 |  |  |  | 345 |  |
| 51 | bank-history-open | 19 |  | 22/30 | 200 | 524 |  |
| 52 | bank-history | 18 |  | 1/1 | 18 | 535 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 4663 |  | 17/25 | 89 | 573 |  |
| 54 | mortgage-history-tap-1 | 68 |  | 225/322 | 85 | 604 |  |
| 55 | mortgage-history | 18 |  |  |  | 604 |  |

## Errors

### 1 cold start
```
12-17 00:31:47.479 E/australianrates( 4999): Not starting debugger since process cannot load the jdwp agent.
12-17 00:32:02.219 E/unknown:SurfaceMountingManager( 4999): Stopping surface [1]
12-17 00:32:02.231 E/unknown:SurfaceMountingManager( 4999): Surface [1] was stopped on SurfaceMountingManager.
12-17 00:32:02.275 E/unknown:IntBufferBatchMountItem( 4999): Skipping batch of MountItems; was stopped [1].
```

### 18 product-disclosures-open
```
12-17 00:35:16.748 E/australianrates( 9124): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 00:37:24.682 E/australianrates(10727): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 00:40:46.051 E/australianrates(13313): Not starting debugger since process cannot load the jdwp agent.
```
