# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15107 |  | 42/54 | 350 | 338 | 3 errors; start 3022ms |
| 2 | browse-open | 33 |  | 15/24 | 250 | 387 |  |
| 3 | browse | 51 |  |  |  | 424 |  |
| 4 | watchlist-seed-open | 35 |  | 2/2 | 32 | 462 | boot js-start 80789, layout-mounted 81346, cache-read 81564, hydrated 81919, splash-hide 81919, manifest 82853, resolved 83889, core-fetched 86500, core-saved 87061, details-start 87242, details-fetched 93951, suitability-built 95399, post-refresh-wait 97562, rows-prepared 105754, search-index-idle 105754, detail-filters-idle 105754, leading-requested 105754, last-intent 105754, last-pricing 105994, leading-scoped 107484, leading-page 107484, details-saved 115749, refresh-done 128167, pricing-ready 128533, last-rows 128533, rates-ready 129394, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 12, pricing-yields 229, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21888, filter-runs 2, filter-rows 37601, filter-yields 20, filter-ms 437, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 81 |
| 5 | watchlist-seed-1 | 131 |  | 12/14 | 150 | 399 |  |
| 6 | watchlist-seed-2 | 14 |  |  |  | 463 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 14 |  | 12/16 | 109 | 461 |  |
| 8 | watchlist-tap-1 | 14 |  |  |  | 482 | not found: {"label":"Compare"} |
| 9 | watchlist | 14 |  |  |  | 480 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 15 |  | 16/24 | 129 | 497 |  |
| 11 | research-policy-path-tap-1 | 14 |  |  |  | 490 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 15 |  |  |  | 490 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 15 |  |  |  | 490 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 14 |  | 15/19 | 133 | 514 |  |
| 15 | product-disclosures | 695 |  |  |  | 498 |  |
| 16 | published-savings-open | 15 |  | 19/22 | 129 | 515 |  |
| 17 | published-savings | 15 |  |  |  | 509 |  |
| 18 | published-td-open | 16 |  | 15/20 | 73 | 517 |  |
| 19 | published-td | 15 |  |  |  | 513 |  |
| 20 | save-alert-open | 14 |  | 16/21 | 150 | 519 |  |
| 21 | save-alert-tap-contains | 14 |  |  |  | 510 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 15 |  |  |  | 511 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 15 |  | 14/18 | 113 | 515 |  |
| 24 | filtered-lender-mortgages | 697 |  |  |  | 513 |  |
| 25 | projections-open | 16 |  | 22/24 | 133 | 522 |  |
| 26 | projections | 690 |  |  |  | 514 |  |
| 27 | product-facts-open | 15 |  | 17/21 | 101 | 528 |  |
| 28 | product-facts | 691 |  |  |  | 523 |  |
| 29 | rba-open | 17 |  | 14/19 | 129 | 544 |  |
| 30 | rba | 16 |  |  |  | 536 |  |
| 31 | market-open | 15 |  | 11/17 | 89 | 545 |  |
| 32 | market | 15 |  |  |  | 535 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 15 |  | 24/29 | 129 | 542 |  |
| 34 | rba-response | 16 |  |  |  | 535 |  |
| 35 | bank-behaviour-open | 15 |  | 25/28 | 109 | 552 |  |
| 36 | bank-behaviour | 15 |  |  |  | 545 |  |
| 37 | settings-open | 15 |  | 19/23 | 113 | 553 |  |
| 38 | settings | 2746 |  |  |  | 553 |  |
| 39 | debug-log-open | 15 |  | 17/19 | 129 | 559 |  |
| 40 | debug-log-tap-1 | 16 |  |  |  | 558 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 16 |  |  |  | 558 | not found: {"label":"Debug log"} |
| 42 | debug-log | 15 |  |  |  | 557 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 16 |  | 15/20 | 129 | 562 |  |
| 44 | profile-tap-id | 17 |  |  |  | 561 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2742 |  |  |  | 559 |  |
| 46 | profile | 17 |  |  |  | 560 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 15 |  | 18/22 | 117 | 576 |  |
| 48 | product-history | 16 |  |  |  | 571 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 24 |  | 152/168 | 129 | 644 |  |
| 50 | bank-history | 106 |  | 356/397 | 150 | 654 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 15 |  | 38/45 | 109 | 647 |  |
| 52 | mortgage-history-tap-1 | 15 |  |  |  | 610 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 16 |  |  |  | 605 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 09:47:45.431 E/australianrates( 4998): Not starting debugger since process cannot load the jdwp agent.
12-12 09:47:53.106 W/ReactNativeJS( 4998): [AR warn] degrade: fetch.httpError status=503 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-2026-12-11-r000001/bank-history-2026-12-11-855245… ctx=download
12-12 09:47:53.110 W/ReactNativeJS( 4998): [AR warn] degrade: fetch.httpError status=503 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-2026-12-11-r000001/details-2026-12-11-24bb0dd7323… ctx=download
```
