# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.5 s loading capture window · loading samples at least 17.5 s apart
- #57 mortgage-history-tap-1: 18.9 s loading capture window · loading samples at least 13.2 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 8

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9242 |  | 36/59 | 150 | 619 | 4 errors; start 2542ms |
| 2 | browse-open | 24 |  | 15/26 | 85 | 668 | boot js-start 67098, layout-mounted 67679, cache-read 67772, hydrated 67912, splash-hide 67912, manifest 69182, resolved 69222, core-fetched 71458, core-saved 71802, browse-ready 71859, market-core 71969, details-start 77461, rows-prepared 86099, search-index-idle 86099, detail-filters-idle 86099, leading-requested 86099, last-intent 86099, last-pricing 86381, leading-scoped 87609, leading-page 87609, pricing-ready 91003, last-rows 91003, rates-ready 93409, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4067, filter-runs 2, filter-rows 36323, filter-yields 24, filter-ms 1239, sort-runs 1, sort-rows 1997, sort-yields 6, sort-ms 965 |
| 3 | browse | 28 |  |  |  | 682 |  |
| 4 | browse-changelog-list | 17 |  |  |  | 678 |  |
| 5 | browse-changelog-target | 14 |  |  |  | 684 |  |
| 6 | browse-changelog-close | 15 |  | 2/3 | 81 | 847 |  |
| 7 | save-alert-open | 19 |  |  |  | 581 |  |
| 8 | save-alert-tap-contains | 39 |  | 13/16 | 105 | 658 |  |
| 9 | save-alert | 18 |  | 2/2 | 150 | 707 |  |
| 10 | save-alert-dismiss-alert | 38 |  | 1/1 | 150 | 718 |  |
| 11 | watchlist-seed-open | 14 |  | 1/1 | 16 | 737 |  |
| 12 | watchlist-seed-2 | 40 |  | 0/1 | 11 | 711 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 736 |  |
| 14 | watchlist-open | 12 |  | 10/20 | 81 | 715 |  |
| 15 | watchlist-tap-1 | 37 |  | 0/1 | 13 | 717 |  |
| 16 | watchlist | 15 |  |  |  | 700 |  |
| 17 | research-policy-path-open | 12 |  | 14/28 | 65 | 712 |  |
| 18 | research-policy-path-tap-1 | 36 |  | 20/40 | 65 | 747 |  |
| 19 | research-policy-path-tap-2 | 35 |  | 1/1 | 16 | 721 |  |
| 20 | research-policy-path | 17 |  |  |  | 719 |  |
| 21 | product-disclosures-open | 9623 |  | 33/59 | 109 | 564 | 20 errors |
| 22 | product-disclosures | 721 |  | 14/25 | 81 | 522 |  |
| 23 | published-td-open | 16 |  | 16/28 | 150 | 545 |  |
| 24 | published-td | 17 |  |  |  | 545 |  |
| 25 | savings-bands-open | 7675 |  | 22/29 | 250 | 497 | 1 errors |
| 26 | savings-bands | 18 |  |  |  | 498 |  |
| 27 | projections-open | 94 |  | 19/26 | 300 | 228 | 1 errors |
| 28 | projections-scroll | 755 |  | 27/53 | 65 | 183 |  |
| 29 | projections | 19 |  |  |  | 280 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 9264 |  | 27/44 | 129 | 578 | 20 errors |
| 31 | product-facts | 758 |  | 34/54 | 65 | 520 |  |
| 32 | rba-open | 17 |  | 15/23 | 89 | 551 |  |
| 33 | rba | 19 |  |  |  | 551 |  |
| 34 | market-open | 14 |  | 18/37 | 73 | 391 |  |
| 35 | market | 20 |  |  |  | 516 |  |
| 36 | rba-response-open | 13 |  | 16/24 | 105 | 470 |  |
| 37 | rba-response | 17 |  |  |  | 455 |  |
| 38 | bank-behaviour-open | 13 |  | 20/29 | 133 | 473 |  |
| 39 | bank-behaviour | 14 |  |  |  | 471 |  |
| 40 | settings-open | 2433 |  | 16/27 | 61 | 486 |  |
| 41 | settings | 3007 |  | 56/95 | 73 | 482 |  |
| 42 | settings-changelog-list | 12 |  | 115/250 | 57 | 487 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 485 |  |
| 44 | settings-changelog-close | 12 |  |  |  | 486 |  |
| 45 | td-after-scroll-open | 12 |  | 20/36 | 97 | 553 | boot js-start 459139, layout-mounted 459318, hydrated 459318, splash-hide 459318, cache-read 461135, core-ready 461154, market-core 510037, details-cache-read 530284, suitability-built 530285, rows-prepared 679908, search-index-idle 679908, detail-filters-idle 679908, leading-requested 679908, last-intent 679908, pricing-ready 680502, last-rows 680502, rates-ready 680888, pricing-starts 1, filter-runs 1, filter-rows 5636, filter-yields 7, filter-ms 149, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 31 |
| 46 | td-after-scroll-scroll | 756 |  | 31/53 | 73 | 549 |  |
| 47 | td-after-scroll | 14 |  |  |  | 546 |  |
| 48 | profile-open | 12 |  | 14/26 | 48 | 552 |  |
| 49 | profile-tap-id | 29 |  | 14/19 | 150 | 553 |  |
| 50 | profile-scroll | 2732 |  |  |  | 553 |  |
| 51 | profile | 12 |  |  |  | 552 |  |
| 52 | product-history-open | 7338 |  | 19/28 | 250 | 585 | 1 errors |
| 53 | product-history | 14 |  |  |  | 525 |  |
| 54 | bank-history-open | 21701 |  | 13/23 | 200 | 397 | no settle |
| 55 | bank-history | 8736 |  | 3/5 | 48 | 445 | timeout waiting for {"label":"Move detail"}; 3 errors |
| 56 | mortgage-history-open | 7652 |  | 26/41 | 150 | 457 | 1 errors |
| 57 | mortgage-history-tap-1 | 21091 |  | 185/344 | 65 | 426 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 13 |  |  |  | 421 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 14 |  | 21/34 | 77 | 563 | boot js-start 841928, layout-mounted 842119, hydrated 842119, splash-hide 842119, cache-read 844071, core-ready 844108, manifest 847713, resolved 847857, details-cache-read 916255, suitability-built 916255, post-refresh-wait 916401, rows-prepared 939841, search-index-idle 939841, detail-filters-idle 939841, leading-requested 939841, last-intent 939841, pricing-ready 940312, last-rows 940312, rates-ready 940818, pricing-starts 1, filter-runs 1, filter-rows 1927, filter-yields 1, filter-ms 97, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 21 |
| 60 | unlisted-savings-filter-tap-1 | 2195 |  | 16/17 | 150 | 558 |  |
| 61 | unlisted-savings-filter-tap-2 | 30 |  | 2/2 | 32 | 557 |  |
| 62 | unlisted-savings-filter | 13 |  |  |  | 553 |  |

## Errors

### 1 cold start
```
12-25 13:58:15.409 E/australianrates( 4786): Not starting debugger since process cannot load the jdwp agent.
12-25 13:58:16.538 E/unknown:SurfaceMountingManager( 4786): Stopping surface [1]
12-25 13:58:16.540 E/unknown:IntBufferBatchMountItem( 4786): Skipping batch of MountItems; was stopped [1].
12-25 13:58:16.632 E/unknown:SurfaceMountingManager( 4786): Surface [1] was stopped on SurfaceMountingManager.
```

### 21 product-disclosures-open
```
12-25 14:02:38.425 E/australianrates( 9283): Not starting debugger since process cannot load the jdwp agent.
12-25 14:02:44.231 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:02:45.075 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:02:46.334 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:02:46.487 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 14:02:47.263 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 14:02:48.571 E/ReactNativeJS( 9283): [AR error] store: refresh failed: asset HTTP 502
12-25 14:02:48.571 W/ReactNativeJS( 9283): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 25 savings-bands-open
```
12-25 14:03:34.366 E/australianrates(10026): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 14:04:05.124 E/australianrates(10579): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 14:04:48.153 E/australianrates(11168): Not starting debugger since process cannot load the jdwp agent.
12-25 14:04:53.462 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:04:54.202 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:04:55.393 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:04:55.528 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 14:04:56.072 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 14:04:57.523 W/ReactNativeJS(11168): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 14:04:57.526 E/ReactNativeJS(11168): [AR error] store: refresh failed: asset HTTP 502
```

### 52 product-history-open
```
12-25 14:09:47.140 E/australianrates(14806): Not starting debugger since process cannot load the jdwp agent.
```

### 55 bank-history
```
12-25 14:10:58.678 W/ReactNativeJS(14806): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:10:59.416 W/ReactNativeJS(14806): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 14:11:00.740 W/ReactNativeJS(14806): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
```

### 56 mortgage-history-open
```
12-25 14:11:11.054 E/australianrates(15787): Not starting debugger since process cannot load the jdwp agent.
```
