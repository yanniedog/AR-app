# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 18.3 s loading capture window · loading samples at least 16.2 s apart
- #54 bank-history-open: 18.3 s loading capture window · loading samples at least 16.2 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 12332 |  | 54/67 | 200 | 573 | 1 errors; start 3235ms |
| 2 | browse-open | 63 |  | 20/23 | 117 | 600 |  |
| 3 | browse | 40 |  | 2/2 | 48 | 613 | boot js-start 79925, layout-mounted 80555, cache-read 80724, hydrated 80993, splash-hide 80993, manifest 82460, resolved 82542, core-fetched 86365, core-saved 87122, browse-ready 87194, market-core 87433, details-start 93931, rows-prepared 103217, search-index-idle 103217, detail-filters-idle 103217, leading-requested 103217, last-intent 103217, last-pricing 103619, leading-scoped 107102, leading-page 107102, pricing-ready 116414, last-rows 116414, rates-ready 122884, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 57, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11891, filter-runs 2, filter-rows 34851, filter-yields 41, filter-ms 5198, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 639 |
| 4 | browse-changelog-list | 40 |  |  |  | 623 |  |
| 5 | browse-changelog-target | 54 |  |  |  | 628 |  |
| 6 | browse-changelog-close | 34 |  | 1/1 | 36 | 646 |  |
| 7 | save-alert-open | 23 |  |  |  | 757 |  |
| 8 | save-alert-tap-contains | 71 |  | 14/14 | 150 | 578 |  |
| 9 | save-alert | 22 |  |  |  | 586 |  |
| 10 | save-alert-dismiss-alert | 90 |  | 1/1 | 150 | 601 |  |
| 11 | watchlist-seed-open | 25 |  | 1/1 | 16 | 641 |  |
| 12 | watchlist-seed-2 | 82 |  | 2/2 | 36 | 683 |  |
| 13 | watchlist-seed-2-dismiss-alert | 31 |  |  |  | 702 |  |
| 14 | watchlist-open | 21 |  | 14/19 | 117 | 718 |  |
| 15 | watchlist-tap-1 | 56 |  | 1/1 | 16 | 728 |  |
| 16 | watchlist | 21 |  |  |  | 708 |  |
| 17 | research-policy-path-open | 20 |  | 20/28 | 150 | 723 |  |
| 18 | research-policy-path-tap-1 | 63 |  | 27/40 | 89 | 728 |  |
| 19 | research-policy-path-tap-2 | 54 |  | 1/1 | 32 | 694 |  |
| 20 | research-policy-path | 21 |  |  |  | 693 |  |
| 21 | product-disclosures-open | 7679 |  | 28/33 | 250 | 464 | 1 errors |
| 22 | product-disclosures | 793 |  | 35/48 | 77 | 464 |  |
| 23 | published-td-open | 20 |  | 23/27 | 150 | 485 |  |
| 24 | published-td | 26 |  |  |  | 486 |  |
| 25 | savings-bands-open | 8375 |  | 24/26 | 350 | 462 | 1 errors |
| 26 | savings-bands | 27 |  |  |  | 462 |  |
| 27 | projections-open | 8525 |  | 18/24 | 500 | 212 | 1 errors |
| 28 | projections-scroll | 921 |  | 36/49 | 89 | 241 |  |
| 29 | projections | 22 |  |  |  | 281 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 8068 |  | 23/26 | 350 | 462 | 1 errors |
| 31 | product-facts | 716 |  | 17/25 | 73 | 463 |  |
| 32 | rba-open | 23 |  | 15/17 | 150 | 493 |  |
| 33 | rba | 25 |  |  |  | 495 |  |
| 34 | market-open | 20 |  | 27/35 | 93 | 520 |  |
| 35 | market | 24 |  | 12/16 | 73 | 429 |  |
| 36 | rba-response-open | 2322 |  | 17/25 | 150 | 422 |  |
| 37 | rba-response | 20 |  |  |  | 415 |  |
| 38 | bank-behaviour-open | 19 |  | 17/21 | 150 | 426 |  |
| 39 | bank-behaviour | 21 |  |  |  | 426 |  |
| 40 | settings-open | 19 |  | 14/21 | 77 | 435 |  |
| 41 | settings | 3164 |  | 64/84 | 89 | 430 |  |
| 42 | settings-changelog-list | 19 |  | 141/214 | 69 | 433 |  |
| 43 | settings-changelog-target | 20 |  |  |  | 431 |  |
| 44 | settings-changelog-close | 19 |  |  |  | 431 |  |
| 45 | td-after-scroll-open | 21 |  | 26/36 | 117 | 467 | boot js-start 518070, layout-mounted 518291, hydrated 518437, splash-hide 518437, cache-read 520564, core-ready 520589, manifest 524550, resolved 524579, market-core 570765, details-cache-read 585731, suitability-built 585731, post-refresh-wait 585770, rows-prepared 752323, search-index-idle 752323, detail-filters-idle 752323, leading-requested 752323, last-intent 752323, pricing-ready 753041, last-rows 753041, rates-ready 753593, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 6, filter-ms 214, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 82 |
| 46 | td-after-scroll-scroll | 798 |  | 17/22 | 89 | 467 |  |
| 47 | td-after-scroll | 18 |  |  |  | 468 |  |
| 48 | profile-open | 21 |  | 17/23 | 73 | 470 |  |
| 49 | profile-tap-id | 55 |  | 15/15 | 150 | 472 |  |
| 50 | profile-scroll | 2748 |  |  |  | 470 |  |
| 51 | profile | 19 |  |  |  | 470 |  |
| 52 | product-history-open | 7630 |  | 21/26 | 350 | 341 | 1 errors |
| 53 | product-history | 20 |  |  |  | 342 |  |
| 54 | bank-history-open | 20682 |  | 19/24 | 250 | 390 | no settle |
| 55 | bank-history | 4622 |  | 6/7 | 85 | 431 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7770 |  | 32/40 | 200 | 363 | 1 errors |
| 57 | mortgage-history-tap-1 | 20733 |  | 109/154 | 85 | 403 | no settle |
| 58 | mortgage-history | 13906 |  | 7/9 | 117 | 611 |  |
| 59 | unlisted-savings-filter-open | 19 |  | 27/33 | 200 | 507 | boot js-start 920330, layout-mounted 920556, hydrated 920709, splash-hide 920709, cache-read 923325, core-ready 923353, manifest 925990, resolved 926083, details-cache-read 990796, suitability-built 990796, post-refresh-wait 991587, rows-prepared 1001853, search-index-idle 1001853, detail-filters-idle 1001853, leading-requested 1001853, last-intent 1001853, pricing-ready 1002398, last-rows 1002398, rates-ready 1002934, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 82, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 18 |
| 60 | unlisted-savings-filter-tap-1 | 4753 |  | 15/16 | 250 | 508 |  |
| 61 | unlisted-savings-filter-tap-2 | 51 |  | 2/2 | 24 | 515 |  |
| 62 | unlisted-savings-filter | 20 |  |  |  | 509 |  |
| 63 | settings-optional-reporting-open | 20 |  | 20/25 | 125 | 521 |  |
| 64 | settings-optional-reporting-tap-1 | 61 |  | 74/96 | 89 | 518 |  |
| 65 | settings-optional-reporting | 20 |  |  |  | 517 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 22:15:49.769 E/australianrates( 4672): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 22:20:39.666 E/australianrates( 9420): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 22:21:39.829 E/australianrates(10101): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 22:22:14.013 E/australianrates(10547): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 22:23:08.297 E/australianrates(11169): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 22:28:26.946 E/australianrates(14780): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 22:29:50.631 E/australianrates(15761): Not starting debugger since process cannot load the jdwp agent.
```
