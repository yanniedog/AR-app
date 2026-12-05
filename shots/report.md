# App explorer: 1.0.481 (537)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 13296 |  | 33/50 | 250 | 419 | 1 errors; start 2650ms |
| 2 | browse-open | 117 |  | 2/2 | 32 | 566 | boot js-start 79648, layout-mounted 80237, cache-read 80414, hydrated 80615, splash-hide 80615, manifest 83343, resolved 83687, core-fetched 85325, core-saved 85681, pricing-wait-suitability 85797, search-index-idle 85797, details-start 85921, details-fetched 88976, rows-prepared 90344, detail-filters-idle 90344, leading-requested 90344, last-pricing 90344, suitability-built 90448, post-refresh-wait 90645, leading-scoped 91158, leading-page 91158, pricing-ready 99147, last-rows 99147, rates-ready 99701, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 198, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8522, filter-runs 2, filter-rows 37686, filter-yields 18, filter-ms 384, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 40 |
| 3 | browse | 36 |  |  |  | 633 |  |
| 4 | watchlist-seed-open | 87 |  |  |  | 529 |  |
| 5 | watchlist-seed-1 | 49 |  | 0/1 | 15 | 532 |  |
| 6 | watchlist-seed-2 | 43 |  | 1/1 | 17 | 521 |  |
| 7 | watchlist-open | 67 |  | 11/18 | 93 | 534 |  |
| 8 | watchlist-tap-1 | 45 |  | 2/2 | 65 | 533 |  |
| 9 | watchlist | 15 |  |  |  | 531 |  |
| 10 | research-policy-path-open | 50 |  | 18/29 | 77 | 553 |  |
| 11 | research-policy-path-tap-1 | 2341 |  | 27/44 | 73 | 597 |  |
| 12 | research-policy-path-tap-2 | 38 |  | 1/1 | 16 | 571 |  |
| 13 | research-policy-path | 17 |  |  |  | 571 |  |
| 14 | product-disclosures-open | 50 |  | 21/32 | 81 | 655 |  |
| 15 | product-disclosures-tap-1 | 76 |  | 91/167 | 73 | 676 |  |
| 16 | product-disclosures-tap-2 | 43 |  | 2/4 | 29 | 648 |  |
| 17 | product-disclosures-tap-3 | 53 |  | 22/41 | 77 | 678 |  |
| 18 | product-disclosures | 15 |  |  |  | 646 |  |
| 19 | trends-open | 49 |  | 25/40 | 89 | 670 |  |
| 20 | trends | 15 |  |  |  | 651 |  |
| 21 | search-open | 56 |  | 36/58 | 89 | 691 |  |
| 22 | search | 17 |  |  |  | 658 |  |
| 23 | bank-rates-open | 41 |  | 20/29 | 65 | 670 |  |
| 24 | bank-rates | 17 |  |  |  | 662 |  |
| 25 | compare-open | 43 |  | 9/16 | 85 | 664 |  |
| 26 | compare | 16 |  |  |  | 662 |  |
| 27 | audit-stall-timeout-open | 51 |  | 16/25 | 73 | 699 |  |
| 28 | audit-stall-timeout-tap-1 | 41 |  | 2/2 | 17 | 668 |  |
| 29 | audit-stall-timeout-tap-2 | 40 |  | 18/30 | 133 | 671 |  |
| 30 | audit-stall-timeout | 16 |  |  |  | 672 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 53 |  | 15/24 | 81 | 677 |  |
| 32 | projections | 16 |  |  |  | 674 |  |
| 33 | product-facts-open | 44 |  | 29/42 | 65 | 695 |  |
| 34 | product-facts-tap-1 | 49 |  | 66/123 | 77 | 728 |  |
| 35 | product-facts | 792 |  | 32/59 | 81 | 742 |  |
| 36 | rba-open | 2762 |  | 13/22 | 101 | 719 |  |
| 37 | rba | 16 |  |  |  | 707 |  |
| 38 | rba-scrolled-open | 50 |  | 3/4 | 27 | 709 |  |
| 39 | rba-scrolled | 2250 |  | 43/83 | 65 | 708 |  |
| 40 | rba-response-open | 54 |  | 19/29 | 81 | 717 |  |
| 41 | rba-response | 17 |  |  |  | 713 |  |
| 42 | settings-open | 48 |  | 16/32 | 53 | 722 |  |
| 43 | settings | 2973 |  | 50/99 | 65 | 719 |  |
| 44 | debug-log-open | 46 |  | 12/23 | 57 | 723 |  |
| 45 | debug-log-tap-1 | 44 |  | 2/2 | 16 | 723 |  |
| 46 | debug-log-tap-2 | 39 |  | 29/59 | 53 | 729 |  |
| 47 | debug-log | 15 |  |  |  | 728 |  |
| 48 | profile-open | 44 |  | 14/26 | 61 | 733 |  |
| 49 | profile-tap-id | 45 |  | 16/18 | 150 | 735 |  |
| 50 | profile | 14 |  |  |  | 735 |  |
| 51 | product-history-open | 46 |  | 24/39 | 97 | 779 |  |
| 52 | product-history | 20 |  | 3/3 | 32 | 767 |  |
| 53 | bank-history-open | 54 |  | 25/38 | 65 | 821 |  |
| 54 | bank-history | 15 |  | 8/9 | 32 | 810 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 41 |  | 31/41 | 73 | 874 |  |
| 56 | mortgage-history-scroll | 748 |  | 32/57 | 81 | 885 |  |
| 57 | mortgage-history | 16 |  | 2/3 | 18 | 846 |  |

## Errors

### 1 cold start
```
12-05 03:44:42.555 E/australianrates( 5171): Not starting debugger since process cannot load the jdwp agent.
```
