# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15546 |  | 63/85 | 150 | 324 | 5 errors; start 2120ms |
| 2 | browse-open | 26 |  | 22/30 | 121 | 460 | boot js-start 63742, layout-mounted 64023, cache-read 64123, hydrated 64409, splash-hide 64409, manifest 65600, resolved 65931, core-fetched 68102, core-saved 68392, details-start 68584, details-fetched 72981, suitability-built 75493, post-refresh-wait 77963, rows-prepared 85680, search-index-idle 85680, detail-filters-idle 85680, leading-requested 85680, last-intent 85680, last-pricing 85919, leading-scoped 86987, leading-page 86987, pricing-ready 95428, last-rows 95428, details-saved 95772, rates-ready 96077, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 146, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8933, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 319, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 62 |
| 3 | browse | 27 |  |  |  | 406 |  |
| 4 | watchlist-seed-open | 39 |  |  |  | 463 |  |
| 5 | watchlist-seed-1 | 47 |  | 11/17 | 65 | 468 |  |
| 6 | watchlist-seed-2 | 14 |  |  |  | 452 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 13 |  | 12/16 | 77 | 464 |  |
| 8 | watchlist-tap-1 | 13 |  |  |  | 472 | not found: {"label":"Compare"} |
| 9 | watchlist | 13 |  |  |  | 470 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 14 |  | 19/26 | 117 | 490 |  |
| 11 | research-policy-path-tap-1 | 13 |  |  |  | 485 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 13 |  |  |  | 485 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 13 |  |  |  | 485 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 14 |  | 16/22 | 81 | 509 |  |
| 15 | product-disclosures | 684 |  |  |  | 499 |  |
| 16 | published-savings-open | 13 |  | 20/24 | 117 | 523 |  |
| 17 | published-savings | 15 |  |  |  | 517 |  |
| 18 | published-td-open | 14 |  | 16/21 | 65 | 530 |  |
| 19 | published-td | 15 |  |  |  | 525 |  |
| 20 | save-alert-open | 14 |  | 20/26 | 125 | 518 |  |
| 21 | save-alert-tap-contains | 13 |  |  |  | 509 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 14 |  |  |  | 508 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 13 |  | 16/20 | 81 | 513 |  |
| 24 | filtered-lender-mortgages | 685 |  |  |  | 510 |  |
| 25 | projections-open | 13 |  | 16/26 | 93 | 520 |  |
| 26 | projections | 696 |  |  |  | 510 |  |
| 27 | product-facts-open | 13 |  | 15/24 | 101 | 524 |  |
| 28 | product-facts | 690 |  |  |  | 516 |  |
| 29 | rba-open | 14 |  | 13/16 | 97 | 540 |  |
| 30 | rba | 15 |  |  |  | 529 |  |
| 31 | market-open | 14 |  | 11/18 | 81 | 535 |  |
| 32 | market | 14 |  |  |  | 523 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 13 |  | 15/22 | 97 | 531 |  |
| 34 | rba-response | 14 |  |  |  | 526 |  |
| 35 | bank-behaviour-open | 14 |  | 22/27 | 109 | 544 |  |
| 36 | bank-behaviour | 14 |  |  |  | 538 |  |
| 37 | settings-open | 13 |  | 17/21 | 85 | 545 |  |
| 38 | settings | 2737 |  |  |  | 542 |  |
| 39 | debug-log-open | 13 |  | 14/21 | 85 | 549 |  |
| 40 | debug-log-tap-1 | 12 |  |  |  | 550 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 13 |  |  |  | 548 | not found: {"label":"Debug log"} |
| 42 | debug-log | 13 |  |  |  | 548 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 13 |  | 13/20 | 81 | 555 |  |
| 44 | profile-tap-id | 12 |  |  |  | 552 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2737 |  |  |  | 551 |  |
| 46 | profile | 13 |  |  |  | 553 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 13 |  | 17/24 | 93 | 568 |  |
| 48 | product-history | 13 |  |  |  | 562 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 13 |  | 201/232 | 121 | 688 |  |
| 50 | bank-history | 97 |  | 369/451 | 117 | 629 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 13 |  | 38/48 | 89 | 606 |  |
| 52 | mortgage-history-tap-1 | 12 |  |  |  | 602 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 13 |  |  |  | 596 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-12 11:59:20.347 E/australianrates( 4749): Not starting debugger since process cannot load the jdwp agent.
12-12 11:59:31.894 E/unknown:SurfaceMountingManager( 4749): Stopping surface [1]
12-12 11:59:31.902 E/unknown:IntBufferBatchMountItem( 4749): Skipping batch of MountItems; was stopped [1].
12-12 11:59:31.976 E/unknown:IntBufferBatchMountItem( 4749): Skipping batch of MountItems; was stopped [1].
12-12 11:59:31.976 E/unknown:SurfaceMountingManager( 4749): Surface [1] was stopped on SurfaceMountingManager.
```
