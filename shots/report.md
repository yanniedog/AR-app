# App explorer: 1.0.400 (456)

Runner payload check: manifest HTTP 200, 3751 bytes, latest published run date 2026-11-29

Mode script | 45 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 12872 |  | 50/71 | 200 | 414 | 4 errors; start 1754ms |
| 2 | browse-open | 2370 |  | 1/2 | 32 | 517 | boot js-start 59759, layout-mounted 60003, cache-read 60069, hydrated 60276, splash-hide 60276, manifest 61118, resolved 61667, core-fetched 62988, core-saved 63351, pricing-wait-suitability 63462, search-index-idle 63462, details-start 63762, details-fetched 69049, rows-prepared 71071, detail-filters-idle 71071, leading-requested 71071, last-pricing 71071, suitability-built 71272, post-refresh-wait 71361, leading-scoped 72426, leading-page 72426, pricing-ready 83347, last-rows 83347, rates-ready 83619, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 255, pricing-scope-ms 12108, filter-runs 2, filter-rows 37735, filter-yields 8, filter-ms 187, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 25 |
| 3 | browse | 0 |  |  |  | 668 |  |
| 4 | watchlist-open | 57 |  | 3/3 | 32 | 540 |  |
| 5 | watchlist | 0 |  |  |  | 608 |  |
| 6 | market-open | 29 |  | 11/20 | 61 | 609 |  |
| 7 | market | 0 |  |  |  | 596 |  |
| 8 | tools-open | 24 |  | 13/22 | 85 | 610 |  |
| 9 | tools | 0 |  |  |  | 606 |  |
| 10 | trends-open | 34 |  | 26/40 | 81 | 624 |  |
| 11 | trends | 0 |  |  |  | 621 |  |
| 12 | search-open | 32 |  | 32/39 | 101 | 698 |  |
| 13 | search | 0 |  |  |  | 640 |  |
| 14 | bank-rates-open | 30 |  | 14/26 | 73 | 629 |  |
| 15 | bank-rates | 0 |  |  |  | 621 |  |
| 16 | compare-open | 29 |  | 14/18 | 93 | 623 |  |
| 17 | compare | 0 |  |  |  | 622 |  |
| 18 | calculator-open | 31 |  | 16/27 | 69 | 627 |  |
| 19 | calculator | 0 |  |  |  | 626 |  |
| 20 | projections-open | 23 |  | 23/39 | 85 | 631 |  |
| 21 | projections | 0 |  |  |  | 628 |  |
| 22 | research-open | 26 |  | 18/31 | 65 | 644 |  |
| 23 | research | 0 |  |  |  | 637 |  |
| 24 | rba-open | 2446 |  | 14/24 | 65 | 656 |  |
| 25 | rba | 0 |  |  |  | 648 |  |
| 26 | rba-scrolled-open | 33 |  | 2/4 | 22 | 650 |  |
| 27 | rba-scrolled | 2185 |  | 43/83 | 65 | 648 |  |
| 28 | rba-response-open | 25 |  | 20/36 | 65 | 656 |  |
| 29 | rba-response | 0 |  |  |  | 652 |  |
| 30 | settings-open | 22 |  | 19/30 | 77 | 662 |  |
| 31 | settings | 2995 |  | 50/100 | 65 | 657 |  |
| 32 | debug-log-open | 21 |  | 13/25 | 65 | 661 |  |
| 33 | debug-log-tap-1 | 18 |  | 2/2 | 20 | 659 |  |
| 34 | debug-log-tap-2 | 18 |  | 26/54 | 65 | 664 |  |
| 35 | debug-log | 0 |  |  |  | 663 |  |
| 36 | profile-open | 28 |  | 13/28 | 61 | 669 |  |
| 37 | profile | 0 |  |  |  | 667 |  |
| 38 | product-history-open | 3143 |  | 20/32 | 53 | 754 |  |
| 39 | product-history-scroll | 676 |  | 28/55 | 73 | 750 |  |
| 40 | product-history | 0 |  |  |  | 744 |  |
| 41 | bank-history-open | 3414 |  | 22/33 | 101 | 792 |  |
| 42 | bank-history | 1 |  |  |  | 779 |  |
| 43 | mortgage-history-open | 24 |  | 23/40 | 61 | 804 |  |
| 44 | mortgage-history-scroll | 715 |  | 31/57 | 77 | 809 |  |
| 45 | mortgage-history | 0 |  |  |  | 771 |  |

## Errors

### 1 cold start
```
11-28 16:28:42.036 E/australianrates( 4809): Not starting debugger since process cannot load the jdwp agent.
11-28 16:28:47.500 E/unknown:SurfaceMountingManager( 4809): Stopping surface [1]
11-28 16:28:47.502 E/unknown:SurfaceMountingManager( 4809): Surface [1] was stopped on SurfaceMountingManager.
11-28 16:28:47.527 E/unknown:IntBufferBatchMountItem( 4809): Skipping batch of MountItems; was stopped [1].
```
