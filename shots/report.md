# App explorer: 1.0.476 (532)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 22985 |  | 61/82 | 250 | 448 | 4 errors; start 3135ms |
| 2 | browse-open | 194 |  |  |  | 549 |  |
| 3 | browse | 45 |  | 1/2 | 28 | 590 | boot js-start 75717, layout-mounted 76328, cache-read 76485, hydrated 76808, splash-hide 76808, manifest 78567, resolved 79211, core-fetched 83167, core-saved 83755, pricing-wait-suitability 83956, search-index-idle 83956, details-start 84534, details-fetched 88474, rows-prepared 90616, detail-filters-idle 90616, leading-requested 90616, last-pricing 90616, suitability-built 90858, post-refresh-wait 90980, leading-scoped 91623, leading-page 91623, pricing-ready 116807, last-rows 116807, rates-ready 117338, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 321, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 25222, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 339, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 74 |
| 4 | watchlist-seed-open | 255 |  |  |  | 628 |  |
| 5 | watchlist-seed-1 | 121 |  | 1/1 | 32 | 539 |  |
| 6 | watchlist-seed-2 | 91 |  |  |  | 554 |  |
| 7 | watchlist-open | 76 |  | 13/21 | 65 | 561 |  |
| 8 | watchlist-tap-1 | 41 |  | 1/2 | 32 | 553 |  |
| 9 | watchlist | 17 |  |  |  | 550 |  |
| 10 | research-policy-path-open | 78 |  | 21/25 | 73 | 563 |  |
| 11 | research-policy-path-tap-1 | 50 |  | 22/35 | 77 | 600 |  |
| 12 | research-policy-path-tap-2 | 40 |  | 1/1 | 17 | 582 |  |
| 13 | research-policy-path | 17 |  |  |  | 580 |  |
| 14 | product-disclosures-open | 75 |  | 21/31 | 81 | 672 |  |
| 15 | product-disclosures-tap-1 | 49 |  | 105/150 | 85 | 651 |  |
| 16 | product-disclosures-tap-2 | 56 |  | 3/4 | 48 | 657 |  |
| 17 | product-disclosures-tap-3 | 40 |  | 22/38 | 81 | 675 |  |
| 18 | product-disclosures | 16 |  |  |  | 651 |  |
| 19 | trends-open | 54 |  |  |  | 656 |  |
| 20 | trends | 2268 |  | 20/36 | 81 | 657 |  |
| 21 | search-open | 44 |  | 41/58 | 97 | 691 |  |
| 22 | search | 17 |  |  |  | 651 |  |
| 23 | bank-rates-open | 45 |  | 22/31 | 81 | 665 |  |
| 24 | bank-rates | 16 |  |  |  | 657 |  |
| 25 | compare-open | 49 |  | 12/17 | 129 | 659 |  |
| 26 | compare | 16 |  |  |  | 657 |  |
| 27 | audit-stall-timeout-open | 52 |  | 15/26 | 65 | 689 |  |
| 28 | audit-stall-timeout-tap-1 | 41 |  | 2/2 | 16 | 681 |  |
| 29 | audit-stall-timeout-tap-2 | 39 |  | 19/27 | 73 | 671 |  |
| 30 | audit-stall-timeout | 18 |  |  |  | 670 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 13716 |  | 37/54 | 85 | 685 |  |
| 32 | projections | 16 |  |  |  | 681 |  |
| 33 | product-facts-open | 65 |  | 28/40 | 65 | 730 |  |
| 34 | product-facts-tap-1 | 15 |  | 209/344 | 77 | 727 | not found: {"label":"Product facts"} |
| 35 | product-facts | 707 |  | 18/30 | 61 | 717 |  |
| 36 | rba-open | 50 |  | 20/27 | 73 | 742 |  |
| 37 | rba | 16 |  |  |  | 730 |  |
| 38 | rba-scrolled-open | 51 |  | 4/5 | 34 | 734 |  |
| 39 | rba-scrolled | 2421 |  | 55/75 | 81 | 735 |  |
| 40 | rba-response-open | 52 |  | 23/36 | 57 | 745 |  |
| 41 | rba-response | 16 |  |  |  | 745 |  |
| 42 | settings-open | 56 |  | 27/44 | 61 | 790 |  |
| 43 | settings | 2947 |  | 59/92 | 69 | 758 |  |
| 44 | debug-log-open | 55 |  | 17/23 | 73 | 798 |  |
| 45 | debug-log-tap-1 | 43 |  | 16/26 | 65 | 768 |  |
| 46 | debug-log-tap-2 | 50 |  | 17/25 | 65 | 775 |  |
| 47 | debug-log | 16 |  |  |  | 775 |  |
| 48 | profile-open | 47 |  | 15/27 | 65 | 811 |  |
| 49 | profile-tap-id | 48 |  | 16/17 | 150 | 786 |  |
| 50 | profile | 16 |  |  |  | 786 |  |
| 51 | product-history-open | 48 |  | 37/45 | 85 | 858 |  |
| 52 | product-history | 17 |  | 5/6 | 32 | 828 |  |
| 53 | bank-history-open | 69 |  | 30/37 | 69 | 854 |  |
| 54 | bank-history | 15 |  | 6/7 | 48 | 821 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 49 |  | 35/44 | 73 | 854 |  |
| 56 | mortgage-history-scroll | 841 |  | 37/59 | 81 | 875 |  |
| 57 | mortgage-history | 15 |  | 8/10 | 34 | 847 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 00:01:25.950 E/australianrates( 4714): Not starting debugger since process cannot load the jdwp agent.
12-05 00:01:45.152 E/unknown:SurfaceMountingManager( 4714): Stopping surface [1]
12-05 00:01:45.164 E/unknown:SurfaceMountingManager( 4714): Surface [1] was stopped on SurfaceMountingManager.
12-05 00:01:45.194 E/unknown:IntBufferBatchMountItem( 4714): Skipping batch of MountItems; was stopped [1].
```
