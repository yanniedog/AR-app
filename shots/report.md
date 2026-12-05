# App explorer: 1.0.479 (535)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17488 |  | 41/49 | 350 | 410 | 1 errors; start 3552ms |
| 2 | browse-open | 5645 |  | 2/2 | 36 | 547 | boot js-start 93184, layout-mounted 93734, cache-read 93875, hydrated 94268, splash-hide 94268, manifest 94995, resolved 95953, core-fetched 99331, core-saved 99935, pricing-wait-suitability 100373, search-index-idle 100373, details-start 100906, details-fetched 105755, rows-prepared 107916, detail-filters-idle 107916, leading-requested 107916, last-pricing 107916, suitability-built 108034, post-refresh-wait 108189, leading-scoped 109113, leading-page 109113, pricing-ready 121993, last-rows 121993, rates-ready 122982, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 251, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13837, filter-runs 2, filter-rows 37686, filter-yields 13, filter-ms 731, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 115 |
| 3 | browse | 54 |  |  |  | 476 |  |
| 4 | watchlist-seed-open | 164 |  |  |  | 631 |  |
| 5 | watchlist-seed-1 | 148 |  |  |  | 540 |  |
| 6 | watchlist-seed-2 | 162 |  |  |  | 541 |  |
| 7 | watchlist-open | 122 |  | 3/4 | 65 | 533 |  |
| 8 | watchlist-tap-1 | 20 |  |  |  | 537 | not found: {"label":"Compare"} |
| 9 | watchlist | 20 |  |  |  | 539 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 71 |  | 17/25 | 97 | 559 |  |
| 11 | research-policy-path-tap-1 | 50 |  | 29/40 | 97 | 581 |  |
| 12 | research-policy-path-tap-2 | 59 |  | 1/1 | 32 | 578 |  |
| 13 | research-policy-path | 19 |  |  |  | 580 |  |
| 14 | product-disclosures-open | 76 |  | 24/28 | 125 | 658 |  |
| 15 | product-disclosures-tap-1 | 51 |  | 81/121 | 85 | 671 |  |
| 16 | product-disclosures-tap-2 | 55 |  |  |  | 651 |  |
| 17 | product-disclosures-tap-3 | 57 |  | 30/38 | 85 | 674 |  |
| 18 | product-disclosures | 22 |  |  |  | 649 |  |
| 19 | trends-open | 80 |  | 24/32 | 113 | 671 |  |
| 20 | trends | 21 |  |  |  | 657 |  |
| 21 | search-open | 64 |  | 36/52 | 117 | 690 |  |
| 22 | search | 20 |  |  |  | 663 |  |
| 23 | bank-rates-open | 61 |  | 20/28 | 85 | 678 |  |
| 24 | bank-rates | 20 |  |  |  | 669 |  |
| 25 | compare-open | 66 |  | 14/15 | 121 | 670 |  |
| 26 | compare | 21 |  |  |  | 669 |  |
| 27 | audit-stall-timeout-open | 64 |  | 18/24 | 81 | 673 |  |
| 28 | audit-stall-timeout-tap-1 | 53 |  | 2/2 | 17 | 672 |  |
| 29 | audit-stall-timeout-tap-2 | 58 |  | 20/26 | 101 | 677 |  |
| 30 | audit-stall-timeout | 21 |  |  |  | 677 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 68 |  | 22/36 | 89 | 681 |  |
| 32 | projections | 21 |  |  |  | 680 |  |
| 33 | product-facts-open | 58 |  | 29/37 | 85 | 713 |  |
| 34 | product-facts-tap-1 | 22 |  | 206/317 | 89 | 731 | not found: {"label":"Product facts"} |
| 35 | product-facts | 790 |  | 17/26 | 81 | 716 |  |
| 36 | rba-open | 82 |  | 17/25 | 101 | 744 |  |
| 37 | rba | 20 |  |  |  | 731 |  |
| 38 | rba-scrolled-open | 65 |  | 1/4 | 17 | 735 |  |
| 39 | rba-scrolled | 2345 |  | 51/70 | 85 | 734 |  |
| 40 | rba-response-open | 77 |  | 18/29 | 89 | 746 |  |
| 41 | rba-response | 21 |  |  |  | 742 |  |
| 42 | settings-open | 64 |  | 18/29 | 81 | 754 |  |
| 43 | settings | 3118 |  | 63/84 | 81 | 751 |  |
| 44 | debug-log-open | 62 |  | 21/25 | 69 | 756 |  |
| 45 | debug-log-tap-1 | 66 |  | 2/2 | 21 | 756 |  |
| 46 | debug-log-tap-2 | 55 |  | 31/52 | 65 | 761 |  |
| 47 | debug-log | 20 |  |  |  | 764 |  |
| 48 | profile-open | 68 |  | 18/24 | 73 | 769 |  |
| 49 | profile-tap-id | 55 |  | 15/17 | 200 | 771 |  |
| 50 | profile | 19 |  |  |  | 770 |  |
| 51 | product-history-open | 56 |  | 29/37 | 133 | 820 |  |
| 52 | product-history | 38 |  | 1/1 | 16 | 801 |  |
| 53 | bank-history-open | 56 |  | 23/31 | 150 | 855 |  |
| 54 | bank-history | 21 |  | 10/10 | 48 | 846 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 75 |  | 30/40 | 101 | 860 |  |
| 56 | mortgage-history-scroll | 782 |  | 39/55 | 97 | 865 |  |
| 57 | mortgage-history | 23 |  | 3/4 | 32 | 830 |  |

## Errors

### 1 cold start
```
12-05 01:55:19.526 E/australianrates( 4949): Not starting debugger since process cannot load the jdwp agent.
```
