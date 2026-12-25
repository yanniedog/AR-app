# App explorer: 1.0.596 (652)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7327 |  | 45/57 | 133 | 611 | 1 errors; start 1491ms |
| 2 | browse-open | 30 |  | 18/24 | 133 | 681 | boot js-start 72658, layout-mounted 72829, cache-read 72884, hydrated 73032, splash-hide 73032, manifest 74120, resolved 74140, core-fetched 75985, core-saved 76364, browse-ready 76400, market-core 76465, details-start 81585, rows-prepared 91671, search-index-idle 91671, detail-filters-idle 91671, leading-requested 91671, last-intent 91671, last-pricing 91944, leading-scoped 94632, leading-page 94632, pricing-ready 95838, last-rows 95838, rates-ready 96951, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3450, filter-runs 2, filter-rows 36323, filter-yields 20, filter-ms 766, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 226 |
| 3 | browse | 29 |  |  |  | 675 |  |
| 4 | browse-changelog-list | 14 |  |  |  | 683 |  |
| 5 | browse-changelog-target | 2289 |  | 3/3 | 81 | 608 |  |
| 6 | browse-changelog-close | 18 |  |  |  | 653 |  |
| 7 | save-alert-open | 8430 |  | 7/11 | 34 | 671 |  |
| 8 | save-alert-tap-contains | 46 |  | 12/18 | 85 | 683 |  |
| 9 | save-alert | 17 |  |  |  | 663 |  |
| 10 | save-alert-dismiss-alert | 80 |  | 1/1 | 150 | 679 |  |
| 11 | watchlist-seed-open | 15 |  | 1/3 | 16 | 702 |  |
| 12 | watchlist-seed-2 | 38 |  | 13/25 | 53 | 656 |  |
| 13 | watchlist-seed-2-dismiss-alert | 19 |  |  |  | 679 |  |
| 14 | watchlist-open | 14 |  | 12/22 | 57 | 703 |  |
| 15 | watchlist-tap-1 | 40 |  | 1/1 | 65 | 661 |  |
| 16 | watchlist | 16 |  |  |  | 662 |  |
| 17 | research-policy-path-open | 14 |  | 17/28 | 81 | 675 |  |
| 18 | research-policy-path-tap-1 | 43 |  | 24/48 | 69 | 720 |  |
| 19 | research-policy-path-tap-2 | 37 |  | 1/1 | 16 | 685 |  |
| 20 | research-policy-path | 17 |  |  |  | 700 |  |
| 21 | product-disclosures-open | 14 |  | 16/25 | 77 | 708 |  |
| 22 | product-disclosures | 711 |  | 20/50 | 77 | 697 |  |
| 23 | published-td-open | 15 |  | 18/32 | 93 | 722 |  |
| 24 | published-td | 17 |  |  |  | 707 |  |
| 25 | savings-bands-open | 14 |  | 14/25 | 73 | 753 |  |
| 26 | savings-bands | 17 |  |  |  | 726 |  |
| 27 | projections-open | 16 |  | 21/31 | 65 | 755 |  |
| 28 | projections-scroll | 742 |  | 27/58 | 61 | 735 |  |
| 29 | projections | 14 |  |  |  | 736 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 16 |  | 17/27 | 65 | 757 |  |
| 31 | product-facts | 741 |  | 27/57 | 61 | 751 |  |
| 32 | rba-open | 15 |  | 15/26 | 65 | 779 |  |
| 33 | rba | 18 |  |  |  | 769 |  |
| 34 | market-open | 15 |  | 21/37 | 61 | 760 |  |
| 35 | market | 18 |  |  |  | 757 |  |
| 36 | rba-response-open | 15 |  | 16/30 | 73 | 791 |  |
| 37 | rba-response | 18 |  |  |  | 760 |  |
| 38 | bank-behaviour-open | 15 |  | 18/32 | 81 | 800 |  |
| 39 | bank-behaviour | 17 |  |  |  | 769 |  |
| 40 | settings-open | 15 |  | 17/33 | 61 | 783 |  |
| 41 | settings | 2954 |  | 45/103 | 69 | 777 |  |
| 42 | settings-changelog-list | 14 |  | 101/261 | 48 | 783 |  |
| 43 | settings-changelog-target | 14 |  |  |  | 780 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 780 |  |
| 45 | td-after-scroll-open | 14 |  | 24/36 | 65 | 745 |  |
| 46 | td-after-scroll-scroll | 741 |  | 15/26 | 48 | 727 |  |
| 47 | td-after-scroll | 16 |  |  |  | 729 |  |
| 48 | profile-open | 13 |  | 15/25 | 85 | 739 |  |
| 49 | profile-tap-id | 38 |  | 16/20 | 97 | 730 |  |
| 50 | profile-scroll | 2742 |  |  |  | 732 |  |
| 51 | profile | 15 |  |  |  | 729 |  |
| 52 | product-history-open | 14 |  | 17/27 | 97 | 760 |  |
| 53 | product-history | 15 |  |  |  | 741 |  |
| 54 | bank-history-open | 15 |  | 19/34 | 69 | 815 |  |
| 55 | bank-history | 14 |  |  |  | 800 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 14 |  | 15/26 | 61 | 824 |  |
| 57 | mortgage-history-tap-1 | 33 |  | 889/1638 | 69 | 870 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 56 |  | 399/735 | 65 | 844 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 14 |  | 30/56 | 65 | 755 |  |
| 60 | unlisted-savings-filter-tap-1 | 39 |  | 18/22 | 81 | 745 |  |
| 61 | unlisted-savings-filter-tap-2 | 39 |  | 2/2 | 32 | 749 |  |
| 62 | unlisted-savings-filter | 19 |  |  |  | 743 |  |

## Errors

### 1 cold start
```
12-25 10:16:29.588 E/australianrates( 5117): Not starting debugger since process cannot load the jdwp agent.
```
