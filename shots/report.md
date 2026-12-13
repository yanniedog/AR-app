# App explorer: 1.0.537 (593)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 17 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17198 |  | 73/88 | 250 | 424 | 4 errors; start 3614ms |
| 2 | browse-open | 33 |  | 17/26 | 109 | 405 |  |
| 3 | browse | 4951 |  | 2/2 | 48 | 478 | boot js-start 73955, layout-mounted 74399, cache-read 74659, hydrated 75025, splash-hide 75025, manifest 75645, resolved 76802, core-fetched 80160, core-saved 80638, details-start 81160, details-fetched 86439, suitability-built 88408, post-refresh-wait 93945, rows-prepared 103782, search-index-idle 103782, detail-filters-idle 103782, leading-requested 103782, last-intent 103782, last-pricing 104549, leading-scoped 107528, leading-page 107528, details-saved 108621, refresh-done 116855, pricing-ready 119952, last-rows 119952, rates-ready 120620, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 209, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14557, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 217, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 56 |
| 4 | watchlist-seed-open | 23 |  |  |  | 441 |  |
| 5 | watchlist-seed-1 | 102 |  |  |  | 453 |  |
| 6 | watchlist-seed-2 | 86 |  | 14/15 | 117 | 457 |  |
| 7 | watchlist-open | 14 |  | 3/3 | 34 | 456 |  |
| 8 | watchlist-tap-1 | 13 |  |  |  | 464 | not found: {"label":"Compare"} |
| 9 | watchlist | 15 |  |  |  | 465 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 14 |  | 17/22 | 93 | 484 |  |
| 11 | research-policy-path-tap-1 | 14 |  |  |  | 496 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 17 |  |  |  | 485 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 15 |  |  |  | 485 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 14 |  | 13/21 | 121 | 509 |  |
| 15 | product-disclosures | 702 |  |  |  | 497 |  |
| 16 | published-savings-open | 14 |  | 17/24 | 121 | 518 |  |
| 17 | published-savings | 15 |  |  |  | 513 |  |
| 18 | published-td-open | 21 |  | 16/20 | 81 | 524 |  |
| 19 | published-td | 14 |  |  |  | 521 |  |
| 20 | save-alert-open | 14 |  | 18/24 | 150 | 532 |  |
| 21 | save-alert-tap-contains | 14 |  |  |  | 522 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 14 |  |  |  | 522 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 15 |  | 17/23 | 101 | 535 |  |
| 24 | filtered-lender-mortgages | 694 |  |  |  | 533 |  |
| 25 | projections-open | 14 |  | 24/31 | 105 | 530 |  |
| 26 | projections | 698 |  |  |  | 521 |  |
| 27 | product-facts-open | 14 |  | 17/22 | 117 | 533 |  |
| 28 | product-facts | 703 |  |  |  | 526 |  |
| 29 | rba-open | 15 |  | 15/18 | 150 | 544 |  |
| 30 | rba | 15 |  |  |  | 537 |  |
| 31 | market-open | 14 |  | 12/16 | 101 | 542 |  |
| 32 | market | 15 |  |  |  | 531 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 16 |  | 18/23 | 109 | 538 |  |
| 34 | rba-response | 17 |  |  |  | 533 |  |
| 35 | bank-behaviour-open | 14 |  | 27/30 | 113 | 550 |  |
| 36 | bank-behaviour | 15 |  |  |  | 545 |  |
| 37 | settings-open | 14 |  | 17/19 | 109 | 550 |  |
| 38 | settings | 2741 |  |  |  | 547 |  |
| 39 | debug-log-open | 15 |  | 15/20 | 89 | 565 |  |
| 40 | debug-log-tap-1 | 14 |  |  |  | 557 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 13 |  |  |  | 555 | not found: {"label":"Debug log"} |
| 42 | debug-log | 14 |  |  |  | 556 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 14 |  | 18/24 | 121 | 559 |  |
| 44 | profile-tap-id | 14 |  |  |  | 559 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2738 |  |  |  | 557 |  |
| 46 | profile | 14 |  |  |  | 557 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 14 |  | 18/21 | 97 | 573 |  |
| 48 | product-history | 15 |  |  |  | 568 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 14 |  | 169/191 | 133 | 657 |  |
| 50 | bank-history | 80 |  | 354/404 | 133 | 637 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 15 |  | 35/41 | 101 | 648 |  |
| 52 | mortgage-history-tap-1 | 14 |  |  |  | 621 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 13 |  |  |  | 609 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-13 22:25:26.307 E/australianrates( 4710): Not starting debugger since process cannot load the jdwp agent.
12-13 22:25:45.366 E/unknown:SurfaceMountingManager( 4710): Stopping surface [1]
12-13 22:25:45.368 E/unknown:SurfaceMountingManager( 4710): Surface [1] was stopped on SurfaceMountingManager.
12-13 22:25:45.426 E/unknown:IntBufferBatchMountItem( 4710): Skipping batch of MountItems; was stopped [1].
```
