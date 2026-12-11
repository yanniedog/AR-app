# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15773 |  | 43/57 | 300 | 340 | 1 errors; start 2770ms |
| 2 | browse-open | 51 |  | 18/27 | 250 | 390 |  |
| 3 | browse | 30 |  | 2/2 | 32 | 439 | boot js-start 80080, layout-mounted 80502, cache-read 80570, hydrated 80824, splash-hide 80824, manifest 81456, resolved 82459, core-fetched 85054, core-saved 85396, details-start 85929, details-fetched 91912, suitability-built 93457, post-refresh-wait 95765, rows-prepared 103104, search-index-idle 103104, detail-filters-idle 103104, leading-requested 103104, last-intent 103104, last-pricing 103674, leading-scoped 107159, leading-page 107159, details-saved 114104, refresh-done 122703, pricing-ready 123139, last-rows 123139, rates-ready 123896, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 230, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18685, filter-runs 2, filter-rows 37601, filter-yields 15, filter-ms 307, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 75 |
| 4 | watchlist-seed-open | 71 |  |  |  | 464 |  |
| 5 | watchlist-seed-1 | 102 |  | 12/15 | 109 | 399 |  |
| 6 | watchlist-seed-2 | 15 |  |  |  | 474 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 15 |  | 14/18 | 93 | 454 |  |
| 8 | watchlist-tap-1 | 14 |  |  |  | 476 | not found: {"label":"Compare"} |
| 9 | watchlist | 15 |  |  |  | 468 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 14 |  | 18/23 | 150 | 491 |  |
| 11 | research-policy-path-tap-1 | 14 |  |  |  | 482 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 15 |  |  |  | 482 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 15 |  |  |  | 482 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 16 |  | 18/23 | 93 | 506 |  |
| 15 | product-disclosures | 703 |  |  |  | 496 |  |
| 16 | published-savings-open | 15 |  | 14/19 | 150 | 520 |  |
| 17 | published-savings | 18 |  |  |  | 514 |  |
| 18 | published-td-open | 14 |  | 18/20 | 93 | 521 |  |
| 19 | published-td | 16 |  |  |  | 513 |  |
| 20 | save-alert-open | 15 |  | 18/24 | 133 | 518 |  |
| 21 | save-alert-tap-contains | 14 |  |  |  | 508 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 14 |  |  |  | 508 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 15 |  | 16/22 | 109 | 511 |  |
| 24 | filtered-lender-mortgages | 688 |  |  |  | 509 |  |
| 25 | projections-open | 15 |  | 20/27 | 133 | 519 |  |
| 26 | projections | 16 |  |  |  | 508 |  |
| 27 | product-facts-open | 15 |  | 18/23 | 117 | 520 |  |
| 28 | product-facts | 691 |  |  |  | 514 |  |
| 29 | rba-open | 21 |  | 14/18 | 150 | 536 |  |
| 30 | rba | 16 |  |  |  | 527 |  |
| 31 | market-open | 15 |  | 10/16 | 105 | 536 |  |
| 32 | market | 14 |  |  |  | 526 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 15 |  | 21/23 | 150 | 533 |  |
| 34 | rba-response | 16 |  |  |  | 525 |  |
| 35 | bank-behaviour-open | 15 |  | 19/25 | 150 | 542 |  |
| 36 | bank-behaviour | 15 |  |  |  | 537 |  |
| 37 | settings-open | 14 |  | 16/19 | 101 | 544 |  |
| 38 | settings | 2750 |  |  |  | 540 |  |
| 39 | debug-log-open | 15 |  | 16/17 | 117 | 582 |  |
| 40 | debug-log-tap-1 | 19 |  |  |  | 578 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 14 |  |  |  | 583 | not found: {"label":"Debug log"} |
| 42 | debug-log | 16 |  |  |  | 587 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 15 |  | 20/23 | 121 | 593 |  |
| 44 | profile-tap-id | 15 |  |  |  | 576 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2734 |  |  |  | 575 |  |
| 46 | profile | 13 |  |  |  | 576 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 15 |  | 19/24 | 109 | 592 |  |
| 48 | product-history | 14 |  |  |  | 587 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 15 |  | 167/190 | 133 | 660 |  |
| 50 | bank-history | 95 |  | 360/402 | 150 | 687 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 14 |  | 39/47 | 113 | 672 |  |
| 52 | mortgage-history-tap-1 | 15 |  |  |  | 613 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 14 |  |  |  | 610 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-11 21:52:28.110 E/australianrates( 5030): Not starting debugger since process cannot load the jdwp agent.
```
