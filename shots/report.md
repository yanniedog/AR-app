# App explorer: 1.0.401 (457)

Runner payload check: manifest HTTP 200, 3751 bytes, latest published run date 2026-11-29

Mode script | 45 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 16553 |  | 41/53 | 300 | 417 | 1 errors; start 2548ms |
| 2 | browse-open | 148 |  | 2/2 | 32 | 573 | boot js-start 77012, layout-mounted 77391, cache-read 77552, hydrated 77851, splash-hide 77851, manifest 79206, resolved 79677, core-fetched 81890, core-saved 82395, pricing-wait-suitability 82582, search-index-idle 82583, details-start 83057, details-fetched 87119, rows-prepared 89206, detail-filters-idle 89206, leading-requested 89206, last-pricing 89206, suitability-built 89481, post-refresh-wait 89627, leading-scoped 90684, leading-page 90684, pricing-ready 101731, last-rows 101731, rates-ready 102237, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 278, pricing-scope-ms 12264, filter-runs 2, filter-rows 37735, filter-yields 15, filter-ms 291, sort-runs 1, sort-rows 2150, sort-yields 2, sort-ms 81 |
| 3 | browse | 0 |  |  |  | 478 |  |
| 4 | watchlist-open | 70 |  | 3/4 | 40 | 620 |  |
| 5 | watchlist | 1 |  |  |  | 502 |  |
| 6 | market-open | 62 |  | 20/23 | 77 | 513 |  |
| 7 | market | 1 |  |  |  | 506 |  |
| 8 | tools-open | 44 |  | 16/21 | 101 | 521 |  |
| 9 | tools | 1 |  |  |  | 517 |  |
| 10 | trends-open | 33 |  | 27/43 | 89 | 537 |  |
| 11 | trends | 1 |  |  |  | 534 |  |
| 12 | search-open | 38 |  | 42/58 | 150 | 580 |  |
| 13 | search | 1 |  |  |  | 577 |  |
| 14 | bank-rates-open | 33 |  | 25/32 | 81 | 584 |  |
| 15 | bank-rates | 1 |  |  |  | 578 |  |
| 16 | compare-open | 40 |  | 11/14 | 150 | 586 |  |
| 17 | compare | 1 |  |  |  | 585 |  |
| 18 | calculator-open | 36 |  | 11/20 | 150 | 595 |  |
| 19 | calculator | 1 |  |  |  | 591 |  |
| 20 | projections-open | 34 |  | 26/39 | 85 | 598 |  |
| 21 | projections | 1 |  |  |  | 603 |  |
| 22 | research-open | 4637 |  | 20/28 | 85 | 616 |  |
| 23 | research | 1 |  |  |  | 615 |  |
| 24 | rba-open | 2591 |  | 11/22 | 93 | 642 |  |
| 25 | rba | 1 |  |  |  | 629 |  |
| 26 | rba-scrolled-open | 37 |  | 2/4 | 17 | 632 |  |
| 27 | rba-scrolled | 2298 |  | 47/72 | 73 | 631 |  |
| 28 | rba-response-open | 37 |  | 24/35 | 73 | 644 |  |
| 29 | rba-response | 1 |  |  |  | 640 |  |
| 30 | settings-open | 37 |  | 16/25 | 65 | 650 |  |
| 31 | settings | 3029 |  | 65/84 | 81 | 647 |  |
| 32 | debug-log-open | 39 |  | 11/21 | 89 | 654 |  |
| 33 | debug-log-tap-1 | 29 |  | 2/2 | 65 | 653 |  |
| 34 | debug-log-tap-2 | 26 |  | 26/46 | 73 | 659 |  |
| 35 | debug-log | 0 |  |  |  | 658 |  |
| 36 | profile-open | 35 |  | 17/23 | 97 | 664 |  |
| 37 | profile | 1 |  |  |  | 663 |  |
| 38 | product-history-open | 3382 |  | 30/41 | 81 | 724 |  |
| 39 | product-history-scroll | 744 |  | 33/48 | 89 | 704 |  |
| 40 | product-history | 0 |  | 2/2 | 23 | 702 |  |
| 41 | bank-history-open | 9798 |  | 44/53 | 77 | 744 |  |
| 42 | bank-history | 0 |  |  |  | 723 |  |
| 43 | mortgage-history-open | 33 |  | 27/37 | 81 | 748 |  |
| 44 | mortgage-history-scroll | 748 |  | 32/50 | 97 | 781 |  |
| 45 | mortgage-history | 1 |  |  |  | 750 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
11-28 17:13:12.957 E/australianrates( 4846): Not starting debugger since process cannot load the jdwp agent.
```
