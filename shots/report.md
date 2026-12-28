# App explorer: 1.0.604 (660)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.6 s loading capture window · loading samples at least 17.6 s apart
- #57 mortgage-history-tap-1: 19.0 s loading capture window · loading samples at least 13.3 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode script | 65 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9700 |  | 38/54 | 125 | 604 | 1 errors; start 2438ms |
| 2 | browse-open | 26 |  | 19/23 | 121 | 657 | boot js-start 69772, layout-mounted 70056, cache-read 70148, hydrated 70313, splash-hide 70313, manifest 71742, resolved 71766, core-fetched 74356, core-saved 74679, browse-ready 74703, market-core 74760, details-start 79830, rows-prepared 89587, search-index-idle 89587, detail-filters-idle 89587, leading-requested 89587, last-intent 89587, last-pricing 89938, leading-scoped 91168, leading-page 91168, pricing-ready 94698, last-rows 94698, rates-ready 96750, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4083, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1281, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 576 |
| 3 | browse | 27 |  |  |  | 672 |  |
| 4 | browse-changelog-list | 17 |  |  |  | 670 |  |
| 5 | browse-changelog-target | 13 |  |  |  | 676 |  |
| 6 | browse-changelog-close | 14 |  | 2/3 | 81 | 806 |  |
| 7 | save-alert-open | 15 |  |  |  | 619 |  |
| 8 | save-alert-tap-contains | 85 |  | 11/17 | 109 | 636 |  |
| 9 | save-alert | 18 |  |  |  | 652 |  |
| 10 | save-alert-dismiss-alert | 38 |  | 4/4 | 150 | 746 |  |
| 11 | watchlist-seed-open | 14 |  | 1/1 | 16 | 739 |  |
| 12 | watchlist-seed-2 | 35 |  | 1/1 | 16 | 752 |  |
| 13 | watchlist-seed-2-dismiss-alert | 15 |  |  |  | 732 |  |
| 14 | watchlist-open | 13 |  | 11/20 | 77 | 753 |  |
| 15 | watchlist-tap-1 | 38 |  | 0/1 | 13 | 756 |  |
| 16 | watchlist | 14 |  |  |  | 739 |  |
| 17 | research-policy-path-open | 14 |  | 16/28 | 65 | 754 |  |
| 18 | research-policy-path-tap-1 | 2290 |  | 25/41 | 61 | 790 |  |
| 19 | research-policy-path-tap-2 | 34 |  | 1/1 | 16 | 763 |  |
| 20 | research-policy-path | 14 |  |  |  | 761 |  |
| 21 | product-disclosures-open | 10432 |  | 38/54 | 150 | 554 | 20 errors |
| 22 | product-disclosures | 778 |  | 30/55 | 65 | 519 |  |
| 23 | published-td-open | 18 |  | 23/33 | 133 | 542 |  |
| 24 | published-td | 15 |  |  |  | 542 |  |
| 25 | savings-bands-open | 7508 |  | 20/26 | 250 | 579 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 519 |  |
| 27 | projections-open | 47 |  | 17/28 | 350 | 226 | 2 errors |
| 28 | projections-scroll | 737 |  | 27/51 | 73 | 180 |  |
| 29 | projections | 14 |  |  |  | 289 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 64 |  | 18/29 | 250 | 577 | 1 errors |
| 31 | product-facts | 761 |  | 29/54 | 61 | 517 |  |
| 32 | rba-open | 17 |  | 15/23 | 73 | 549 |  |
| 33 | rba | 15 |  |  |  | 551 |  |
| 34 | market-open | 14 |  | 22/42 | 69 | 392 |  |
| 35 | market | 17 |  |  |  | 391 |  |
| 36 | rba-response-open | 13 |  | 14/23 | 150 | 393 |  |
| 37 | rba-response | 15 |  |  |  | 456 |  |
| 38 | bank-behaviour-open | 12 |  | 17/28 | 150 | 474 |  |
| 39 | bank-behaviour | 14 |  |  |  | 467 |  |
| 40 | settings-open | 13 |  | 14/26 | 69 | 489 |  |
| 41 | settings | 2913 |  | 50/95 | 69 | 484 |  |
| 42 | settings-changelog-list | 16 |  | 121/253 | 57 | 488 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 486 |  |
| 44 | settings-changelog-close | 12 |  |  |  | 486 |  |
| 45 | td-after-scroll-open | 13 |  | 25/36 | 101 | 537 | boot js-start 464136, layout-mounted 464312, hydrated 464312, splash-hide 464312, cache-read 465923, core-ready 465943, manifest 469737, resolved 469750, market-core 508050, details-cache-read 534690, suitability-built 534690, post-refresh-wait 534921, rows-prepared 675229, search-index-idle 675229, detail-filters-idle 675229, leading-requested 675229, last-intent 675229, pricing-ready 675839, last-rows 675839, rates-ready 676226, pricing-starts 1, filter-runs 1, filter-rows 5502, filter-yields 8, filter-ms 158, sort-runs 1, sort-rows 2655, sort-yields 6, sort-ms 35 |
| 46 | td-after-scroll-scroll | 765 |  | 32/51 | 77 | 547 |  |
| 47 | td-after-scroll | 13 |  |  |  | 546 |  |
| 48 | profile-open | 13 |  | 14/24 | 61 | 549 |  |
| 49 | profile-tap-id | 33 |  | 15/18 | 150 | 550 |  |
| 50 | profile-scroll | 2747 |  |  |  | 550 |  |
| 51 | profile | 13 |  |  |  | 550 |  |
| 52 | product-history-open | 106 |  | 20/26 | 200 | 563 | 1 errors |
| 53 | product-history | 15 |  |  |  | 520 |  |
| 54 | bank-history-open | 21813 |  | 20/28 | 150 | 570 | no settle |
| 55 | bank-history | 13229 |  | 4/4 | 65 | 441 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7484 |  | 30/48 | 97 | 454 | 1 errors |
| 57 | mortgage-history-tap-1 | 21228 |  | 178/338 | 65 | 426 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 12 |  |  |  | 422 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 12 |  | 21/35 | 133 | 557 | boot js-start 836298, layout-mounted 836476, hydrated 836476, splash-hide 836476, cache-read 838137, core-ready 838189, manifest 841603, resolved 841859, details-cache-read 910079, suitability-built 910080, post-refresh-wait 910239, rows-prepared 933818, search-index-idle 933818, detail-filters-idle 933818, leading-requested 933818, last-intent 933818, pricing-ready 934395, last-rows 934395, rates-ready 934774, pricing-starts 1, filter-runs 1, filter-rows 1910, filter-yields 1, filter-ms 83, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 9 |
| 60 | unlisted-savings-filter-tap-1 | 2220 |  | 15/15 | 200 | 559 |  |
| 61 | unlisted-savings-filter-tap-2 | 30 |  | 2/2 | 34 | 557 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 552 |  |
| 63 | settings-optional-reporting-open | 12 |  | 13/25 | 89 | 560 |  |
| 64 | settings-optional-reporting-tap-1 | 30 |  | 80/140 | 65 | 557 |  |
| 65 | settings-optional-reporting | 13 |  |  |  | 555 |  |

## Errors

### 1 cold start
```
12-28 18:04:26.536 E/australianrates( 4996): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-28 18:08:50.758 E/australianrates( 9512): Not starting debugger since process cannot load the jdwp agent.
12-28 18:08:56.560 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-28 18:08:57.173 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-28 18:08:58.019 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-28 18:08:58.160 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-28 18:08:58.837 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-28 18:09:00.034 E/ReactNativeJS( 9512): [AR error] store: refresh failed: asset HTTP 502
12-28 18:09:00.034 W/ReactNativeJS( 9512): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 25 savings-bands-open
```
12-28 18:09:46.975 E/australianrates(10237): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-28 18:10:18.481 E/australianrates(10756): Not starting debugger since process cannot load the jdwp agent.
12-28 18:10:19.644 E/unknown:StateWrapperImpl(10756): Race between StateWrapperImpl destruction and updateState
```

### 30 product-facts-open
```
12-28 18:11:01.662 E/australianrates(11317): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-28 18:15:50.532 E/australianrates(14907): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-28 18:17:13.840 E/australianrates(15854): Not starting debugger since process cannot load the jdwp agent.
```
