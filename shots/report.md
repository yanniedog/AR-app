# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 20656 |  | 48/56 | 300 | 348 | 1 errors; start 4073ms |
| 2 | browse-open | 39 |  | 18/26 | 200 | 388 |  |
| 3 | browse | 41 |  |  |  | 426 |  |
| 4 | watchlist-seed-open | 62 |  | 2/2 | 48 | 377 | boot js-start 73797, layout-mounted 74484, cache-read 74586, hydrated 74911, splash-hide 74911, manifest 76403, resolved 77067, core-fetched 80296, core-saved 80957, details-start 81639, details-fetched 88654, suitability-built 90742, post-refresh-wait 92888, rows-prepared 100159, search-index-idle 100159, detail-filters-idle 100159, leading-requested 100159, last-intent 100159, last-pricing 100620, leading-scoped 102850, leading-page 102850, details-saved 110986, refresh-done 120094, pricing-ready 121440, last-rows 121440, rates-ready 123698, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 237, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20150, filter-runs 2, filter-rows 37601, filter-yields 28, filter-ms 634, sort-runs 1, sort-rows 2122, sort-yields 3, sort-ms 173 |
| 5 | watchlist-seed-1 | 98 |  | 11/13 | 150 | 440 |  |
| 6 | watchlist-seed-2 | 18 |  |  |  | 465 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 18 |  | 10/14 | 97 | 472 |  |
| 8 | watchlist-tap-1 | 20 |  |  |  | 472 | not found: {"label":"Compare"} |
| 9 | watchlist | 20 |  |  |  | 465 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 20 |  | 18/21 | 150 | 480 |  |
| 11 | research-policy-path-tap-1 | 19 |  |  |  | 476 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 18 |  |  |  | 476 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 19 |  |  |  | 476 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 21 |  | 18/25 | 105 | 494 |  |
| 15 | product-disclosures | 704 |  |  |  | 483 |  |
| 16 | published-savings-open | 19 |  | 15/18 | 150 | 504 |  |
| 17 | published-savings | 20 |  |  |  | 498 |  |
| 18 | published-td-open | 18 |  | 16/18 | 97 | 507 |  |
| 19 | published-td | 20 |  |  |  | 504 |  |
| 20 | save-alert-open | 18 |  | 18/20 | 150 | 508 |  |
| 21 | save-alert-tap-contains | 17 |  |  |  | 501 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 19 |  |  |  | 501 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 19 |  | 19/22 | 109 | 506 |  |
| 24 | filtered-lender-mortgages | 701 |  |  |  | 504 |  |
| 25 | projections-open | 19 |  | 24/27 | 150 | 513 |  |
| 26 | projections | 19 |  |  |  | 503 |  |
| 27 | product-facts-open | 20 |  | 18/24 | 109 | 516 |  |
| 28 | product-facts | 700 |  |  |  | 512 |  |
| 29 | rba-open | 19 |  | 16/17 | 150 | 534 |  |
| 30 | rba | 18 |  |  |  | 526 |  |
| 31 | market-open | 18 |  | 10/16 | 105 | 534 |  |
| 32 | market | 17 |  |  |  | 524 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 18 |  | 17/20 | 125 | 530 |  |
| 34 | rba-response | 20 |  |  |  | 523 |  |
| 35 | bank-behaviour-open | 18 |  | 22/28 | 133 | 540 |  |
| 36 | bank-behaviour | 19 |  |  |  | 534 |  |
| 37 | settings-open | 17 |  | 18/22 | 109 | 551 |  |
| 38 | settings | 2751 |  |  |  | 543 |  |
| 39 | debug-log-open | 18 |  | 13/18 | 117 | 576 |  |
| 40 | debug-log-tap-1 | 21 |  |  |  | 573 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 19 |  |  |  | 579 | not found: {"label":"Debug log"} |
| 42 | debug-log | 20 |  |  |  | 583 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 19 |  | 18/22 | 109 | 580 |  |
| 44 | profile-tap-id | 16 |  |  |  | 579 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2751 |  |  |  | 577 |  |
| 46 | profile | 16 |  |  |  | 578 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 17 |  | 15/21 | 101 | 593 |  |
| 48 | product-history | 18 |  |  |  | 588 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 19 |  | 170/192 | 150 | 683 |  |
| 50 | bank-history | 45 |  | 369/406 | 150 | 687 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 17 |  | 50/54 | 129 | 599 |  |
| 52 | mortgage-history-tap-1 | 17 |  |  |  | 617 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 17 |  |  |  | 591 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-11 21:52:08.221 E/australianrates( 4672): Not starting debugger since process cannot load the jdwp agent.
```
