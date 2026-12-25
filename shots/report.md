# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.9 s loading capture window · loading samples at least 17.8 s apart
- #57 mortgage-history-tap-1: 19.8 s loading capture window · loading samples at least 15.5 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9743 |  | 39/57 | 250 | 608 | 1 errors; start 2348ms |
| 2 | browse-open | 26 |  | 16/21 | 150 | 521 | boot js-start 67375, layout-mounted 67783, cache-read 67917, hydrated 68130, splash-hide 68130, manifest 69258, resolved 69308, core-fetched 72071, core-saved 72366, browse-ready 72395, market-core 72459, details-start 78788, rows-prepared 88524, search-index-idle 88524, detail-filters-idle 88524, leading-requested 88524, last-intent 88524, last-pricing 88753, leading-scoped 90126, leading-page 90126, pricing-ready 94232, last-rows 94232, rates-ready 96289, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4716, filter-runs 2, filter-rows 36294, filter-yields 28, filter-ms 1477, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 391 |
| 3 | browse | 33 |  |  |  | 540 |  |
| 4 | browse-changelog-list | 28 |  |  |  | 537 |  |
| 5 | browse-changelog-target | 14 |  |  |  | 543 |  |
| 6 | browse-changelog-close | 15 |  | 2/2 | 81 | 567 |  |
| 7 | save-alert-open | 15 |  |  |  | 686 |  |
| 8 | save-alert-tap-contains | 52 |  | 12/17 | 117 | 630 |  |
| 9 | save-alert | 19 |  |  |  | 649 |  |
| 10 | save-alert-dismiss-alert | 52 |  | 4/4 | 150 | 681 |  |
| 11 | watchlist-seed-open | 15 |  |  |  | 659 |  |
| 12 | watchlist-seed-2 | 41 |  | 1/1 | 32 | 672 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 662 |  |
| 14 | watchlist-open | 13 |  | 11/20 | 85 | 660 |  |
| 15 | watchlist-tap-1 | 41 |  | 1/1 | 16 | 660 |  |
| 16 | watchlist | 15 |  |  |  | 638 |  |
| 17 | research-policy-path-open | 13 |  | 16/28 | 81 | 650 |  |
| 18 | research-policy-path-tap-1 | 2377 |  | 25/42 | 69 | 685 |  |
| 19 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 659 |  |
| 20 | research-policy-path | 14 |  |  |  | 657 |  |
| 21 | product-disclosures-open | 7970 |  | 24/35 | 250 | 502 | 1 errors |
| 22 | product-disclosures | 736 |  | 32/51 | 69 | 502 |  |
| 23 | published-td-open | 38 |  | 20/31 | 133 | 525 |  |
| 24 | published-td | 19 |  |  |  | 525 |  |
| 25 | savings-bands-open | 7948 |  | 19/26 | 250 | 505 | 1 errors |
| 26 | savings-bands | 21 |  |  |  | 500 |  |
| 27 | projections-open | 7511 |  | 15/23 | 400 | 230 | 1 errors |
| 28 | projections-scroll | 782 |  | 29/53 | 69 | 224 |  |
| 29 | projections | 13 |  |  |  | 278 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 42 |  | 19/29 | 300 | 589 | 1 errors |
| 31 | product-facts | 742 |  | 28/54 | 61 | 521 |  |
| 32 | rba-open | 2208 |  | 13/21 | 117 | 554 |  |
| 33 | rba | 14 |  |  |  | 555 |  |
| 34 | market-open | 15 |  | 23/39 | 69 | 580 |  |
| 35 | market | 19 |  |  |  | 398 |  |
| 36 | rba-response-open | 18 |  | 17/26 | 129 | 382 |  |
| 37 | rba-response | 15 |  |  |  | 451 |  |
| 38 | bank-behaviour-open | 13 |  | 18/28 | 150 | 464 |  |
| 39 | bank-behaviour | 14 |  |  |  | 458 |  |
| 40 | settings-open | 14 |  | 11/24 | 61 | 481 |  |
| 41 | settings | 2856 |  | 48/96 | 73 | 478 |  |
| 42 | settings-changelog-list | 14 |  | 115/248 | 57 | 479 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 477 |  |
| 44 | settings-changelog-close | 12 |  |  |  | 477 |  |
| 45 | td-after-scroll-open | 14 |  | 20/35 | 113 | 528 | boot js-start 472794, layout-mounted 472951, hydrated 473065, splash-hide 473065, cache-read 474749, core-ready 474770, manifest 478414, resolved 478427, market-core 518641, details-cache-read 544663, suitability-built 544664, post-refresh-wait 544861, rows-prepared 686737, search-index-idle 686737, detail-filters-idle 686737, leading-requested 686737, last-intent 686737, pricing-ready 687314, last-rows 687314, rates-ready 687725, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 7, filter-ms 158, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 32 |
| 46 | td-after-scroll-scroll | 751 |  | 30/51 | 61 | 535 |  |
| 47 | td-after-scroll | 14 |  |  |  | 534 |  |
| 48 | profile-open | 14 |  | 10/23 | 61 | 541 |  |
| 49 | profile-tap-id | 37 |  | 14/17 | 121 | 540 |  |
| 50 | profile-scroll | 2750 |  |  |  | 540 |  |
| 51 | profile | 14 |  |  |  | 539 |  |
| 52 | product-history-open | 7160 |  | 18/29 | 250 | 599 | 1 errors |
| 53 | product-history | 18 |  |  |  | 527 |  |
| 54 | bank-history-open | 22094 |  | 16/26 | 125 | 576 | no settle |
| 55 | bank-history | 8829 |  | 5/5 | 65 | 449 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7205 |  | 24/44 | 150 | 500 | 1 errors |
| 57 | mortgage-history-tap-1 | 22028 |  | 178/343 | 65 | 724 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 13 |  |  |  | 652 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 13 |  | 22/35 | 150 | 569 | boot js-start 850679, layout-mounted 850837, hydrated 850955, splash-hide 850955, cache-read 852745, core-ready 852801, manifest 856147, resolved 856329, details-cache-read 925718, suitability-built 925718, post-refresh-wait 926171, rows-prepared 949921, search-index-idle 949921, detail-filters-idle 949921, leading-requested 949922, last-intent 949922, pricing-ready 950499, last-rows 950499, rates-ready 950872, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 2, filter-ms 181, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 5 |
| 60 | unlisted-savings-filter-tap-1 | 2229 |  | 15/18 | 129 | 565 |  |
| 61 | unlisted-savings-filter-tap-2 | 38 |  | 2/2 | 46 | 572 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 566 |  |

## Errors

### 1 cold start
```
12-25 21:36:31.801 E/australianrates( 4851): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 21:41:01.847 E/australianrates( 9448): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 21:41:56.207 E/australianrates(10186): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 21:42:28.070 E/australianrates(10754): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 21:43:17.808 E/australianrates(11409): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 21:48:10.446 E/australianrates(15070): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 21:49:35.852 E/australianrates(16041): Not starting debugger since process cannot load the jdwp agent.
```
