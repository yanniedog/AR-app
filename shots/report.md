# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.8 s loading capture window · loading samples at least 17.3 s apart
- #57 mortgage-history-tap-1: 17.9 s loading capture window · loading samples at least 13.1 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 11422 |  | 44/60 | 250 | 567 | 1 errors; start 3674ms |
| 2 | browse-open | 36 |  | 19/28 | 69 | 632 | boot js-start 65318, layout-mounted 66140, cache-read 66380, hydrated 66594, splash-hide 66594, manifest 68010, resolved 68030, core-fetched 71164, core-saved 71661, browse-ready 71702, market-core 71865, details-start 76696, rows-prepared 86268, search-index-idle 86268, detail-filters-idle 86268, leading-requested 86268, last-intent 86268, last-pricing 86440, leading-scoped 87712, leading-page 87712, pricing-ready 90879, last-rows 90879, rates-ready 92933, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3901, filter-runs 2, filter-rows 34851, filter-yields 30, filter-ms 1521, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 365 |
| 3 | browse | 91 |  |  |  | 626 |  |
| 4 | browse-changelog-list | 13 |  |  |  | 635 |  |
| 5 | browse-changelog-target | 16 |  | 4/5 | 150 | 660 |  |
| 6 | browse-changelog-close | 16 |  |  |  | 630 |  |
| 7 | save-alert-open | 12 |  |  |  | 642 |  |
| 8 | save-alert-tap-contains | 53 |  | 11/19 | 73 | 634 |  |
| 9 | save-alert | 13 |  |  |  | 624 |  |
| 10 | save-alert-dismiss-alert | 34 |  | 1/1 | 125 | 624 |  |
| 11 | watchlist-seed-open | 15 |  | 1/1 | 16 | 627 |  |
| 12 | watchlist-seed-2 | 36 |  | 1/1 | 16 | 627 |  |
| 13 | watchlist-seed-2-dismiss-alert | 13 |  |  |  | 629 |  |
| 14 | watchlist-open | 14 |  | 11/21 | 69 | 633 |  |
| 15 | watchlist-tap-1 | 34 |  | 1/1 | 16 | 639 |  |
| 16 | watchlist | 14 |  |  |  | 636 |  |
| 17 | research-policy-path-open | 14 |  | 13/29 | 81 | 647 |  |
| 18 | research-policy-path-tap-1 | 2235 |  | 22/46 | 57 | 687 |  |
| 19 | research-policy-path-tap-2 | 32 |  | 1/1 | 16 | 655 |  |
| 20 | research-policy-path | 14 |  |  |  | 653 |  |
| 21 | product-disclosures-open | 7380 |  | 21/43 | 200 | 520 | 1 errors |
| 22 | product-disclosures | 728 |  | 27/57 | 61 | 482 |  |
| 23 | published-td-open | 15 |  | 20/33 | 109 | 506 |  |
| 24 | published-td | 17 |  |  |  | 339 |  |
| 25 | savings-bands-open | 100 |  | 18/30 | 250 | 516 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 478 |  |
| 27 | projections-open | 5927 |  | 14/25 | 300 | 255 | 1 errors |
| 28 | projections-scroll | 738 |  | 22/56 | 61 | 204 |  |
| 29 | projections | 12 |  |  |  | 277 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 59 |  | 15/28 | 200 | 532 | 1 errors |
| 31 | product-facts | 730 |  | 22/62 | 48 | 479 |  |
| 32 | rba-open | 15 |  | 12/22 | 77 | 511 |  |
| 33 | rba | 15 |  |  |  | 515 |  |
| 34 | market-open | 63 |  | 27/60 | 57 | 447 |  |
| 35 | market | 13 |  |  |  | 435 |  |
| 36 | rba-response-open | 12 |  | 11/29 | 117 | 451 |  |
| 37 | rba-response | 13 |  |  |  | 447 |  |
| 38 | bank-behaviour-open | 12 |  | 13/29 | 129 | 454 |  |
| 39 | bank-behaviour | 13 |  |  |  | 453 |  |
| 40 | settings-open | 12 |  | 8/25 | 48 | 465 |  |
| 41 | settings | 2955 |  | 42/113 | 57 | 461 |  |
| 42 | settings-changelog-list | 12 |  | 76/275 | 42 | 463 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 466 |  |
| 44 | settings-changelog-close | 12 |  |  |  | 467 |  |
| 45 | td-after-scroll-open | 10 |  | 22/39 | 65 | 517 | boot js-start 450978, layout-mounted 451130, hydrated 451130, splash-hide 451130, cache-read 452416, core-ready 452431, manifest 456119, resolved 456135, market-core 493167, details-cache-read 495682, suitability-built 495682, post-refresh-wait 495756, rows-prepared 657628, search-index-idle 657628, detail-filters-idle 657628, leading-requested 657628, last-intent 657628, pricing-ready 658028, last-rows 658028, rates-ready 658446, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 3, filter-ms 111, sort-runs 1, sort-rows 1813, sort-yields 3, sort-ms 19 |
| 46 | td-after-scroll-scroll | 704 |  | 27/57 | 69 | 526 |  |
| 47 | td-after-scroll | 12 |  |  |  | 526 |  |
| 48 | profile-open | 11 |  | 8/27 | 48 | 530 |  |
| 49 | profile-tap-id | 24 |  | 13/18 | 93 | 533 |  |
| 50 | profile-scroll | 2712 |  |  |  | 531 |  |
| 51 | profile | 12 |  |  |  | 531 |  |
| 52 | product-history-open | 65 |  | 19/32 | 200 | 538 | 1 errors |
| 53 | product-history | 15 |  |  |  | 484 |  |
| 54 | bank-history-open | 21967 |  | 15/28 | 150 | 434 | no settle |
| 55 | bank-history | 11 |  |  |  | 423 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 6795 |  | 19/33 | 150 | 434 | 1 errors |
| 57 | mortgage-history-tap-1 | 20255 |  | 87/205 | 53 | 424 | no settle |
| 58 | mortgage-history | 12 |  |  |  | 406 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 12 |  | 23/38 | 61 | 558 | boot js-start 802046, layout-mounted 802208, hydrated 802208, splash-hide 802208, cache-read 803540, core-ready 803557, manifest 806707, resolved 806882, details-cache-read 848120, suitability-built 848121, post-refresh-wait 848249, rows-prepared 871181, search-index-idle 871181, detail-filters-idle 871181, leading-requested 871181, last-intent 871181, pricing-ready 871589, last-rows 871589, rates-ready 871962, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 68, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 11 |
| 60 | unlisted-savings-filter-tap-1 | 34 |  | 12/19 | 109 | 550 |  |
| 61 | unlisted-savings-filter-tap-2 | 37 |  | 2/2 | 32 | 555 |  |
| 62 | unlisted-savings-filter | 13 |  |  |  | 549 |  |
| 63 | settings-optional-reporting-open | 13 |  | 14/25 | 85 | 556 |  |
| 64 | settings-optional-reporting-tap-1 | 36 |  | 48/131 | 57 | 553 |  |
| 65 | settings-optional-reporting | 12 |  |  |  | 552 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 16:06:45.561 E/australianrates( 5098): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 16:11:07.001 E/australianrates( 9641): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 16:11:59.897 E/australianrates(10385): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 16:12:25.099 E/australianrates(10879): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 16:13:11.763 E/australianrates(11480): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 16:17:54.320 E/australianrates(15073): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 16:19:02.935 E/australianrates(15930): Not starting debugger since process cannot load the jdwp agent.
```
