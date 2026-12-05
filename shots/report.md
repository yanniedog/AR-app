# App explorer: 1.0.482 (538)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 15.1 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 21970 |  | 52/71 | 250 | 451 | 4 errors; start 2602ms |
| 2 | browse-open | 142 |  | 2/2 | 46 | 514 | boot js-start 84245, layout-mounted 84569, cache-read 84654, hydrated 84758, splash-hide 84837, manifest 85979, resolved 86477, core-fetched 88453, core-saved 88863, pricing-wait-suitability 89016, search-index-idle 89016, details-start 89456, details-fetched 96564, rows-prepared 101605, detail-filters-idle 101605, leading-requested 101605, last-pricing 101605, suitability-built 102414, post-refresh-wait 102713, leading-scoped 104063, leading-page 104063, pricing-ready 121639, last-rows 121639, rates-ready 122518, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 268, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19402, filter-runs 2, filter-rows 37686, filter-yields 20, filter-ms 411, sort-runs 1, sort-rows 2145, sort-yields 6, sort-ms 341 |
| 3 | browse | 82 |  |  |  | 567 |  |
| 4 | watchlist-seed-open | 90 |  |  |  | 728 |  |
| 5 | watchlist-seed-1 | 114 |  | 1/1 | 65 | 481 |  |
| 6 | watchlist-seed-2 | 178 |  |  |  | 525 |  |
| 7 | watchlist-open | 4918 |  | 16/21 | 65 | 532 |  |
| 8 | watchlist-tap-1 | 79 |  | 2/2 | 65 | 534 |  |
| 9 | watchlist | 15 |  |  |  | 531 |  |
| 10 | research-policy-path-open | 49 |  | 17/28 | 89 | 550 |  |
| 11 | research-policy-path-tap-1 | 2469 |  | 31/46 | 89 | 563 |  |
| 12 | research-policy-path-tap-2 | 39 |  | 1/1 | 17 | 568 |  |
| 13 | research-policy-path | 17 |  |  |  | 571 |  |
| 14 | product-disclosures-open | 57 |  | 18/30 | 81 | 662 |  |
| 15 | product-disclosures-tap-1 | 37 |  | 108/153 | 89 | 659 |  |
| 16 | product-disclosures-tap-2 | 41 |  | 2/2 | 32 | 655 |  |
| 17 | product-disclosures-tap-3 | 41 |  | 24/41 | 77 | 652 |  |
| 18 | product-disclosures | 19 |  |  |  | 661 |  |
| 19 | trends-open | 74 |  | 24/37 | 150 | 671 |  |
| 20 | trends | 18 |  |  |  | 660 |  |
| 21 | search-open | 56 |  | 36/51 | 109 | 689 |  |
| 22 | search | 17 |  |  |  | 654 |  |
| 23 | bank-rates-open | 49 |  | 20/30 | 73 | 668 |  |
| 24 | bank-rates | 16 |  |  |  | 660 |  |
| 25 | compare-open | 54 |  | 10/12 | 150 | 662 |  |
| 26 | compare | 17 |  |  |  | 660 |  |
| 27 | audit-stall-timeout-open | 53 |  | 17/27 | 69 | 690 |  |
| 28 | audit-stall-timeout-tap-1 | 45 |  | 2/2 | 16 | 689 |  |
| 29 | audit-stall-timeout-tap-2 | 41 |  | 18/26 | 113 | 674 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 673 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 49 |  | 23/36 | 101 | 678 |  |
| 32 | projections | 17 |  |  |  | 676 |  |
| 33 | product-facts-open | 50 |  | 30/43 | 65 | 698 |  |
| 34 | product-facts-tap-1 | 52 |  | 71/116 | 89 | 709 |  |
| 35 | product-facts | 793 |  | 35/56 | 85 | 737 |  |
| 36 | rba-open | 70 |  | 12/23 | 101 | 720 |  |
| 37 | rba | 18 |  |  |  | 708 |  |
| 38 | rba-scrolled-open | 46 |  | 2/4 | 18 | 710 |  |
| 39 | rba-scrolled | 2269 |  | 49/79 | 73 | 710 |  |
| 40 | rba-response-open | 45 |  | 23/34 | 69 | 720 |  |
| 41 | rba-response | 16 |  |  |  | 715 |  |
| 42 | settings-open | 52 |  | 15/26 | 73 | 724 |  |
| 43 | settings | 3027 |  | 56/87 | 81 | 722 |  |
| 44 | debug-log-open | 47 |  | 14/26 | 81 | 723 |  |
| 45 | debug-log-tap-1 | 43 |  | 1/2 | 16 | 722 |  |
| 46 | debug-log-tap-2 | 41 |  | 28/53 | 65 | 727 |  |
| 47 | debug-log | 16 |  |  |  | 726 |  |
| 48 | profile-open | 53 |  | 16/25 | 105 | 733 |  |
| 49 | profile-tap-id | 44 |  | 15/16 | 350 | 734 |  |
| 50 | profile | 20 |  |  |  | 734 |  |
| 51 | product-history-open | 54 |  | 22/35 | 85 | 779 |  |
| 52 | product-history | 19 |  | 2/3 | 16 | 763 |  |
| 53 | bank-history-open | 57 |  | 25/33 | 97 | 815 |  |
| 54 | bank-history | 16 |  | 5/6 | 32 | 804 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 45 |  | 27/45 | 81 | 839 |  |
| 56 | mortgage-history-scroll | 755 |  | 34/54 | 81 | 880 |  |
| 57 | mortgage-history | 17 |  | 4/5 | 20 | 848 |  |

## Errors

### 1 cold start
```
12-05 04:34:20.387 E/australianrates( 4986): Not starting debugger since process cannot load the jdwp agent.
12-05 04:34:29.905 E/unknown:SurfaceMountingManager( 4986): Stopping surface [1]
12-05 04:34:29.961 E/unknown:SurfaceMountingManager( 4986): Surface [1] was stopped on SurfaceMountingManager.
12-05 04:34:29.985 E/unknown:IntBufferBatchMountItem( 4986): Skipping batch of MountItems; was stopped [1].
```
