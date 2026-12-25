# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #55 bank-history: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.8 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9878 |  | 47/62 | 200 | 608 | 1 errors; start 2546ms |
| 2 | browse-open | 21 |  | 14/23 | 200 | 645 |  |
| 3 | browse | 109 |  | 2/2 | 48 | 651 | boot js-start 80512, layout-mounted 81027, cache-read 81112, hydrated 81312, splash-hide 81312, manifest 82350, resolved 82543, core-fetched 85416, core-saved 85768, browse-ready 85806, market-core 85896, details-start 91498, rows-prepared 101218, search-index-idle 101218, detail-filters-idle 101218, leading-requested 101218, last-intent 101218, last-pricing 101456, leading-scoped 104268, leading-page 104268, pricing-ready 115046, last-rows 115046, rates-ready 124355, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 62, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12561, filter-runs 2, filter-rows 36294, filter-yields 52, filter-ms 7638, sort-runs 1, sort-rows 1997, sort-yields 7, sort-ms 1347 |
| 4 | browse-changelog-list | 33 |  |  |  | 666 |  |
| 5 | browse-changelog-target | 31 |  |  |  | 670 |  |
| 6 | browse-changelog-close | 16 |  |  |  | 674 |  |
| 7 | save-alert-open | 17 |  |  |  | 495 |  |
| 8 | save-alert-tap-contains | 95 |  | 12/15 | 117 | 582 |  |
| 9 | save-alert | 20 |  |  |  | 665 |  |
| 10 | save-alert-dismiss-alert | 53 |  | 1/1 | 200 | 730 |  |
| 11 | watchlist-seed-open | 20 |  | 1/1 | 16 | 643 |  |
| 12 | watchlist-seed-2 | 51 |  | 1/1 | 16 | 661 |  |
| 13 | watchlist-seed-2-dismiss-alert | 17 |  | 2/2 | 200 | 660 |  |
| 14 | watchlist-open | 16 |  | 15/21 | 77 | 675 |  |
| 15 | watchlist-tap-1 | 46 |  | 1/1 | 16 | 688 |  |
| 16 | watchlist | 18 |  |  |  | 660 |  |
| 17 | research-policy-path-open | 16 |  | 16/29 | 117 | 678 |  |
| 18 | research-policy-path-tap-1 | 2390 |  | 25/45 | 81 | 718 |  |
| 19 | research-policy-path-tap-2 | 40 |  | 1/1 | 18 | 687 |  |
| 20 | research-policy-path | 17 |  |  |  | 687 |  |
| 21 | product-disclosures-open | 8041 |  | 30/40 | 200 | 502 | 1 errors |
| 22 | product-disclosures | 770 |  | 33/50 | 77 | 502 |  |
| 23 | published-td-open | 22 |  | 19/27 | 200 | 522 |  |
| 24 | published-td | 23 |  |  |  | 523 |  |
| 25 | savings-bands-open | 7752 |  | 20/26 | 350 | 502 | 1 errors |
| 26 | savings-bands | 23 |  |  |  | 501 |  |
| 27 | projections-open | 7719 |  | 16/22 | 550 | 224 | 1 errors |
| 28 | projections-scroll | 753 |  | 26/47 | 81 | 227 |  |
| 29 | projections | 16 |  |  |  | 280 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7217 |  | 18/28 | 300 | 500 | 1 errors |
| 31 | product-facts | 889 |  | 31/53 | 73 | 501 |  |
| 32 | rba-open | 16 |  | 13/20 | 150 | 532 |  |
| 33 | rba | 23 |  |  |  | 533 |  |
| 34 | market-open | 2307 |  | 26/40 | 69 | 557 |  |
| 35 | market | 18 |  |  |  | 559 |  |
| 36 | rba-response-open | 18 |  | 21/31 | 150 | 580 |  |
| 37 | rba-response | 19 |  |  |  | 422 |  |
| 38 | bank-behaviour-open | 2287 |  | 16/24 | 200 | 441 |  |
| 39 | bank-behaviour | 17 |  |  |  | 432 |  |
| 40 | settings-open | 16 |  | 15/24 | 65 | 456 |  |
| 41 | settings | 2944 |  | 58/84 | 73 | 450 |  |
| 42 | settings-changelog-list | 17 |  | 130/239 | 65 | 454 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 452 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 453 |  |
| 45 | td-after-scroll-open | 15 |  | 25/35 | 117 | 504 | boot js-start 504160, layout-mounted 504396, hydrated 504984, splash-hide 504984, cache-read 506587, core-ready 506614, manifest 510304, resolved 510327, market-core 555474, details-cache-read 591585, suitability-built 591585, post-refresh-wait 591832, rows-prepared 732658, search-index-idle 732658, detail-filters-idle 732658, leading-requested 732658, last-intent 732658, pricing-ready 733351, last-rows 733351, rates-ready 733915, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 8, filter-ms 185, sort-runs 1, sort-rows 2696, sort-yields 7, sort-ms 90 |
| 46 | td-after-scroll-scroll | 790 |  | 33/47 | 77 | 511 |  |
| 47 | td-after-scroll | 16 |  |  |  | 511 |  |
| 48 | profile-open | 17 |  | 12/23 | 69 | 515 |  |
| 49 | profile-tap-id | 41 |  | 14/18 | 93 | 516 |  |
| 50 | profile-scroll | 2750 |  |  |  | 516 |  |
| 51 | profile | 16 |  |  |  | 516 |  |
| 52 | product-history-open | 7406 |  | 24/31 | 250 | 506 | 1 errors |
| 53 | product-history | 23 |  |  |  | 506 |  |
| 54 | bank-history-open | 20076 |  | 20/27 | 150 | 553 | no settle |
| 55 | bank-history | 20293 |  |  |  | 596 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 6270 |  | 30/42 | 150 | 505 | 1 errors |
| 57 | mortgage-history-tap-1 | 20029 |  | 174/283 | 65 | 543 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 2295 |  | 8/8 | 97 | 508 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 15 |  | 22/30 | 250 | 586 | boot js-start 904584, layout-mounted 904786, hydrated 905416, splash-hide 905416, cache-read 907004, core-ready 907031, manifest 909653, resolved 909684, details-cache-read 993615, suitability-built 993615, post-refresh-wait 994155, rows-prepared 1004601, search-index-idle 1004601, detail-filters-idle 1004601, leading-requested 1004601, last-intent 1004601, pricing-ready 1005285, last-rows 1005285, rates-ready 1005690, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 2, filter-ms 98, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 5 |
| 60 | unlisted-savings-filter-tap-1 | 47 |  | 5/6 | 250 | 606 |  |
| 61 | unlisted-savings-filter-tap-2 | 45 |  | 2/2 | 34 | 612 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 612 |  |

## Errors

### 1 cold start
```
12-25 15:08:34.159 E/australianrates( 5055): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 15:13:16.002 E/australianrates( 9671): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 15:14:14.196 E/australianrates(10392): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 15:14:47.496 E/australianrates(10847): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 15:15:38.350 E/australianrates(11496): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 15:20:47.918 E/australianrates(15109): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 15:22:19.000 E/australianrates(16087): Not starting debugger since process cannot load the jdwp agent.
```
