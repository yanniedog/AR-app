# App explorer: 1.0.544 (600)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 24.6 s observed loading

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 26967 |  | 54/71 | 121 | 430 | 1 errors; start 3239ms |
| 2 | browse-open | 28 |  | 21/27 | 150 | 475 |  |
| 3 | browse | 2569 |  | 2/2 | 32 | 559 | boot js-start 74136, layout-mounted 74526, cache-read 74695, hydrated 75081, splash-hide 75081, manifest 80037, resolved 81448, core-fetched 84671, core-saved 85171, details-start 85745, details-fetched 97206, suitability-built 99873, post-refresh-wait 102401, rows-prepared 109696, search-index-idle 109696, detail-filters-idle 109696, leading-requested 109696, last-intent 109696, last-pricing 110158, leading-scoped 112724, leading-page 112724, details-saved 120075, pricing-ready 123668, last-rows 123668, rates-ready 124876, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 208, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12675, filter-runs 2, filter-rows 37629, filter-yields 6, filter-ms 918, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 43 |
| 4 | watchlist-seed-open | 48 |  |  |  | 534 |  |
| 5 | watchlist-seed-1 | 2603 |  | 13/16 | 121 | 525 |  |
| 6 | watchlist-seed-2 | 21 |  |  |  | 516 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 18 |  | 12/16 | 97 | 522 |  |
| 8 | watchlist-tap-1 | 18 |  |  |  | 539 | not found: {"label":"Compare"} |
| 9 | watchlist | 17 |  |  |  | 528 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 18 |  | 22/26 | 129 | 547 |  |
| 11 | research-policy-path-tap-1 | 18 |  |  |  | 543 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 18 |  |  |  | 543 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 18 |  |  |  | 543 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 17 |  | 21/24 | 150 | 567 |  |
| 15 | product-disclosures | 707 |  |  |  | 557 |  |
| 16 | published-savings-open | 18 |  | 18/23 | 150 | 580 |  |
| 17 | published-savings | 20 |  |  |  | 575 |  |
| 18 | published-td-open | 17 |  | 15/18 | 133 | 589 |  |
| 19 | published-td | 20 |  |  |  | 582 |  |
| 20 | save-alert-open | 19 |  | 19/22 | 129 | 595 |  |
| 21 | save-alert-tap-contains | 24 |  |  |  | 585 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 19 |  |  |  | 585 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 18 |  | 21/23 | 113 | 599 |  |
| 24 | filtered-lender-mortgages | 701 |  |  |  | 597 |  |
| 25 | projections-open | 18 |  | 21/29 | 150 | 609 |  |
| 26 | projections | 703 |  |  |  | 601 |  |
| 27 | product-facts-open | 20 |  | 17/21 | 129 | 621 |  |
| 28 | product-facts | 708 |  |  |  | 616 |  |
| 29 | rba-open | 31 |  | 13/17 | 150 | 645 |  |
| 30 | rba | 18 |  |  |  | 636 |  |
| 31 | market-open | 17 |  | 12/16 | 85 | 642 |  |
| 32 | market | 20 |  |  |  | 636 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 18 |  | 21/25 | 129 | 644 |  |
| 34 | rba-response | 18 |  |  |  | 637 |  |
| 35 | bank-behaviour-open | 18 |  | 24/27 | 129 | 658 |  |
| 36 | bank-behaviour | 19 |  |  |  | 656 |  |
| 37 | settings-open | 17 |  | 19/21 | 101 | 684 |  |
| 38 | settings | 2744 |  |  |  | 668 |  |
| 39 | debug-log-open | 16 |  | 16/16 | 97 | 674 |  |
| 40 | debug-log-tap-1 | 16 |  |  |  | 672 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 16 |  |  |  | 673 | not found: {"label":"Debug log"} |
| 42 | debug-log | 17 |  |  |  | 671 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 19 |  | 17/23 | 101 | 678 |  |
| 44 | profile-tap-id | 17 |  |  |  | 678 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2751 |  |  |  | 676 |  |
| 46 | profile | 17 |  |  |  | 677 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 18 |  | 15/22 | 101 | 699 |  |
| 48 | product-history | 15 |  |  |  | 695 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 21 |  | 161/186 | 150 | 792 |  |
| 50 | bank-history | 168 |  | 366/404 | 150 | 791 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 23 |  | 38/44 | 113 | 755 |  |
| 52 | mortgage-history-tap-1 | 18 |  |  |  | 770 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 18 |  |  |  | 753 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 12:03:00.737 E/australianrates( 4772): Not starting debugger since process cannot load the jdwp agent.
```
