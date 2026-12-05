# App explorer: 1.0.480 (536)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 3

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 19069 |  | 56/81 | 200 | 523 | 6 errors; start 2526ms |
| 2 | browse-open | 194 |  |  |  | 491 |  |
| 3 | browse | 37 |  | 2/2 | 40 | 556 | boot js-start 80490, layout-mounted 80851, cache-read 80937, hydrated 81045, splash-hide 81191, manifest 82846, resolved 83917, core-fetched 85980, core-saved 86408, pricing-wait-suitability 86656, search-index-idle 86656, details-start 86844, details-fetched 90746, rows-prepared 95761, detail-filters-idle 95761, leading-requested 95761, last-pricing 95761, suitability-built 96300, post-refresh-wait 96543, leading-scoped 97641, leading-page 97641, pricing-ready 116839, last-rows 116839, rates-ready 118030, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 288, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20532, filter-runs 2, filter-rows 37686, filter-yields 18, filter-ms 906, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 113 |
| 4 | watchlist-seed-open | 165 |  |  |  | 725 |  |
| 5 | watchlist-seed-1 | 109 |  | 1/1 | 32 | 626 |  |
| 6 | watchlist-seed-2 | 98 |  |  |  | 537 |  |
| 7 | watchlist-open | 46 |  | 17/21 | 65 | 524 |  |
| 8 | watchlist-tap-1 | 41 |  | 2/2 | 23 | 526 |  |
| 9 | watchlist | 15 |  |  |  | 522 |  |
| 10 | research-policy-path-open | 55 |  | 17/27 | 117 | 542 |  |
| 11 | research-policy-path-tap-1 | 59 |  | 24/37 | 81 | 581 |  |
| 12 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 561 |  |
| 13 | research-policy-path | 15 |  |  |  | 564 |  |
| 14 | product-disclosures-open | 83 |  | 22/33 | 85 | 658 | 3 errors |
| 15 | product-disclosures-tap-1 | 43 |  | 99/143 | 89 | 676 |  |
| 16 | product-disclosures-tap-2 | 47 |  | 3/4 | 32 | 658 |  |
| 17 | product-disclosures-tap-3 | 43 |  | 27/41 | 85 | 654 |  |
| 18 | product-disclosures | 18 |  |  |  | 663 |  |
| 19 | trends-open | 48 |  | 22/36 | 93 | 671 |  |
| 20 | trends | 16 |  |  |  | 662 |  |
| 21 | search-open | 48 |  | 39/50 | 97 | 693 |  |
| 22 | search | 16 |  |  |  | 655 |  |
| 23 | bank-rates-open | 47 |  | 20/30 | 97 | 668 |  |
| 24 | bank-rates | 15 |  |  |  | 661 |  |
| 25 | compare-open | 51 |  | 12/16 | 113 | 662 |  |
| 26 | compare | 16 |  |  |  | 661 |  |
| 27 | audit-stall-timeout-open | 46 |  | 17/25 | 73 | 693 |  |
| 28 | audit-stall-timeout-tap-1 | 41 |  | 2/2 | 16 | 668 |  |
| 29 | audit-stall-timeout-tap-2 | 41 |  | 19/28 | 97 | 674 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 673 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 56 |  | 25/36 | 101 | 678 |  |
| 32 | projections | 16 |  |  |  | 676 |  |
| 33 | product-facts-open | 51 |  | 26/39 | 69 | 696 | 3 errors |
| 34 | product-facts-tap-1 | 46 |  | 71/111 | 85 | 719 |  |
| 35 | product-facts | 766 |  | 37/54 | 85 | 737 |  |
| 36 | rba-open | 2950 |  | 14/22 | 117 | 720 |  |
| 37 | rba | 17 |  |  |  | 708 |  |
| 38 | rba-scrolled-open | 53 |  | 3/4 | 32 | 710 |  |
| 39 | rba-scrolled | 2280 |  | 38/66 | 65 | 709 |  |
| 40 | rba-response-open | 47 |  | 18/32 | 65 | 719 |  |
| 41 | rba-response | 19 |  |  |  | 714 |  |
| 42 | settings-open | 58 |  | 20/28 | 89 | 723 |  |
| 43 | settings | 3038 |  | 64/88 | 77 | 720 |  |
| 44 | debug-log-open | 50 |  | 13/25 | 77 | 722 |  |
| 45 | debug-log-tap-1 | 52 |  | 2/2 | 16 | 722 |  |
| 46 | debug-log-tap-2 | 37 |  | 29/52 | 65 | 727 |  |
| 47 | debug-log | 16 |  |  |  | 726 |  |
| 48 | profile-open | 47 |  | 17/27 | 65 | 731 |  |
| 49 | profile-tap-id | 40 |  | 17/21 | 150 | 731 |  |
| 50 | profile | 16 |  |  |  | 730 |  |
| 51 | product-history-open | 59 |  | 26/34 | 133 | 765 |  |
| 52 | product-history | 32 |  | 1/2 | 16 | 751 |  |
| 53 | bank-history-open | 64 |  | 25/33 | 85 | 803 |  |
| 54 | bank-history | 15 |  | 9/12 | 32 | 793 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 61 |  | 35/47 | 73 | 823 |  |
| 56 | mortgage-history-scroll | 864 |  | 38/61 | 85 | 865 |  |
| 57 | mortgage-history | 16 |  | 2/2 | 16 | 827 |  |

## Errors

### 1 cold start
```
12-05 02:55:58.934 E/australianrates( 4926): Not starting debugger since process cannot load the jdwp agent.
12-05 02:56:01.348 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 02:56:02.164 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 02:56:09.934 E/unknown:SurfaceMountingManager( 4926): Stopping surface [1]
12-05 02:56:09.945 E/unknown:IntBufferBatchMountItem( 4926): Skipping batch of MountItems; was stopped [1].
12-05 02:56:09.968 E/unknown:SurfaceMountingManager( 4926): Surface [1] was stopped on SurfaceMountingManager.
```

### 14 product-disclosures-open
```
12-05 02:58:21.680 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 02:58:22.325 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 02:58:23.616 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 33 product-facts-open
```
12-05 03:01:20.800 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:01:22.392 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:01:23.554 W/ReactNativeJS( 4926): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```
