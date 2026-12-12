# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 13262 |  | 36/52 | 200 | 331 | 1 errors; start 1640ms |
| 2 | browse-open | 4671 |  | 14/28 | 150 | 378 | boot js-start 61989, layout-mounted 62185, cache-read 62274, hydrated 62473, splash-hide 62473, manifest 63479, resolved 63874, core-fetched 65745, core-saved 66205, details-start 66591, details-fetched 72128, suitability-built 73249, post-refresh-wait 74488, rows-prepared 81754, search-index-idle 81754, detail-filters-idle 81754, leading-requested 81754, last-intent 81754, last-pricing 81905, leading-scoped 82766, leading-page 82766, pricing-ready 89481, last-rows 89481, rates-ready 89901, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 135, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7252, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 165, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 28 |
| 3 | browse | 13 |  |  |  | 491 |  |
| 4 | watchlist-seed-open | 11 |  |  |  | 467 |  |
| 5 | watchlist-seed-1 | 33 |  | 11/19 | 65 | 456 |  |
| 6 | watchlist-seed-2 | 11 |  |  |  | 464 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 10 |  | 12/18 | 65 | 476 |  |
| 8 | watchlist-tap-1 | 9 |  |  |  | 487 | not found: {"label":"Compare"} |
| 9 | watchlist | 10 |  |  |  | 477 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 10 |  | 14/28 | 85 | 492 |  |
| 11 | research-policy-path-tap-1 | 10 |  |  |  | 483 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 10 |  |  |  | 483 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 10 |  |  |  | 483 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 10 |  | 15/26 | 73 | 501 |  |
| 15 | product-disclosures | 695 |  |  |  | 489 |  |
| 16 | published-savings-open | 11 |  | 18/28 | 101 | 509 |  |
| 17 | published-savings | 11 |  |  |  | 503 |  |
| 18 | published-td-open | 11 |  | 14/21 | 69 | 513 |  |
| 19 | published-td | 11 |  |  |  | 508 |  |
| 20 | save-alert-open | 11 |  | 19/28 | 97 | 517 |  |
| 21 | save-alert-tap-contains | 12 |  |  |  | 508 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 10 |  |  |  | 507 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 11 |  | 15/25 | 65 | 511 |  |
| 24 | filtered-lender-mortgages | 677 |  |  |  | 509 |  |
| 25 | projections-open | 12 |  | 17/31 | 101 | 519 |  |
| 26 | projections | 687 |  |  |  | 508 |  |
| 27 | product-facts-open | 12 |  | 16/25 | 81 | 523 |  |
| 28 | product-facts | 683 |  |  |  | 517 |  |
| 29 | rba-open | 11 |  | 9/15 | 105 | 540 |  |
| 30 | rba | 12 |  |  |  | 530 |  |
| 31 | market-open | 10 |  | 11/19 | 69 | 538 |  |
| 32 | market | 9 |  |  |  | 529 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 10 |  | 14/22 | 73 | 535 |  |
| 34 | rba-response | 11 |  |  |  | 528 |  |
| 35 | bank-behaviour-open | 10 |  | 21/32 | 81 | 547 |  |
| 36 | bank-behaviour | 11 |  |  |  | 541 |  |
| 37 | settings-open | 10 |  | 12/24 | 65 | 547 |  |
| 38 | settings | 2683 |  |  |  | 544 |  |
| 39 | debug-log-open | 10 |  | 15/24 | 73 | 550 |  |
| 40 | debug-log-tap-1 | 10 |  |  |  | 551 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 11 |  |  |  | 551 | not found: {"label":"Debug log"} |
| 42 | debug-log | 13 |  |  |  | 551 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 10 |  | 15/22 | 93 | 555 |  |
| 44 | profile-tap-id | 11 |  |  |  | 555 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2689 |  |  |  | 553 |  |
| 46 | profile | 9 |  |  |  | 554 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 10 |  | 17/25 | 73 | 570 |  |
| 48 | product-history | 11 |  |  |  | 565 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 12 |  | 177/237 | 97 | 698 |  |
| 50 | bank-history | 69 |  | 376/502 | 97 | 674 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 10 |  | 33/46 | 81 | 609 |  |
| 52 | mortgage-history-tap-1 | 10 |  |  |  | 612 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 10 |  |  |  | 590 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 04:19:29.042 E/australianrates( 5158): Not starting debugger since process cannot load the jdwp agent.
```
