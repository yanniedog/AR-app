# App explorer: 1.0.561 (617)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 19.5 s loading capture window · loading samples at least 14.7 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 5

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 24132 |  | 65/94 | 200 | 522 | 4 errors; start 2732ms |
| 2 | browse-open | 14 |  | 3/4 | 150 | 569 |  |
| 3 | browse | 43 |  | 14/19 | 150 | 508 |  |
| 4 | save-alert-open | 29 |  |  |  | 543 |  |
| 5 | save-alert-tap-contains | 92 |  | 13/16 | 89 | 586 |  |
| 6 | save-alert | 14 |  |  |  | 590 |  |
| 7 | save-alert-dismiss-alert | 69 |  | 1/1 | 150 | 600 |  |
| 8 | watchlist-seed-open | 20 |  | 1/1 | 15 | 600 |  |
| 9 | watchlist-seed-2 | 2289 |  | 3/3 | 32 | 628 | boot js-start 64685, layout-mounted 65051, cache-read 65178, hydrated 65486, splash-hide 65486, manifest 66474, resolved 66632, core-fetched 69288, core-saved 69843, market-core 69900, details-start 70015, details-fetched 82574, suitability-built 84161, details-saved 84232, post-refresh-wait 89543, refresh-done 90618, rows-prepared 106043, search-index-idle 106043, detail-filters-idle 106043, leading-requested 106043, last-intent 106043, last-pricing 106448, leading-scoped 108612, leading-page 108612, pricing-ready 163824, last-rows 163824, rates-ready 164164, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4283, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 56793, filter-runs 2, filter-rows 37741, filter-yields 25, filter-ms 144, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 43 |
| 10 | watchlist-seed-2-dismiss-alert | 18 |  |  |  | 617 |  |
| 11 | watchlist-open | 15 |  | 11/21 | 69 | 619 |  |
| 12 | watchlist-tap-1 | 36 |  | 2/2 | 16 | 616 |  |
| 13 | watchlist | 14 |  |  |  | 615 |  |
| 14 | research-policy-path-open | 13 |  | 13/27 | 81 | 631 |  |
| 15 | research-policy-path-tap-1 | 2304 |  | 23/46 | 65 | 671 |  |
| 16 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 642 |  |
| 17 | research-policy-path | 15 |  |  |  | 640 |  |
| 18 | product-disclosures-open | 7503 |  | 28/42 | 200 | 312 | 1 errors |
| 19 | product-disclosures | 1172 |  | 32/59 | 65 | 303 |  |
| 20 | published-savings-open | 12 |  | 17/25 | 150 | 462 |  |
| 21 | published-savings | 20 |  |  |  | 460 |  |
| 22 | published-td-open | 13 |  | 11/22 | 61 | 462 |  |
| 23 | published-td | 13 |  |  |  | 460 |  |
| 24 | filtered-lender-mortgages-open | 14 |  | 12/23 | 61 | 491 |  |
| 25 | filtered-lender-mortgages | 747 |  | 15/27 | 69 | 496 |  |
| 26 | projections-open | 18 |  | 16/28 | 89 | 502 |  |
| 27 | projections-scroll | 708 |  | 27/49 | 73 | 495 |  |
| 28 | projections | 13 |  |  |  | 493 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 3704 |  | 20/31 | 300 | 336 | 1 errors |
| 30 | product-facts | 1056 |  | 30/57 | 81 | 328 |  |
| 31 | rba-open | 13 |  | 11/18 | 117 | 421 |  |
| 32 | rba | 16 |  |  |  | 422 |  |
| 33 | market-open | 14 |  | 17/39 | 61 | 449 |  |
| 34 | market | 18 |  |  |  | 441 |  |
| 35 | rba-response-open | 13 |  | 18/30 | 125 | 451 |  |
| 36 | rba-response | 14 |  |  |  | 449 |  |
| 37 | bank-behaviour-open | 13 |  | 18/29 | 150 | 464 |  |
| 38 | bank-behaviour | 15 |  |  |  | 457 |  |
| 39 | settings-open | 14 |  | 14/25 | 61 | 469 |  |
| 40 | settings | 2906 |  | 52/94 | 73 | 466 |  |
| 41 | debug-log-open | 13 |  | 12/26 | 65 | 473 |  |
| 42 | debug-log-tap-1 | 45 |  | 14/32 | 48 | 473 |  |
| 43 | debug-log-tap-2 | 39 |  | 16/26 | 69 | 478 |  |
| 44 | debug-log | 14 |  |  |  | 477 |  |
| 45 | profile-open | 14 |  | 14/25 | 57 | 482 |  |
| 46 | profile-tap-id | 38 |  | 17/18 | 117 | 483 |  |
| 47 | profile-scroll | 2734 |  |  |  | 484 |  |
| 48 | profile | 15 |  |  |  | 483 |  |
| 49 | product-history-open | 6610 |  | 20/31 | 250 | 324 | 1 errors |
| 50 | product-history | 14 |  |  |  | 311 |  |
| 51 | bank-history-open | 2210 |  | 20/32 | 93 | 478 |  |
| 52 | bank-history | 15 |  | 3/4 | 32 | 532 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7557 |  | 29/44 | 250 | 335 | 1 errors |
| 54 | mortgage-history-tap-1 | 35 |  | 218/402 | 65 | 534 |  |
| 55 | mortgage-history | 15 |  |  |  | 530 |  |

## Errors

### 1 cold start
```
12-17 03:47:57.612 E/australianrates( 4654): Not starting debugger since process cannot load the jdwp agent.
12-17 03:48:08.994 E/unknown:SurfaceMountingManager( 4654): Stopping surface [1]
12-17 03:48:09.000 E/unknown:IntBufferBatchMountItem( 4654): Skipping batch of MountItems; was stopped [1].
12-17 03:48:09.002 E/unknown:SurfaceMountingManager( 4654): Surface [1] was stopped on SurfaceMountingManager.
```

### 18 product-disclosures-open
```
12-17 03:51:09.084 E/australianrates( 9079): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 03:53:02.585 E/australianrates(10641): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 03:56:07.972 E/australianrates(13223): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 03:57:04.300 E/australianrates(13928): Not starting debugger since process cannot load the jdwp agent.
```
