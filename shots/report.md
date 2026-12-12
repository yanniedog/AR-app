# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10956 |  | 37/51 | 250 | 337 | 1 errors; start 1764ms |
| 2 | browse-open | 41 |  | 15/17 | 200 | 392 |  |
| 3 | browse | 2493 |  | 2/2 | 26 | 468 | boot js-start 64272, layout-mounted 64500, cache-read 64579, hydrated 64638, splash-hide 64715, manifest 65613, resolved 66221, core-fetched 68122, core-saved 68432, details-start 68777, details-fetched 73695, suitability-built 75172, post-refresh-wait 77013, rows-prepared 84247, search-index-idle 84247, detail-filters-idle 84247, leading-requested 84247, last-intent 84247, last-pricing 84687, leading-scoped 86127, leading-page 86127, details-saved 95256, pricing-ready 96598, last-rows 96598, rates-ready 97318, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 175, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11198, filter-runs 2, filter-rows 37601, filter-yields 13, filter-ms 279, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 75 |
| 4 | watchlist-seed-open | 31 |  |  |  | 456 |  |
| 5 | watchlist-seed-1 | 2500 |  | 13/17 | 81 | 456 |  |
| 6 | watchlist-seed-2 | 23 |  |  |  | 454 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 14 |  | 13/16 | 81 | 467 |  |
| 8 | watchlist-tap-1 | 13 |  |  |  | 478 | not found: {"label":"Compare"} |
| 9 | watchlist | 14 |  |  |  | 473 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 14 |  | 19/24 | 93 | 491 |  |
| 11 | research-policy-path-tap-1 | 13 |  |  |  | 487 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 13 |  |  |  | 487 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 12 |  |  |  | 487 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 15 |  | 15/23 | 89 | 512 |  |
| 15 | product-disclosures | 695 |  |  |  | 494 |  |
| 16 | published-savings-open | 15 |  | 18/24 | 125 | 512 |  |
| 17 | published-savings | 14 |  |  |  | 506 |  |
| 18 | published-td-open | 12 |  | 18/22 | 69 | 515 |  |
| 19 | published-td | 14 |  |  |  | 511 |  |
| 20 | save-alert-open | 13 |  | 19/24 | 129 | 517 |  |
| 21 | save-alert-tap-contains | 12 |  |  |  | 508 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 12 |  |  |  | 507 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 14 |  | 17/19 | 85 | 512 |  |
| 24 | filtered-lender-mortgages | 698 |  |  |  | 510 |  |
| 25 | projections-open | 14 |  | 19/26 | 129 | 520 |  |
| 26 | projections | 14 |  |  |  | 509 |  |
| 27 | product-facts-open | 15 |  | 18/19 | 93 | 523 |  |
| 28 | product-facts | 688 |  |  |  | 518 |  |
| 29 | rba-open | 14 |  | 11/17 | 150 | 539 |  |
| 30 | rba | 15 |  |  |  | 532 |  |
| 31 | market-open | 13 |  | 12/18 | 81 | 541 |  |
| 32 | market | 15 |  |  |  | 530 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 12 |  | 16/21 | 77 | 536 |  |
| 34 | rba-response | 14 |  |  |  | 529 |  |
| 35 | bank-behaviour-open | 12 |  | 22/28 | 109 | 549 |  |
| 36 | bank-behaviour | 14 |  |  |  | 543 |  |
| 37 | settings-open | 11 |  | 15/23 | 93 | 551 |  |
| 38 | settings | 2739 |  |  |  | 546 |  |
| 39 | debug-log-open | 14 |  | 16/19 | 85 | 578 |  |
| 40 | debug-log-tap-1 | 12 |  |  |  | 585 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 13 |  |  |  | 593 | not found: {"label":"Debug log"} |
| 42 | debug-log | 14 |  |  |  | 604 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 11 |  | 14/21 | 77 | 608 |  |
| 44 | profile-tap-id | 11 |  |  |  | 593 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2697 |  |  |  | 592 |  |
| 46 | profile | 12 |  |  |  | 593 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 11 |  | 16/21 | 93 | 609 |  |
| 48 | product-history | 11 |  |  |  | 603 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 12 |  | 173/216 | 125 | 722 |  |
| 50 | bank-history | 35 |  | 367/427 | 117 | 710 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 12 |  | 40/50 | 101 | 615 |  |
| 52 | mortgage-history-tap-1 | 11 |  |  |  | 619 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 13 |  |  |  | 598 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 03:47:35.064 E/australianrates( 4783): Not starting debugger since process cannot load the jdwp agent.
```
