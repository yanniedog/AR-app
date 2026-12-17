# App explorer: 1.0.560 (616)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 16256 |  | 40/72 | 150 | 494 | 1 errors; start 1880ms |
| 2 | browse-open | 4586 |  | 14/23 | 101 | 520 |  |
| 3 | browse | 2554 |  | 2/2 | 32 | 596 | boot js-start 63425, layout-mounted 63837, cache-read 63899, hydrated 64046, splash-hide 64046, manifest 64968, resolved 65038, core-fetched 67549, core-saved 68030, market-core 68107, details-start 68429, details-fetched 76846, suitability-built 78208, details-saved 78274, post-refresh-wait 82863, refresh-done 83648, rows-prepared 93493, search-index-idle 93493, detail-filters-idle 93493, leading-requested 93493, last-intent 93493, last-pricing 93634, leading-scoped 94625, leading-page 94625, pricing-ready 106623, last-rows 106623, rates-ready 106835, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 783, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12732, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 83, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 4 | save-alert-open | 11 |  |  |  | 621 |  |
| 5 | save-alert-tap-contains | 37 |  | 12/18 | 85 | 626 |  |
| 6 | save-alert | 11 |  |  |  | 617 |  |
| 7 | save-alert-dismiss-alert | 32 |  | 2/2 | 105 | 617 |  |
| 8 | watchlist-seed-open | 22 |  | 1/1 | 15 | 620 |  |
| 9 | watchlist-seed-2 | 24 |  | 1/1 | 16 | 621 |  |
| 10 | watchlist-seed-2-dismiss-alert | 9 |  |  |  | 620 |  |
| 11 | watchlist-open | 11 |  | 8/22 | 48 | 628 |  |
| 12 | watchlist-tap-1 | 29 |  | 2/2 | 16 | 627 |  |
| 13 | watchlist | 13 |  |  |  | 628 |  |
| 14 | research-policy-path-open | 11 |  | 12/30 | 57 | 642 |  |
| 15 | research-policy-path-tap-1 | 6499 |  | 20/46 | 57 | 666 |  |
| 16 | research-policy-path-tap-2 | 30 |  | 1/1 | 16 | 656 |  |
| 17 | research-policy-path | 12 |  |  |  | 650 |  |
| 18 | product-disclosures-open | 4712 |  | 20/46 | 150 | 315 | 1 errors |
| 19 | product-disclosures | 938 |  | 15/70 | 48 | 309 |  |
| 20 | published-savings-open | 10 |  | 13/29 | 109 | 473 |  |
| 21 | published-savings | 14 |  |  |  | 479 |  |
| 22 | published-td-open | 11 |  | 9/24 | 48 | 479 |  |
| 23 | published-td | 16 |  |  |  | 476 |  |
| 24 | filtered-lender-mortgages-open | 14 |  | 9/24 | 65 | 493 |  |
| 25 | filtered-lender-mortgages | 706 |  | 10/30 | 42 | 487 |  |
| 26 | projections-open | 63 |  | 14/27 | 300 | 238 | 2 errors |
| 27 | projections-scroll | 709 |  | 20/62 | 57 | 188 |  |
| 28 | projections | 15 |  |  |  | 280 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 5679 |  | 15/28 | 300 | 341 | 1 errors |
| 30 | product-facts | 1014 |  | 22/63 | 57 | 334 |  |
| 31 | rba-open | 12 |  | 9/24 | 65 | 429 |  |
| 32 | rba | 14 |  |  |  | 420 |  |
| 33 | market-open | 21 |  | 17/39 | 61 | 445 |  |
| 34 | market | 14 |  |  |  | 444 |  |
| 35 | rba-response-open | 13 |  | 16/35 | 93 | 455 |  |
| 36 | rba-response | 14 |  |  |  | 460 |  |
| 37 | bank-behaviour-open | 13 |  | 16/31 | 129 | 473 |  |
| 38 | bank-behaviour | 15 |  |  |  | 468 |  |
| 39 | settings-open | 13 |  | 11/27 | 65 | 480 |  |
| 40 | settings | 2867 |  | 42/106 | 65 | 477 |  |
| 41 | debug-log-open | 13 |  | 11/27 | 53 | 485 |  |
| 42 | debug-log-tap-1 | 35 |  | 11/32 | 44 | 483 |  |
| 43 | debug-log-tap-2 | 41 |  | 12/25 | 65 | 489 |  |
| 44 | debug-log | 13 |  |  |  | 488 |  |
| 45 | profile-open | 12 |  | 9/25 | 38 | 493 |  |
| 46 | profile-tap-id | 32 |  | 14/19 | 97 | 494 |  |
| 47 | profile-scroll | 2729 |  |  |  | 494 |  |
| 48 | profile | 14 |  |  |  | 494 |  |
| 49 | product-history-open | 3471 |  | 16/31 | 300 | 352 | 1 errors |
| 50 | product-history | 15 |  |  |  | 333 |  |
| 51 | bank-history-open | 4319 |  | 18/34 | 101 | 533 |  |
| 52 | bank-history | 12 |  |  |  | 538 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7221 |  | 23/47 | 113 | 356 | 1 errors |
| 54 | mortgage-history-tap-1 | 31 |  | 182/428 | 61 | 552 |  |
| 55 | mortgage-history | 12 |  |  |  | 532 |  |

## Errors

### 1 cold start
```
12-17 03:24:02.478 E/australianrates( 5259): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 03:27:03.357 E/australianrates( 9054): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 03:28:19.757 E/australianrates(10150): Not starting debugger since process cannot load the jdwp agent.
12-17 03:28:20.897 E/unknown:StateWrapperImpl(10150): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-17 03:28:55.995 E/australianrates(10708): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 03:31:56.427 E/australianrates(13561): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 03:32:51.483 E/australianrates(14272): Not starting debugger since process cannot load the jdwp agent.
```
