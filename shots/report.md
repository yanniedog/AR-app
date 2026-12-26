# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #55 bank-history: 20.8 s loading capture window · loading samples at least 17.9 s apart
- #57 mortgage-history-tap-1: 20.0 s loading capture window · loading samples at least 17.9 s apart
- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 14402 |  | 48/61 | 150 | 610 | 1 errors; start 3377ms |
| 2 | browse-open | 25 |  | 20/24 | 105 | 644 |  |
| 3 | browse | 44 |  | 2/2 | 57 | 658 | boot js-start 73785, layout-mounted 74398, cache-read 74600, hydrated 74852, splash-hide 74852, manifest 76414, resolved 76464, core-fetched 81012, core-saved 81771, browse-ready 81840, market-core 82075, details-start 89334, rows-prepared 99570, search-index-idle 99570, detail-filters-idle 99570, leading-requested 99570, last-intent 99570, last-pricing 100065, leading-scoped 103556, leading-page 103556, pricing-ready 116265, last-rows 116265, rates-ready 120277, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 67, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14985, filter-runs 2, filter-rows 36294, filter-yields 32, filter-ms 2777, sort-runs 1, sort-rows 1997, sort-yields 6, sort-ms 961 |
| 4 | browse-changelog-list | 32 |  |  |  | 672 |  |
| 5 | browse-changelog-target | 40 |  |  |  | 675 |  |
| 6 | browse-changelog-close | 16 |  |  |  | 680 |  |
| 7 | save-alert-open | 18 |  |  |  | 699 |  |
| 8 | save-alert-tap-contains | 53 |  | 14/16 | 101 | 786 |  |
| 9 | save-alert | 19 |  |  |  | 865 |  |
| 10 | save-alert-dismiss-alert | 59 |  | 1/1 | 150 | 607 |  |
| 11 | watchlist-seed-open | 18 |  | 1/1 | 15 | 625 |  |
| 12 | watchlist-seed-2 | 43 |  | 0/1 | 13 | 643 |  |
| 13 | watchlist-seed-2-dismiss-alert | 2234 |  | 2/2 | 200 | 734 |  |
| 14 | watchlist-open | 17 |  | 13/19 | 69 | 742 |  |
| 15 | watchlist-tap-1 | 2302 |  | 1/1 | 16 | 744 |  |
| 16 | watchlist | 17 |  |  |  | 731 |  |
| 17 | research-policy-path-open | 16 |  | 17/29 | 113 | 746 |  |
| 18 | research-policy-path-tap-1 | 44 |  | 24/37 | 65 | 779 |  |
| 19 | research-policy-path-tap-2 | 50 |  | 1/1 | 18 | 755 |  |
| 20 | research-policy-path | 18 |  |  |  | 753 |  |
| 21 | product-disclosures-open | 7841 |  | 22/37 | 200 | 497 | 1 errors |
| 22 | product-disclosures | 859 |  | 36/52 | 73 | 498 |  |
| 23 | published-td-open | 19 |  | 22/28 | 150 | 521 |  |
| 24 | published-td | 19 |  |  |  | 520 |  |
| 25 | savings-bands-open | 7299 |  | 21/26 | 350 | 497 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 497 |  |
| 27 | projections-open | 8027 |  | 19/23 | 400 | 219 | 1 errors |
| 28 | projections-scroll | 779 |  | 28/48 | 85 | 219 |  |
| 29 | projections | 17 |  |  |  | 285 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 8156 |  | 22/28 | 350 | 499 | 1 errors |
| 31 | product-facts | 745 |  | 32/49 | 81 | 498 |  |
| 32 | rba-open | 28 |  | 14/22 | 81 | 529 |  |
| 33 | rba | 24 |  |  |  | 529 |  |
| 34 | market-open | 16 |  | 25/39 | 81 | 555 |  |
| 35 | market | 22 |  |  |  | 554 |  |
| 36 | rba-response-open | 18 |  | 16/29 | 150 | 569 |  |
| 37 | rba-response | 25 |  |  |  | 656 |  |
| 38 | bank-behaviour-open | 4496 |  | 16/25 | 150 | 445 |  |
| 39 | bank-behaviour | 18 |  |  |  | 443 |  |
| 40 | settings-open | 16 |  | 16/24 | 73 | 456 |  |
| 41 | settings | 2972 |  | 56/81 | 77 | 462 |  |
| 42 | settings-changelog-list | 17 |  | 120/235 | 61 | 456 |  |
| 43 | settings-changelog-target | 16 |  |  |  | 454 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 454 |  |
| 45 | td-after-scroll-open | 19 |  | 23/37 | 101 | 487 | boot js-start 501752, layout-mounted 501963, hydrated 502598, splash-hide 502598, cache-read 504302, core-ready 504328, manifest 508211, resolved 508404, market-core 553387, details-cache-read 589330, suitability-built 589330, post-refresh-wait 589581, rows-prepared 730700, search-index-idle 730700, detail-filters-idle 730700, leading-requested 730700, last-intent 730700, pricing-ready 731403, last-rows 731403, rates-ready 731892, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 9, filter-ms 176, sort-runs 1, sort-rows 2696, sort-yields 7, sort-ms 40 |
| 46 | td-after-scroll-scroll | 708 |  | 14/23 | 65 | 488 |  |
| 47 | td-after-scroll | 16 |  |  |  | 488 |  |
| 48 | profile-open | 16 |  | 16/23 | 69 | 492 |  |
| 49 | profile-tap-id | 50 |  | 14/16 | 109 | 490 |  |
| 50 | profile-scroll | 2744 |  |  |  | 490 |  |
| 51 | profile | 16 |  |  |  | 490 |  |
| 52 | product-history-open | 7746 |  | 17/26 | 350 | 515 | 1 errors |
| 53 | product-history | 17 |  |  |  | 502 |  |
| 54 | bank-history-open | 20000 |  | 20/26 | 200 | 549 | no settle |
| 55 | bank-history | 23008 |  |  |  | 649 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7579 |  | 29/41 | 200 | 521 | 1 errors |
| 57 | mortgage-history-tap-1 | 22234 |  | 190/314 | 69 | 561 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 16 |  | 10/11 | 81 | 708 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 16 |  | 26/36 | 200 | 519 | boot js-start 904558, layout-mounted 904757, hydrated 905384, splash-hide 905384, cache-read 907517, core-ready 907545, manifest 910218, resolved 910233, details-cache-read 994979, suitability-built 994980, post-refresh-wait 996162, rows-prepared 1007798, search-index-idle 1007798, detail-filters-idle 1007798, leading-requested 1007798, last-intent 1007798, pricing-ready 1008391, last-rows 1008391, rates-ready 1008788, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 79, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 7 |
| 60 | unlisted-savings-filter-tap-1 | 41 |  | 5/6 | 250 | 535 |  |
| 61 | unlisted-savings-filter-tap-2 | 39 |  | 2/2 | 32 | 527 |  |
| 62 | unlisted-savings-filter | 17 |  |  |  | 523 |  |

## Errors

### 1 cold start
```
12-26 08:35:39.200 E/australianrates( 4703): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 08:40:27.304 E/australianrates( 9827): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 08:41:24.109 E/australianrates(10540): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 08:41:56.549 E/australianrates(10988): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 08:42:47.995 E/australianrates(11636): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 08:47:57.969 E/australianrates(15311): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 08:49:31.077 E/australianrates(16332): Not starting debugger since process cannot load the jdwp agent.
```
