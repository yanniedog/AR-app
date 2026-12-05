# App explorer: 1.0.483 (539)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17427 |  | 44/56 | 300 | 514 | 1 errors; start 3129ms |
| 2 | browse-open | 5394 |  | 2/2 | 44 | 541 | boot js-start 72765, layout-mounted 73263, cache-read 73464, hydrated 73771, splash-hide 73771, manifest 75202, resolved 75711, core-fetched 78937, core-saved 79353, pricing-wait-suitability 79712, search-index-idle 79712, details-start 80744, details-fetched 85868, rows-prepared 87692, detail-filters-idle 87692, leading-requested 87692, last-pricing 87692, suitability-built 88040, post-refresh-wait 88140, leading-scoped 89052, leading-page 89052, pricing-ready 103463, last-rows 103463, rates-ready 104313, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 265, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15463, filter-runs 2, filter-rows 37686, filter-yields 17, filter-ms 459, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 124 |
| 3 | browse | 39 |  |  |  | 553 |  |
| 4 | watchlist-seed-open | 136 |  |  |  | 718 |  |
| 5 | watchlist-seed-1 | 122 |  | 1/1 | 18 | 471 |  |
| 6 | watchlist-seed-2 | 125 |  |  |  | 527 |  |
| 7 | watchlist-open | 2807 |  | 16/20 | 65 | 541 |  |
| 8 | watchlist-tap-1 | 68 |  | 2/2 | 32 | 525 |  |
| 9 | watchlist | 15 |  |  |  | 522 |  |
| 10 | research-policy-path-open | 57 |  | 20/25 | 101 | 541 |  |
| 11 | research-policy-path-tap-1 | 2445 |  | 27/38 | 101 | 580 |  |
| 12 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 559 |  |
| 13 | research-policy-path | 17 |  |  |  | 562 |  |
| 14 | product-disclosures-open | 49 |  | 24/33 | 85 | 655 |  |
| 15 | product-disclosures-tap-1 | 39 |  | 102/157 | 85 | 652 |  |
| 16 | product-disclosures-tap-2 | 48 |  | 2/2 | 32 | 650 |  |
| 17 | product-disclosures-tap-3 | 48 |  | 27/45 | 81 | 655 |  |
| 18 | product-disclosures | 19 |  |  |  | 658 |  |
| 19 | trends-open | 74 |  | 26/38 | 117 | 666 |  |
| 20 | trends | 16 |  |  |  | 655 |  |
| 21 | search-open | 55 |  | 33/57 | 85 | 689 |  |
| 22 | search | 16 |  |  |  | 657 |  |
| 23 | bank-rates-open | 64 |  | 15/22 | 93 | 672 |  |
| 24 | bank-rates | 16 |  |  |  | 662 |  |
| 25 | compare-open | 51 |  | 15/16 | 121 | 663 |  |
| 26 | compare | 17 |  |  |  | 662 |  |
| 27 | audit-stall-timeout-open | 48 |  | 17/28 | 69 | 666 |  |
| 28 | audit-stall-timeout-tap-1 | 41 |  | 1/2 | 16 | 665 |  |
| 29 | audit-stall-timeout-tap-2 | 49 |  | 19/25 | 101 | 669 |  |
| 30 | audit-stall-timeout | 19 |  |  |  | 669 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 11775 |  | 41/53 | 89 | 699 |  |
| 32 | projections | 15 |  |  |  | 680 |  |
| 33 | product-facts-open | 52 |  | 28/38 | 65 | 742 |  |
| 34 | product-facts-tap-1 | 40 |  | 95/139 | 89 | 733 |  |
| 35 | product-facts | 815 |  | 35/55 | 85 | 747 |  |
| 36 | rba-open | 60 |  | 14/19 | 105 | 729 |  |
| 37 | rba | 26 |  |  |  | 717 |  |
| 38 | rba-scrolled-open | 52 |  | 4/5 | 17 | 747 |  |
| 39 | rba-scrolled | 2233 |  | 41/69 | 73 | 720 |  |
| 40 | rba-response-open | 3100 |  | 17/29 | 89 | 741 |  |
| 41 | rba-response | 16 |  |  |  | 730 |  |
| 42 | settings-open | 47 |  | 26/46 | 57 | 745 |  |
| 43 | settings | 3013 |  | 54/93 | 73 | 744 |  |
| 44 | debug-log-open | 47 |  | 16/25 | 77 | 786 |  |
| 45 | debug-log-tap-1 | 47 |  | 14/28 | 57 | 753 |  |
| 46 | debug-log-tap-2 | 40 |  | 14/24 | 65 | 761 |  |
| 47 | debug-log | 15 |  |  |  | 760 |  |
| 48 | profile-open | 46 |  | 20/27 | 46 | 800 |  |
| 49 | profile-tap-id | 44 |  | 14/17 | 200 | 771 |  |
| 50 | profile | 15 |  |  |  | 771 |  |
| 51 | product-history-open | 45 |  | 31/42 | 97 | 820 |  |
| 52 | product-history | 15 |  | 5/8 | 34 | 814 |  |
| 53 | bank-history-open | 53 |  | 25/35 | 85 | 873 |  |
| 54 | bank-history | 14 |  | 7/8 | 32 | 853 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 3656 |  | 32/45 | 85 | 863 |  |
| 56 | mortgage-history-scroll | 788 |  | 38/57 | 81 | 872 |  |
| 57 | mortgage-history | 14 |  | 6/9 | 32 | 845 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 05:29:22.581 E/australianrates( 4428): Not starting debugger since process cannot load the jdwp agent.
```
