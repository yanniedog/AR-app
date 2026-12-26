# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #55 bank-history: 19.4 s loading capture window · loading samples at least 16.4 s apart
- #54 bank-history-open: 18.7 s loading capture window · loading samples at least 16.5 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 14754 |  | 49/60 | 350 | 492 | 1 errors; start 3412ms |
| 2 | browse-open | 31 |  | 17/19 | 300 | 494 |  |
| 3 | browse | 70 |  | 2/2 | 32 | 509 | boot js-start 92917, layout-mounted 93544, cache-read 93797, hydrated 94030, splash-hide 94030, manifest 95832, resolved 95924, core-fetched 100134, core-saved 100829, browse-ready 100863, market-core 100934, details-start 108734, rows-prepared 118000, search-index-idle 118000, detail-filters-idle 118000, leading-requested 118000, last-intent 118000, last-pricing 118204, leading-scoped 120558, leading-page 120558, pricing-ready 134651, last-rows 134651, rates-ready 142512, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 61, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15003, filter-runs 2, filter-rows 36294, filter-yields 42, filter-ms 5894, sort-runs 1, sort-rows 1997, sort-yields 7, sort-ms 1381 |
| 4 | browse-changelog-list | 44 |  |  |  | 523 |  |
| 5 | browse-changelog-target | 43 |  |  |  | 526 |  |
| 6 | browse-changelog-close | 35 |  |  |  | 530 |  |
| 7 | save-alert-open | 24 |  |  |  | 539 |  |
| 8 | save-alert-tap-contains | 55 |  | 16/19 | 150 | 505 |  |
| 9 | save-alert | 29 |  |  |  | 567 |  |
| 10 | save-alert-dismiss-alert | 82 |  | 1/1 | 200 | 630 |  |
| 11 | watchlist-seed-open | 24 |  |  |  | 600 |  |
| 12 | watchlist-seed-2 | 61 |  | 1/1 | 32 | 616 |  |
| 13 | watchlist-seed-2-dismiss-alert | 25 |  |  |  | 626 |  |
| 14 | watchlist-open | 20 |  | 15/18 | 97 | 642 |  |
| 15 | watchlist-tap-1 | 54 |  | 1/1 | 18 | 654 |  |
| 16 | watchlist | 20 |  |  |  | 631 |  |
| 17 | research-policy-path-open | 20 |  | 18/28 | 117 | 645 |  |
| 18 | research-policy-path-tap-1 | 2603 |  | 27/40 | 117 | 680 |  |
| 19 | research-policy-path-tap-2 | 59 |  | 1/1 | 22 | 655 |  |
| 20 | research-policy-path | 22 |  |  |  | 655 |  |
| 21 | product-disclosures-open | 96 |  | 26/31 | 300 | 359 | 1 errors |
| 22 | product-disclosures | 727 |  | 14/22 | 77 | 359 |  |
| 23 | published-td-open | 25 |  | 18/24 | 150 | 383 |  |
| 24 | published-td | 27 |  |  |  | 382 |  |
| 25 | savings-bands-open | 2795 |  | 18/24 | 350 | 492 | 1 errors |
| 26 | savings-bands | 24 |  |  |  | 495 |  |
| 27 | projections-open | 8099 |  | 17/19 | 600 | 222 | 1 errors |
| 28 | projections-scroll | 814 |  | 31/43 | 97 | 242 |  |
| 29 | projections | 22 |  |  |  | 278 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 201 |  | 19/24 | 300 | 496 | 1 errors |
| 31 | product-facts | 814 |  | 31/42 | 77 | 497 |  |
| 32 | rba-open | 22 |  | 14/18 | 150 | 528 |  |
| 33 | rba | 30 |  |  |  | 528 |  |
| 34 | market-open | 25 |  | 27/37 | 89 | 553 |  |
| 35 | market | 19 |  |  |  | 553 |  |
| 36 | rba-response-open | 23 |  | 21/28 | 150 | 568 |  |
| 37 | rba-response | 23 |  |  |  | 608 |  |
| 38 | bank-behaviour-open | 34 |  | 12/13 | 250 | 446 |  |
| 39 | bank-behaviour | 20 |  |  |  | 448 |  |
| 40 | settings-open | 20 |  | 18/26 | 77 | 457 |  |
| 41 | settings | 3075 |  | 58/76 | 85 | 456 |  |
| 42 | settings-changelog-list | 20 |  | 141/211 | 77 | 457 |  |
| 43 | settings-changelog-target | 20 |  |  |  | 455 |  |
| 44 | settings-changelog-close | 19 |  |  |  | 456 |  |
| 45 | td-after-scroll-open | 19 |  | 28/35 | 133 | 489 | boot js-start 529946, layout-mounted 530180, hydrated 530910, splash-hide 530910, cache-read 532737, core-ready 532764, manifest 536904, resolved 536931, market-core 579006, details-cache-read 619065, suitability-built 619065, post-refresh-wait 619319, rows-prepared 761073, search-index-idle 761073, detail-filters-idle 761073, leading-requested 761073, last-intent 761073, pricing-ready 761843, last-rows 761843, rates-ready 762452, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 8, filter-ms 260, sort-runs 1, sort-rows 2696, sort-yields 8, sort-ms 70 |
| 46 | td-after-scroll-scroll | 793 |  | 32/42 | 93 | 494 |  |
| 47 | td-after-scroll | 20 |  |  |  | 492 |  |
| 48 | profile-open | 21 |  | 13/19 | 69 | 494 |  |
| 49 | profile-tap-id | 57 |  | 13/17 | 125 | 494 |  |
| 50 | profile-scroll | 2747 |  |  |  | 495 |  |
| 51 | profile | 20 |  |  |  | 494 |  |
| 52 | product-history-open | 7976 |  | 21/28 | 350 | 498 | 1 errors |
| 53 | product-history | 22 |  |  |  | 499 |  |
| 54 | bank-history-open | 21035 |  | 17/24 | 250 | 544 | no settle |
| 55 | bank-history | 21763 |  |  |  | 655 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 8004 |  | 26/34 | 250 | 522 | 1 errors |
| 57 | mortgage-history-tap-1 | 67 |  | 102/134 | 85 | 567 |  |
| 58 | mortgage-history | 23 |  |  |  | 556 |  |
| 59 | unlisted-savings-filter-open | 25 |  | 25/35 | 150 | 674 | boot js-start 942890, layout-mounted 943117, hydrated 943838, splash-hide 943838, cache-read 946195, core-ready 946223, manifest 948948, resolved 949764, rows-prepared 996405, search-index-idle 996405, detail-filters-idle 996405, leading-requested 996405, last-intent 996405, pricing-ready 997127, last-rows 997127, rates-ready 997713, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 281, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 129 |
| 60 | unlisted-savings-filter-tap-1 | 3281 |  | 19/19 | 150 | 634 |  |
| 61 | unlisted-savings-filter-tap-2 | 11687 |  | 6/7 | 81 | 535 |  |
| 62 | unlisted-savings-filter | 27 |  |  |  | 536 |  |

## Errors

### 1 cold start
```
12-26 01:47:06.202 E/australianrates( 4900): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 01:52:01.673 E/australianrates( 9632): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 01:52:57.862 E/australianrates(10296): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 01:53:29.132 E/australianrates(10720): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 01:54:24.271 E/australianrates(11365): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 01:59:41.261 E/australianrates(14946): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 02:01:17.396 E/australianrates(15953): Not starting debugger since process cannot load the jdwp agent.
```
