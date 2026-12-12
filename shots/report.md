# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 12504 |  | 36/59 | 200 | 343 | 1 errors; start 2148ms |
| 2 | browse-open | 4713 |  | 18/29 | 133 | 416 | boot js-start 60027, layout-mounted 60435, cache-read 60648, hydrated 60881, splash-hide 60881, manifest 62015, resolved 62316, core-fetched 64976, core-saved 65350, details-start 65888, details-fetched 71474, suitability-built 72359, post-refresh-wait 73462, rows-prepared 79727, search-index-idle 79727, detail-filters-idle 79727, leading-requested 79727, last-intent 79727, last-pricing 79853, leading-scoped 80696, leading-page 80696, pricing-ready 87390, last-rows 87390, rates-ready 88092, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 141, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7168, filter-runs 2, filter-rows 37601, filter-yields 13, filter-ms 305, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 172 |
| 3 | browse | 13 |  |  |  | 516 |  |
| 4 | watchlist-seed-open | 13 |  |  |  | 520 |  |
| 5 | watchlist-seed-1 | 38 |  | 10/17 | 93 | 507 |  |
| 6 | watchlist-seed-2 | 9 |  |  |  | 464 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 9 |  | 11/18 | 69 | 468 |  |
| 8 | watchlist-tap-1 | 9 |  |  |  | 473 | not found: {"label":"Compare"} |
| 9 | watchlist | 26 |  |  |  | 466 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 9 |  | 15/28 | 73 | 481 |  |
| 11 | research-policy-path-tap-1 | 10 |  |  |  | 478 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 10 |  |  |  | 479 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 10 |  |  |  | 478 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 10 |  | 15/24 | 69 | 499 |  |
| 15 | product-disclosures | 678 |  |  |  | 486 |  |
| 16 | published-savings-open | 10 |  | 20/28 | 93 | 507 |  |
| 17 | published-savings | 11 |  |  |  | 500 |  |
| 18 | published-td-open | 11 |  | 15/21 | 61 | 510 |  |
| 19 | published-td | 12 |  |  |  | 505 |  |
| 20 | save-alert-open | 12 |  | 18/29 | 101 | 513 |  |
| 21 | save-alert-tap-contains | 10 |  |  |  | 504 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 12 |  |  |  | 504 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 12 |  | 12/23 | 65 | 508 |  |
| 24 | filtered-lender-mortgages | 693 |  |  |  | 505 |  |
| 25 | projections-open | 12 |  | 19/27 | 93 | 515 |  |
| 26 | projections | 691 |  |  |  | 506 |  |
| 27 | product-facts-open | 11 |  | 16/24 | 85 | 521 |  |
| 28 | product-facts | 692 |  |  |  | 514 |  |
| 29 | rba-open | 12 |  | 13/21 | 81 | 537 |  |
| 30 | rba | 12 |  |  |  | 528 |  |
| 31 | market-open | 10 |  | 9/19 | 69 | 536 |  |
| 32 | market | 9 |  |  |  | 526 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 11 |  | 16/26 | 97 | 533 |  |
| 34 | rba-response | 12 |  |  |  | 525 |  |
| 35 | bank-behaviour-open | 9 |  | 21/31 | 85 | 543 |  |
| 36 | bank-behaviour | 11 |  |  |  | 537 |  |
| 37 | settings-open | 10 |  | 16/24 | 69 | 546 |  |
| 38 | settings | 2688 |  |  |  | 542 |  |
| 39 | debug-log-open | 9 |  | 12/22 | 77 | 548 |  |
| 40 | debug-log-tap-1 | 10 |  |  |  | 550 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 10 |  |  |  | 549 | not found: {"label":"Debug log"} |
| 42 | debug-log | 10 |  |  |  | 548 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 9 |  | 15/23 | 85 | 554 |  |
| 44 | profile-tap-id | 9 |  |  |  | 552 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2690 |  |  |  | 551 |  |
| 46 | profile | 9 |  |  |  | 551 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 12 |  | 17/24 | 85 | 567 |  |
| 48 | product-history | 9 |  |  |  | 562 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 14 |  | 178/224 | 105 | 687 |  |
| 50 | bank-history | 50 |  | 353/455 | 101 | 657 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 12 |  | 26/38 | 85 | 627 |  |
| 52 | mortgage-history-tap-1 | 10 |  |  |  | 622 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 12 |  |  |  | 606 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 05:51:31.583 E/australianrates( 4994): Not starting debugger since process cannot load the jdwp agent.
```
