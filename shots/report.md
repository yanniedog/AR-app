# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.8 s loading capture window · loading samples at least 17.8 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8391 |  | 44/64 | 125 | 618 | 1 errors; start 1818ms |
| 2 | browse-open | 21 |  | 17/27 | 89 | 678 | boot js-start 66637, layout-mounted 66852, cache-read 66934, hydrated 67013, splash-hide 67013, manifest 67970, resolved 68041, core-fetched 70224, core-saved 70652, browse-ready 70690, market-core 70765, details-start 76083, rows-prepared 87707, search-index-idle 87707, detail-filters-idle 87707, leading-requested 87707, last-intent 87707, last-pricing 87986, leading-scoped 89082, leading-page 89082, pricing-ready 91326, last-rows 91326, rates-ready 92619, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2725, filter-runs 2, filter-rows 36294, filter-yields 21, filter-ms 935, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 223 |
| 3 | browse | 32 |  |  |  | 672 |  |
| 4 | browse-changelog-list | 17 |  |  |  | 680 |  |
| 5 | browse-changelog-target | 18 |  | 3/3 | 93 | 811 |  |
| 6 | browse-changelog-close | 14 |  |  |  | 621 |  |
| 7 | save-alert-open | 4490 |  | 2/2 | 150 | 723 |  |
| 8 | save-alert-tap-contains | 50 |  | 11/18 | 93 | 737 |  |
| 9 | save-alert | 16 |  |  |  | 711 |  |
| 10 | save-alert-dismiss-alert | 47 |  | 2/2 | 93 | 728 |  |
| 11 | watchlist-seed-open | 15 |  | 1/1 | 15 | 704 |  |
| 12 | watchlist-seed-2 | 41 |  | 1/1 | 16 | 727 |  |
| 13 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 711 |  |
| 14 | watchlist-open | 14 |  | 11/21 | 57 | 715 |  |
| 15 | watchlist-tap-1 | 37 |  | 0/1 | 15 | 702 |  |
| 16 | watchlist | 16 |  |  |  | 702 |  |
| 17 | research-policy-path-open | 14 |  | 15/29 | 81 | 716 |  |
| 18 | research-policy-path-tap-1 | 35 |  | 22/42 | 61 | 752 |  |
| 19 | research-policy-path-tap-2 | 37 |  | 0/1 | 12 | 724 |  |
| 20 | research-policy-path | 15 |  |  |  | 723 |  |
| 21 | product-disclosures-open | 7568 |  | 24/43 | 117 | 446 | 1 errors |
| 22 | product-disclosures | 763 |  | 29/56 | 61 | 386 |  |
| 23 | published-td-open | 16 |  | 16/28 | 150 | 412 |  |
| 24 | published-td | 16 |  |  |  | 406 |  |
| 25 | savings-bands-open | 7742 |  | 18/29 | 250 | 498 | 1 errors |
| 26 | savings-bands | 17 |  |  |  | 500 |  |
| 27 | projections-open | 7345 |  | 16/24 | 250 | 221 | 1 errors |
| 28 | projections-scroll | 751 |  | 29/52 | 61 | 226 |  |
| 29 | projections | 14 |  |  |  | 276 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7316 |  | 20/30 | 250 | 583 | 1 errors |
| 31 | product-facts | 805 |  | 29/58 | 61 | 523 |  |
| 32 | rba-open | 14 |  | 11/22 | 77 | 555 |  |
| 33 | rba | 16 |  |  |  | 557 |  |
| 34 | market-open | 87 |  | 29/55 | 65 | 608 |  |
| 35 | market | 19 |  |  |  | 435 |  |
| 36 | rba-response-open | 13 |  | 15/31 | 85 | 450 |  |
| 37 | rba-response | 15 |  |  |  | 449 |  |
| 38 | bank-behaviour-open | 14 |  | 18/28 | 109 | 469 |  |
| 39 | bank-behaviour | 15 |  |  |  | 461 |  |
| 40 | settings-open | 14 |  | 12/24 | 65 | 474 |  |
| 41 | settings | 3001 |  | 48/105 | 65 | 471 |  |
| 42 | settings-changelog-list | 13 |  | 101/249 | 48 | 476 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 474 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 475 |  |
| 45 | td-after-scroll-open | 14 |  | 24/38 | 81 | 540 | boot js-start 477212, layout-mounted 477373, hydrated 477892, splash-hide 477892, cache-read 479381, core-ready 479401, manifest 482989, resolved 483002, market-core 528087, details-cache-read 534589, suitability-built 534589, post-refresh-wait 534613, rows-prepared 697620, search-index-idle 697620, detail-filters-idle 697620, leading-requested 697620, last-intent 697620, pricing-ready 698112, last-rows 698112, rates-ready 698482, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 5, filter-ms 118, sort-runs 1, sort-rows 2696, sort-yields 5, sort-ms 30 |
| 46 | td-after-scroll-scroll | 783 |  | 30/55 | 65 | 538 |  |
| 47 | td-after-scroll | 14 |  |  |  | 535 |  |
| 48 | profile-open | 13 |  | 11/26 | 53 | 542 |  |
| 49 | profile-tap-id | 35 |  | 13/16 | 133 | 541 |  |
| 50 | profile-scroll | 2747 |  |  |  | 541 |  |
| 51 | profile | 13 |  |  |  | 540 |  |
| 52 | product-history-open | 5981 |  | 17/27 | 200 | 571 | 1 errors |
| 53 | product-history | 13 |  |  |  | 526 |  |
| 54 | bank-history-open | 22041 |  | 15/23 | 150 | 400 | no settle |
| 55 | bank-history | 14 |  | 4/4 | 65 | 438 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 6690 |  | 25/43 | 150 | 456 | 1 errors |
| 57 | mortgage-history-tap-1 | 34 |  | 83/156 | 61 | 457 |  |
| 58 | mortgage-history | 13 |  |  |  | 462 |  |
| 59 | unlisted-savings-filter-open | 14 |  | 25/32 | 109 | 653 | boot js-start 850533, layout-mounted 850698, hydrated 851222, splash-hide 851222, cache-read 852432, core-ready 852496, manifest 855398, resolved 855472, rows-prepared 898961, search-index-idle 898961, detail-filters-idle 898961, leading-requested 898961, last-intent 898961, pricing-ready 899382, last-rows 899382, rates-ready 899832, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 156, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 83 |
| 60 | unlisted-savings-filter-tap-1 | 35 |  | 13/15 | 150 | 508 |  |
| 61 | unlisted-savings-filter-tap-2 | 35 |  | 2/2 | 32 | 507 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 510 |  |

## Errors

### 1 cold start
```
12-26 04:24:41.796 E/australianrates( 4776): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 04:29:16.959 E/australianrates( 9331): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 04:30:11.167 E/australianrates(10041): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 04:30:43.111 E/australianrates(10599): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 04:31:32.817 E/australianrates(11228): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 04:36:32.306 E/australianrates(14855): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 04:37:46.194 E/australianrates(15729): Not starting debugger since process cannot load the jdwp agent.
```
