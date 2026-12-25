# App explorer: 1.0.599 (655)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 18.3 s loading capture window · loading samples at least 16.1 s apart
- #54 bank-history-open: 18.1 s loading capture window · loading samples at least 16.0 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 11269 |  | 43/62 | 150 | 625 | 1 errors; start 2790ms |
| 2 | browse-open | 30 |  | 18/25 | 93 | 666 | boot js-start 65718, layout-mounted 66340, cache-read 66489, hydrated 66733, splash-hide 66733, manifest 68102, resolved 68154, core-fetched 71731, core-saved 72342, browse-ready 72377, market-core 72540, details-start 78012, rows-prepared 87538, search-index-idle 87538, detail-filters-idle 87538, leading-requested 87538, last-intent 87538, last-pricing 87725, leading-scoped 91190, leading-page 91190, pricing-ready 92759, last-rows 92759, rates-ready 94972, pricing-starts 1, pricing-cand-ms 6, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4471, filter-runs 2, filter-rows 36323, filter-yields 30, filter-ms 1778, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 272 |
| 3 | browse | 44 |  |  |  | 680 |  |
| 4 | browse-changelog-list | 24 |  |  |  | 678 |  |
| 5 | browse-changelog-target | 36 |  |  |  | 656 |  |
| 6 | browse-changelog-close | 18 |  | 3/3 | 101 | 900 |  |
| 7 | save-alert-open | 32 |  |  |  | 642 |  |
| 8 | save-alert-tap-contains | 57 |  | 14/17 | 113 | 662 |  |
| 9 | save-alert | 17 |  |  |  | 777 |  |
| 10 | save-alert-dismiss-alert | 65 |  | 1/1 | 150 | 739 |  |
| 11 | watchlist-seed-open | 18 |  | 1/1 | 16 | 755 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 17 | 729 |  |
| 13 | watchlist-seed-2-dismiss-alert | 18 |  |  |  | 757 |  |
| 14 | watchlist-open | 17 |  | 11/21 | 61 | 726 |  |
| 15 | watchlist-tap-1 | 45 |  | 1/1 | 16 | 720 |  |
| 16 | watchlist | 19 |  |  |  | 718 |  |
| 17 | research-policy-path-open | 18 |  | 17/26 | 129 | 733 |  |
| 18 | research-policy-path-tap-1 | 2412 |  | 23/40 | 69 | 766 |  |
| 19 | research-policy-path-tap-2 | 45 |  | 0/1 | 13 | 741 |  |
| 20 | research-policy-path | 20 |  |  |  | 740 |  |
| 21 | product-disclosures-open | 105 |  | 29/41 | 150 | 510 | 1 errors |
| 22 | product-disclosures | 828 |  | 29/55 | 65 | 506 |  |
| 23 | published-td-open | 21 |  | 21/26 | 150 | 530 |  |
| 24 | published-td | 20 |  |  |  | 530 |  |
| 25 | savings-bands-open | 2968 |  | 21/25 | 300 | 503 | 1 errors |
| 26 | savings-bands | 24 |  |  |  | 504 |  |
| 27 | projections-open | 81 |  | 16/26 | 400 | 265 | 1 errors |
| 28 | projections-scroll | 764 |  | 28/51 | 73 | 222 |  |
| 29 | projections | 19 |  |  |  | 291 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7262 |  | 20/27 | 250 | 573 | 1 errors |
| 31 | product-facts | 870 |  | 29/54 | 65 | 529 |  |
| 32 | rba-open | 20 |  | 10/17 | 117 | 562 |  |
| 33 | rba | 22 |  |  |  | 564 |  |
| 34 | market-open | 39 |  | 28/42 | 73 | 588 |  |
| 35 | market | 20 |  | 11/17 | 61 | 451 |  |
| 36 | rba-response-open | 19 |  | 15/25 | 113 | 437 |  |
| 37 | rba-response | 19 |  |  |  | 439 |  |
| 38 | bank-behaviour-open | 16 |  | 15/23 | 101 | 468 |  |
| 39 | bank-behaviour | 23 |  |  |  | 462 |  |
| 40 | settings-open | 16 |  | 13/25 | 73 | 471 |  |
| 41 | settings | 3013 |  | 54/92 | 65 | 468 |  |
| 42 | settings-changelog-list | 15 |  | 124/240 | 61 | 472 |  |
| 43 | settings-changelog-target | 16 |  |  |  | 470 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 471 |  |
| 45 | td-after-scroll-open | 16 |  | 24/36 | 81 | 534 | boot js-start 475628, layout-mounted 475824, hydrated 476432, splash-hide 476432, cache-read 478058, core-ready 478079, manifest 481644, resolved 481662, market-core 526505, details-cache-read 539240, suitability-built 539241, post-refresh-wait 539280, rows-prepared 700478, search-index-idle 700478, detail-filters-idle 700478, leading-requested 700478, last-intent 700478, pricing-ready 701103, last-rows 701103, rates-ready 701553, pricing-starts 1, filter-runs 1, filter-rows 5636, filter-yields 6, filter-ms 122, sort-runs 1, sort-rows 2696, sort-yields 5, sort-ms 28 |
| 46 | td-after-scroll-scroll | 803 |  | 34/49 | 77 | 537 |  |
| 47 | td-after-scroll | 18 |  |  |  | 533 |  |
| 48 | profile-open | 17 |  | 11/25 | 69 | 537 |  |
| 49 | profile-tap-id | 54 |  | 14/17 | 105 | 539 |  |
| 50 | profile-scroll | 2751 |  |  |  | 538 |  |
| 51 | profile | 17 |  |  |  | 538 |  |
| 52 | product-history-open | 7781 |  | 16/27 | 250 | 591 | 1 errors |
| 53 | product-history | 19 |  |  |  | 531 |  |
| 54 | bank-history-open | 20349 |  | 19/27 | 200 | 407 | no settle |
| 55 | bank-history | 20 |  | 3/4 | 69 | 458 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7231 |  | 24/41 | 200 | 540 | 1 errors |
| 57 | mortgage-history-tap-1 | 20659 |  | 106/165 | 77 | 583 | no settle |
| 58 | mortgage-history | 11415 |  | 10/10 | 81 | 656 |  |
| 59 | unlisted-savings-filter-open | 17 |  | 25/35 | 150 | 510 | boot js-start 859141, layout-mounted 859325, hydrated 859950, splash-hide 859950, cache-read 861931, core-ready 861957, manifest 864621, resolved 864650, details-cache-read 924525, suitability-built 924526, post-refresh-wait 925255, rows-prepared 934751, search-index-idle 934751, detail-filters-idle 934751, leading-requested 934751, last-intent 934751, pricing-ready 935238, last-rows 935238, rates-ready 935588, pricing-starts 1, filter-runs 1, filter-rows 1927, filter-yields 1, filter-ms 44, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 11 |
| 60 | unlisted-savings-filter-tap-1 | 2314 |  | 13/15 | 200 | 521 |  |
| 61 | unlisted-savings-filter-tap-2 | 48 |  | 2/2 | 32 | 524 |  |
| 62 | unlisted-savings-filter | 17 |  |  |  | 519 |  |

## Errors

### 1 cold start
```
12-25 12:20:34.681 E/australianrates( 4672): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 12:25:19.831 E/australianrates( 9496): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 12:26:11.647 E/australianrates(10167): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 12:26:39.877 E/australianrates(10585): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 12:27:25.273 E/australianrates(11172): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 12:32:31.509 E/australianrates(14774): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 12:33:48.856 E/australianrates(15760): Not starting debugger since process cannot load the jdwp agent.
```
