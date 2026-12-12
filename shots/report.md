# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 18066 |  | 41/58 | 200 | 343 | 1 errors; start 2497ms |
| 2 | browse-open | 34 |  | 11/18 | 200 | 402 |  |
| 3 | browse | 2812 |  | 1/2 | 32 | 456 | boot js-start 77658, layout-mounted 78036, cache-read 78213, hydrated 78387, splash-hide 78387, manifest 79685, resolved 80187, core-fetched 82441, core-saved 82806, details-start 83098, details-fetched 88744, suitability-built 91536, post-refresh-wait 94528, rows-prepared 101562, search-index-idle 101562, detail-filters-idle 101562, leading-requested 101562, last-intent 101562, last-pricing 101848, leading-scoped 103550, leading-page 103550, details-saved 111686, pricing-ready 114439, last-rows 114439, rates-ready 115616, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 198, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11929, filter-runs 2, filter-rows 37601, filter-yields 23, filter-ms 586, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 86 |
| 4 | watchlist-seed-open | 13 |  |  |  | 458 |  |
| 5 | watchlist-seed-1 | 2317 |  | 14/18 | 73 | 474 |  |
| 6 | watchlist-seed-2 | 12 |  |  |  | 459 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 13 |  | 13/16 | 77 | 470 |  |
| 8 | watchlist-tap-1 | 13 |  |  |  | 487 | not found: {"label":"Compare"} |
| 9 | watchlist | 12 |  |  |  | 476 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 13 |  | 20/24 | 85 | 488 |  |
| 11 | research-policy-path-tap-1 | 12 |  |  |  | 484 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 12 |  |  |  | 484 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 12 |  |  |  | 484 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 11 |  | 12/22 | 101 | 503 |  |
| 15 | product-disclosures | 686 |  |  |  | 492 |  |
| 16 | published-savings-open | 12 |  | 20/25 | 125 | 510 |  |
| 17 | published-savings | 14 |  |  |  | 504 |  |
| 18 | published-td-open | 33 |  | 17/20 | 97 | 513 |  |
| 19 | published-td | 13 |  |  |  | 508 |  |
| 20 | save-alert-open | 12 |  | 20/24 | 150 | 515 |  |
| 21 | save-alert-tap-contains | 13 |  |  |  | 507 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 12 |  |  |  | 507 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 12 |  | 18/24 | 109 | 511 |  |
| 24 | filtered-lender-mortgages | 694 |  |  |  | 508 |  |
| 25 | projections-open | 14 |  | 24/28 | 93 | 519 |  |
| 26 | projections | 13 |  |  |  | 510 |  |
| 27 | product-facts-open | 12 |  | 16/23 | 77 | 524 |  |
| 28 | product-facts | 695 |  |  |  | 519 |  |
| 29 | rba-open | 11 |  | 15/20 | 133 | 543 |  |
| 30 | rba | 14 |  |  |  | 532 |  |
| 31 | market-open | 11 |  | 9/18 | 105 | 541 |  |
| 32 | market | 11 |  |  |  | 531 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 12 |  | 17/21 | 93 | 538 |  |
| 34 | rba-response | 14 |  |  |  | 530 |  |
| 35 | bank-behaviour-open | 12 |  | 17/29 | 129 | 548 |  |
| 36 | bank-behaviour | 13 |  |  |  | 542 |  |
| 37 | settings-open | 11 |  | 19/25 | 97 | 550 |  |
| 38 | settings | 2732 |  |  |  | 547 |  |
| 39 | debug-log-open | 12 |  | 17/21 | 85 | 553 |  |
| 40 | debug-log-tap-1 | 12 |  |  |  | 555 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 11 |  |  |  | 555 | not found: {"label":"Debug log"} |
| 42 | debug-log | 12 |  |  |  | 554 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 14 |  | 16/24 | 101 | 560 |  |
| 44 | profile-tap-id | 12 |  |  |  | 558 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2703 |  |  |  | 557 |  |
| 46 | profile | 11 |  |  |  | 558 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 12 |  | 14/21 | 101 | 573 |  |
| 48 | product-history | 12 |  |  |  | 568 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 16 |  | 172/209 | 117 | 682 |  |
| 50 | bank-history | 54 |  | 386/449 | 125 | 682 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 13 |  | 41/51 | 97 | 595 |  |
| 52 | mortgage-history-tap-1 | 11 |  |  |  | 598 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 12 |  |  |  | 594 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 01:44:51.676 E/australianrates( 5188): Not starting debugger since process cannot load the jdwp agent.
```
