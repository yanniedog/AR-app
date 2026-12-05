# App explorer: 1.0.477 (533)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 16980 |  | 38/50 | 300 | 506 | 1 errors; start 3070ms |
| 2 | browse-open | 120 |  |  |  | 482 |  |
| 3 | browse | 32 |  | 2/2 | 32 | 551 | boot js-start 78970, layout-mounted 79468, cache-read 79649, hydrated 79910, splash-hide 79910, manifest 82650, resolved 82897, core-fetched 84992, core-saved 85362, pricing-wait-suitability 85511, search-index-idle 85511, details-start 85749, details-fetched 90081, rows-prepared 91959, detail-filters-idle 91959, leading-requested 91959, last-pricing 91959, suitability-built 92079, post-refresh-wait 92259, leading-scoped 93011, leading-page 93011, pricing-ready 112560, last-rows 112560, rates-ready 113347, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 266, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20327, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 366, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 45 |
| 4 | watchlist-seed-open | 214 |  |  |  | 626 |  |
| 5 | watchlist-seed-1 | 152 |  | 0/1 | 14 | 659 |  |
| 6 | watchlist-seed-2 | 5080 |  |  |  | 528 |  |
| 7 | watchlist-open | 60 |  | 14/20 | 89 | 530 |  |
| 8 | watchlist-tap-1 | 44 |  | 2/2 | 48 | 532 |  |
| 9 | watchlist | 15 |  |  |  | 529 |  |
| 10 | research-policy-path-open | 69 |  | 14/25 | 101 | 548 |  |
| 11 | research-policy-path-tap-1 | 42 |  | 29/40 | 85 | 591 |  |
| 12 | research-policy-path-tap-2 | 47 |  | 1/1 | 32 | 565 |  |
| 13 | research-policy-path | 15 |  |  |  | 566 |  |
| 14 | product-disclosures-open | 53 |  | 21/31 | 85 | 658 |  |
| 15 | product-disclosures-tap-1 | 44 |  | 108/153 | 85 | 660 |  |
| 16 | product-disclosures-tap-2 | 40 |  | 2/4 | 26 | 649 |  |
| 17 | product-disclosures-tap-3 | 45 |  | 13/25 | 69 | 647 |  |
| 18 | product-disclosures | 17 |  | 2/2 | 32 | 648 |  |
| 19 | trends-open | 56 |  | 29/42 | 121 | 672 |  |
| 20 | trends | 16 |  |  |  | 648 |  |
| 21 | search-open | 67 |  | 43/59 | 89 | 686 |  |
| 22 | search | 16 |  |  |  | 653 |  |
| 23 | bank-rates-open | 51 |  | 21/30 | 73 | 668 |  |
| 24 | bank-rates | 16 |  |  |  | 660 |  |
| 25 | compare-open | 50 |  | 12/17 | 109 | 661 |  |
| 26 | compare | 16 |  |  |  | 660 |  |
| 27 | audit-stall-timeout-open | 50 |  | 17/25 | 77 | 663 |  |
| 28 | audit-stall-timeout-tap-1 | 39 |  | 2/2 | 16 | 662 |  |
| 29 | audit-stall-timeout-tap-2 | 37 |  | 16/27 | 101 | 667 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 667 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 53 |  | 19/32 | 109 | 672 |  |
| 32 | projections | 15 |  |  |  | 669 |  |
| 33 | product-facts-open | 55 |  | 27/38 | 69 | 714 |  |
| 34 | product-facts-tap-1 | 15 |  | 202/337 | 73 | 717 | not found: {"label":"Product facts"} |
| 35 | product-facts | 766 |  | 17/32 | 65 | 698 |  |
| 36 | rba-open | 2887 |  | 12/20 | 150 | 715 |  |
| 37 | rba | 15 |  |  |  | 703 |  |
| 38 | rba-scrolled-open | 53 |  | 1/4 | 17 | 705 |  |
| 39 | rba-scrolled | 2266 |  | 46/80 | 73 | 704 |  |
| 40 | rba-response-open | 51 |  | 14/25 | 81 | 714 |  |
| 41 | rba-response | 15 |  |  |  | 710 |  |
| 42 | settings-open | 46 |  | 18/29 | 61 | 718 |  |
| 43 | settings | 3041 |  | 59/93 | 77 | 716 |  |
| 44 | debug-log-open | 52 |  | 17/25 | 101 | 720 |  |
| 45 | debug-log-tap-1 | 39 |  | 2/2 | 17 | 720 |  |
| 46 | debug-log-tap-2 | 40 |  | 29/54 | 65 | 726 |  |
| 47 | debug-log | 16 |  |  |  | 725 |  |
| 48 | profile-open | 50 |  | 18/27 | 69 | 731 |  |
| 49 | profile-tap-id | 36 |  | 15/18 | 133 | 732 |  |
| 50 | profile | 15 |  |  |  | 732 |  |
| 51 | product-history-open | 58 |  | 26/35 | 81 | 775 |  |
| 52 | product-history | 26 |  | 3/3 | 32 | 763 |  |
| 53 | bank-history-open | 74 |  | 22/31 | 101 | 817 |  |
| 54 | bank-history | 14 |  | 9/10 | 32 | 806 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 47 |  | 31/41 | 69 | 873 |  |
| 56 | mortgage-history-scroll | 791 |  | 38/57 | 89 | 887 |  |
| 57 | mortgage-history | 19 |  | 5/5 | 29 | 846 |  |

## Errors

### 1 cold start
```
12-05 00:11:48.841 E/australianrates( 4896): Not starting debugger since process cannot load the jdwp agent.
```
