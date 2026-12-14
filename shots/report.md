# App explorer: 1.0.538 (594)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 14858 |  | 36/55 | 250 | 362 | 1 errors; start 2298ms |
| 2 | browse-open | 86 |  | 20/26 | 150 | 388 |  |
| 3 | browse | 4813 |  | 2/2 | 29 | 460 | boot js-start 70128, layout-mounted 70426, cache-read 70494, hydrated 70710, splash-hide 70710, manifest 71200, resolved 72038, core-fetched 75219, core-saved 75474, details-start 75787, details-fetched 81076, suitability-built 82527, post-refresh-wait 84870, rows-prepared 92463, search-index-idle 92463, detail-filters-idle 92463, leading-requested 92463, last-intent 92463, last-pricing 92899, leading-scoped 94368, leading-page 94368, details-saved 102845, pricing-ready 106998, last-rows 106998, refresh-done 107029, rates-ready 107533, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 178, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13461, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 187, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 47 |
| 4 | watchlist-seed-open | 57 |  |  |  | 442 |  |
| 5 | watchlist-seed-1 | 4830 |  | 13/16 | 117 | 456 |  |
| 6 | watchlist-seed-2 | 20 |  |  |  | 449 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 13 |  | 12/17 | 85 | 461 |  |
| 8 | watchlist-tap-1 | 14 |  |  |  | 474 | not found: {"label":"Compare"} |
| 9 | watchlist | 13 |  |  |  | 466 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 13 |  | 18/23 | 89 | 484 |  |
| 11 | research-policy-path-tap-1 | 14 |  |  |  | 481 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 13 |  |  |  | 481 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 13 |  |  |  | 481 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 15 |  | 17/21 | 89 | 505 |  |
| 15 | product-disclosures | 684 |  |  |  | 494 |  |
| 16 | published-savings-open | 15 |  | 18/24 | 150 | 518 |  |
| 17 | published-savings | 14 |  |  |  | 512 |  |
| 18 | published-td-open | 14 |  | 14/21 | 73 | 517 |  |
| 19 | published-td | 16 |  |  |  | 509 |  |
| 20 | save-alert-open | 14 |  | 17/23 | 150 | 515 |  |
| 21 | save-alert-tap-contains | 14 |  |  |  | 504 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 14 |  |  |  | 504 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 13 |  | 15/22 | 101 | 508 |  |
| 24 | filtered-lender-mortgages | 693 |  |  |  | 506 |  |
| 25 | projections-open | 13 |  | 24/31 | 113 | 515 |  |
| 26 | projections | 696 |  |  |  | 505 |  |
| 27 | product-facts-open | 13 |  | 19/22 | 93 | 520 |  |
| 28 | product-facts | 692 |  |  |  | 512 |  |
| 29 | rba-open | 19 |  | 14/20 | 105 | 535 |  |
| 30 | rba | 14 |  |  |  | 526 |  |
| 31 | market-open | 13 |  | 12/17 | 81 | 534 |  |
| 32 | market | 13 |  |  |  | 524 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 13 |  | 13/19 | 97 | 534 |  |
| 34 | rba-response | 14 |  |  |  | 525 |  |
| 35 | bank-behaviour-open | 13 |  | 25/30 | 121 | 541 |  |
| 36 | bank-behaviour | 13 |  |  |  | 535 |  |
| 37 | settings-open | 12 |  | 17/22 | 93 | 544 |  |
| 38 | settings | 2746 |  |  |  | 541 |  |
| 39 | debug-log-open | 12 |  | 16/21 | 77 | 547 |  |
| 40 | debug-log-tap-1 | 11 |  |  |  | 548 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 13 |  |  |  | 547 | not found: {"label":"Debug log"} |
| 42 | debug-log | 11 |  |  |  | 547 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 11 |  | 19/24 | 89 | 553 |  |
| 44 | profile-tap-id | 12 |  |  |  | 551 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2724 |  |  |  | 550 |  |
| 46 | profile | 12 |  |  |  | 551 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 11 |  | 15/23 | 101 | 566 |  |
| 48 | product-history | 11 |  |  |  | 561 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 14 |  | 164/186 | 129 | 669 |  |
| 50 | bank-history | 41 |  | 360/418 | 125 | 642 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 14 |  | 38/46 | 97 | 597 |  |
| 52 | mortgage-history-tap-1 | 12 |  |  |  | 615 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 12 |  |  |  | 597 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-14 05:50:31.123 E/australianrates( 4758): Not starting debugger since process cannot load the jdwp agent.
```
