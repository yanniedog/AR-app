# App explorer: 1.0.488 (544)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 24.5 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 31007 |  | 65/89 | 200 | 487 | 5 errors; start 3736ms |
| 2 | browse-open | 2868 |  | 4/4 | 36 | 569 | boot js-start 73621, layout-mounted 74327, cache-read 74580, hydrated 74910, splash-hide 74910, manifest 76017, resolved 76751, core-fetched 79745, core-saved 80108, pricing-wait-suitability 80595, search-index-idle 80595, details-start 81220, details-fetched 90441, rows-prepared 94507, detail-filters-idle 94507, leading-requested 94507, last-pricing 94507, suitability-built 94616, post-refresh-wait 94857, leading-scoped 96256, leading-page 96256, refresh-done 120392, pricing-ready 122630, last-rows 122630, rates-ready 124200, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 352, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 25861, filter-runs 2, filter-rows 37686, filter-yields 16, filter-ms 368, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 94 |
| 3 | browse | 34 |  |  |  | 610 |  |
| 4 | watchlist-seed-open | 2665 |  | 2/2 | 32 | 468 |  |
| 5 | watchlist-seed-1 | 83 |  |  |  | 549 |  |
| 6 | watchlist-seed-2 | 89 |  |  |  | 547 |  |
| 7 | watchlist-open | 51 |  | 5/6 | 32 | 571 |  |
| 8 | watchlist-tap-1 | 15 |  |  |  | 553 | not found: {"label":"Compare"} |
| 9 | watchlist | 21 |  |  |  | 554 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 66 |  | 19/27 | 150 | 597 |  |
| 11 | research-policy-path-tap-1 | 2336 |  | 32/44 | 81 | 607 |  |
| 12 | research-policy-path-tap-2 | 4513 |  | 1/1 | 16 | 608 |  |
| 13 | research-policy-path | 15 |  |  |  | 597 |  |
| 14 | product-disclosures-open | 57 |  | 23/32 | 77 | 663 |  |
| 15 | product-disclosures-tap-1 | 2295 |  | 97/156 | 85 | 657 |  |
| 16 | product-disclosures-tap-2 | 38 |  | 1/2 | 32 | 649 |  |
| 17 | product-disclosures-tap-3 | 16 |  | 138/272 | 65 | 693 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 16 |  |  |  | 645 |  |
| 19 | trends-open | 64 |  | 33/44 | 93 | 662 |  |
| 20 | trends | 15 |  |  |  | 653 |  |
| 21 | search-open | 72 |  | 38/58 | 93 | 667 |  |
| 22 | search | 16 |  |  |  | 651 |  |
| 23 | bank-rates-open | 48 |  | 20/30 | 93 | 677 |  |
| 24 | bank-rates | 16 |  |  |  | 662 |  |
| 25 | compare-open | 54 |  | 15/17 | 109 | 684 |  |
| 26 | compare | 15 |  |  |  | 664 |  |
| 27 | audit-stall-timeout-open | 49 |  | 13/25 | 73 | 706 |  |
| 28 | audit-stall-timeout-tap-1 | 40 |  | 15/29 | 57 | 676 |  |
| 29 | audit-stall-timeout-tap-2 | 37 |  | 19/26 | 93 | 682 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 683 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 67 |  | 28/37 | 97 | 710 |  |
| 32 | projections | 15 |  |  |  | 691 |  |
| 33 | product-facts-open | 6687 |  | 32/41 | 65 | 760 |  |
| 34 | product-facts-tap-1 | 15 |  | 198/344 | 81 | 746 | not found: {"label":"Product facts"} |
| 35 | product-facts | 780 |  | 21/31 | 69 | 740 |  |
| 36 | rba-open | 61 |  | 15/26 | 61 | 763 |  |
| 37 | rba | 15 |  |  |  | 756 |  |
| 38 | rba-scrolled-open | 43 |  | 2/5 | 18 | 766 |  |
| 39 | rba-scrolled | 2177 |  | 44/73 | 73 | 761 |  |
| 40 | rba-response-open | 42 |  | 24/35 | 65 | 781 |  |
| 41 | rba-response | 16 |  |  |  | 770 |  |
| 42 | settings-open | 47 |  | 24/45 | 77 | 741 |  |
| 43 | settings | 3015 |  | 56/89 | 77 | 737 |  |
| 44 | debug-log-open | 3307 |  | 13/25 | 69 | 745 |  |
| 45 | debug-log-tap-1 | 41 |  | 17/29 | 53 | 744 |  |
| 46 | debug-log-tap-2 | 48 |  | 16/24 | 73 | 750 |  |
| 47 | debug-log | 15 |  |  |  | 747 |  |
| 48 | profile-open | 50 |  | 18/26 | 77 | 752 |  |
| 49 | profile-tap-id | 37 |  | 14/15 | 450 | 754 |  |
| 50 | profile | 15 |  |  |  | 753 |  |
| 51 | product-history-open | 49 |  | 37/46 | 97 | 779 |  |
| 52 | product-history | 14 |  | 3/3 | 32 | 772 |  |
| 53 | bank-history-open | 76 |  | 24/36 | 81 | 806 |  |
| 54 | bank-history | 14 |  | 8/10 | 32 | 793 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 3715 |  | 32/46 | 69 | 832 |  |
| 56 | mortgage-history-scroll | 759 |  | 32/56 | 81 | 849 |  |
| 57 | mortgage-history | 14 |  | 8/11 | 61 | 825 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 10:23:12.572 E/australianrates( 4632): Not starting debugger since process cannot load the jdwp agent.
12-05 10:23:37.046 E/unknown:SurfaceMountingManager( 4632): Stopping surface [1]
12-05 10:23:37.047 E/unknown:IntBufferBatchMountItem( 4632): Skipping batch of MountItems; was stopped [1].
12-05 10:23:37.108 E/unknown:IntBufferBatchMountItem( 4632): Skipping batch of MountItems; was stopped [1].
12-05 10:23:37.108 E/unknown:SurfaceMountingManager( 4632): Surface [1] was stopped on SurfaceMountingManager.
```
