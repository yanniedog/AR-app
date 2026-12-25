# App explorer: 1.0.597 (653)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 20.2 s loading capture window · loading samples at least 15.5 s apart
- #54 bank-history-open: 19.7 s loading capture window · loading samples at least 17.7 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9937 |  | 45/59 | 300 | 611 | 1 errors; start 2744ms |
| 2 | browse-open | 2397 |  | 21/28 | 150 | 662 | boot js-start 74050, layout-mounted 74509, cache-read 74642, hydrated 74896, splash-hide 74896, manifest 76235, resolved 76261, core-fetched 78680, core-saved 79043, browse-ready 79074, market-core 79122, details-start 84777, rows-prepared 93717, search-index-idle 93717, detail-filters-idle 93717, leading-requested 93717, last-intent 93717, last-pricing 94046, leading-scoped 98383, leading-page 98383, pricing-ready 100321, last-rows 100321, rates-ready 102351, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5577, filter-runs 2, filter-rows 36323, filter-yields 26, filter-ms 1468, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 403 |
| 3 | browse | 44 |  |  |  | 681 |  |
| 4 | browse-changelog-list | 14 |  |  |  | 678 |  |
| 5 | browse-changelog-target | 14 |  |  |  | 684 |  |
| 6 | browse-changelog-close | 15 |  | 1/3 | 65 | 808 |  |
| 7 | save-alert-open | 17 |  |  |  | 632 |  |
| 8 | save-alert-tap-contains | 64 |  | 14/17 | 101 | 642 |  |
| 9 | save-alert | 18 |  |  |  | 654 |  |
| 10 | save-alert-dismiss-alert | 57 |  | 2/2 | 150 | 712 |  |
| 11 | watchlist-seed-open | 20 |  |  |  | 730 |  |
| 12 | watchlist-seed-2 | 48 |  | 1/1 | 21 | 741 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 723 |  |
| 14 | watchlist-open | 13 |  | 10/20 | 93 | 748 |  |
| 15 | watchlist-tap-1 | 41 |  | 1/1 | 17 | 742 |  |
| 16 | watchlist | 14 |  |  |  | 728 |  |
| 17 | research-policy-path-open | 13 |  | 15/28 | 61 | 743 |  |
| 18 | research-policy-path-tap-1 | 2288 |  | 26/41 | 81 | 781 |  |
| 19 | research-policy-path-tap-2 | 35 |  | 0/1 | 10 | 752 |  |
| 20 | research-policy-path | 14 |  |  |  | 750 |  |
| 21 | product-disclosures-open | 7420 |  | 31/42 | 105 | 431 | 1 errors |
| 22 | product-disclosures | 757 |  | 28/50 | 69 | 387 |  |
| 23 | published-td-open | 14 |  | 17/28 | 200 | 411 |  |
| 24 | published-td | 16 |  |  |  | 410 |  |
| 25 | savings-bands-open | 77 |  | 18/28 | 200 | 545 | 1 errors |
| 26 | savings-bands | 17 |  |  |  | 523 |  |
| 27 | projections-open | 88 |  | 21/30 | 350 | 277 | 1 errors |
| 28 | projections-scroll | 745 |  | 30/53 | 77 | 218 |  |
| 29 | projections | 20 |  |  |  | 288 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 69 |  | 18/26 | 350 | 453 | 1 errors |
| 31 | product-facts | 754 |  | 33/54 | 65 | 386 |  |
| 32 | rba-open | 17 |  | 16/24 | 97 | 416 |  |
| 33 | rba | 18 |  |  |  | 416 |  |
| 34 | market-open | 13 |  | 26/40 | 69 | 438 |  |
| 35 | market | 15 |  |  |  | 442 |  |
| 36 | rba-response-open | 18 |  | 12/22 | 133 | 407 |  |
| 37 | rba-response | 20 |  |  |  | 489 |  |
| 38 | bank-behaviour-open | 14 |  | 15/29 | 150 | 500 |  |
| 39 | bank-behaviour | 14 |  |  |  | 493 |  |
| 40 | settings-open | 12 |  | 16/28 | 65 | 515 |  |
| 41 | settings | 2893 |  | 50/93 | 69 | 511 |  |
| 42 | settings-changelog-list | 13 |  | 115/248 | 57 | 512 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 510 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 511 |  |
| 45 | td-after-scroll-open | 12 |  | 22/37 | 93 | 561 | boot js-start 466280, layout-mounted 466458, hydrated 466953, splash-hide 466953, cache-read 468547, core-ready 468567, manifest 472236, resolved 472525, market-core 511309, details-cache-read 538823, suitability-built 538824, post-refresh-wait 539009, rows-prepared 679429, search-index-idle 679429, detail-filters-idle 679429, leading-requested 679429, last-intent 679429, pricing-ready 679995, last-rows 679995, rates-ready 680393, pricing-starts 1, filter-runs 1, filter-rows 5636, filter-yields 8, filter-ms 168, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 33 |
| 46 | td-after-scroll-scroll | 768 |  | 31/51 | 73 | 571 |  |
| 47 | td-after-scroll | 13 |  |  |  | 568 |  |
| 48 | profile-open | 12 |  | 11/22 | 69 | 573 |  |
| 49 | profile-tap-id | 33 |  | 14/17 | 109 | 574 |  |
| 50 | profile-scroll | 2745 |  |  |  | 574 |  |
| 51 | profile | 13 |  |  |  | 573 |  |
| 52 | product-history-open | 7601 |  | 18/27 | 300 | 571 | 1 errors |
| 53 | product-history | 14 |  |  |  | 527 |  |
| 54 | bank-history-open | 21903 |  | 13/25 | 150 | 399 | no settle |
| 55 | bank-history | 8854 |  | 4/4 | 65 | 450 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7897 |  | 22/38 | 300 | 457 | 1 errors |
| 57 | mortgage-history-tap-1 | 22414 |  | 184/339 | 65 | 437 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 13 |  |  |  | 423 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 14 |  | 21/32 | 150 | 577 | boot js-start 842161, layout-mounted 842350, hydrated 842350, splash-hide 842350, cache-read 844315, core-ready 844372, manifest 847635, resolved 847660, details-cache-read 917574, suitability-built 917575, post-refresh-wait 917898, rows-prepared 941662, search-index-idle 941662, detail-filters-idle 941662, leading-requested 941662, last-intent 941662, pricing-ready 942163, last-rows 942163, rates-ready 942539, pricing-starts 1, filter-runs 1, filter-rows 1927, filter-yields 1, filter-ms 115, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 11 |
| 60 | unlisted-savings-filter-tap-1 | 2237 |  | 14/15 | 200 | 570 |  |
| 61 | unlisted-savings-filter-tap-2 | 39 |  | 2/2 | 32 | 576 |  |
| 62 | unlisted-savings-filter | 13 |  |  |  | 567 |  |

## Errors

### 1 cold start
```
12-25 10:21:07.636 E/australianrates( 4827): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 10:25:35.799 E/australianrates( 9207): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 10:26:30.785 E/australianrates(10015): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 10:26:56.557 E/australianrates(10462): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 10:27:40.633 E/australianrates(11051): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 10:32:31.794 E/australianrates(14670): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 10:33:56.575 E/australianrates(15655): Not starting debugger since process cannot load the jdwp agent.
```
