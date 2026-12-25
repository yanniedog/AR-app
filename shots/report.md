# App explorer: 1.0.600 (656)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 18.1 s loading capture window · loading samples at least 16.0 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9491 |  | 45/64 | 300 | 623 | 1 errors; start 2518ms |
| 2 | browse-open | 2674 |  | 17/25 | 200 | 674 | boot js-start 72301, layout-mounted 72807, cache-read 72893, hydrated 73092, splash-hide 73092, manifest 74071, resolved 74356, core-fetched 76587, core-saved 77029, browse-ready 77081, market-core 77271, details-start 82523, rows-prepared 94017, search-index-idle 94017, detail-filters-idle 94017, leading-requested 94017, last-intent 94017, last-pricing 94504, leading-scoped 100316, leading-page 100316, pricing-ready 102398, last-rows 102398, rates-ready 103958, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6997, filter-runs 2, filter-rows 36323, filter-yields 24, filter-ms 859, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 529 |
| 3 | browse | 38 |  |  |  | 674 |  |
| 4 | browse-changelog-list | 25 |  |  |  | 681 |  |
| 5 | browse-changelog-target | 27 |  | 3/3 | 101 | 703 |  |
| 6 | browse-changelog-close | 43 |  |  |  | 915 |  |
| 7 | save-alert-open | 19 |  |  |  | 654 |  |
| 8 | save-alert-tap-contains | 63 |  | 13/15 | 150 | 672 |  |
| 9 | save-alert | 24 |  | 0/1 | 19 | 770 |  |
| 10 | save-alert-dismiss-alert | 60 |  | 1/1 | 117 | 734 |  |
| 11 | watchlist-seed-open | 18 |  | 1/1 | 32 | 748 |  |
| 12 | watchlist-seed-2 | 51 |  | 1/1 | 21 | 727 |  |
| 13 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 750 |  |
| 14 | watchlist-open | 18 |  | 10/19 | 61 | 734 |  |
| 15 | watchlist-tap-1 | 53 |  | 1/1 | 18 | 738 |  |
| 16 | watchlist | 17 |  |  |  | 724 |  |
| 17 | research-policy-path-open | 18 |  | 13/25 | 133 | 738 |  |
| 18 | research-policy-path-tap-1 | 59 |  | 21/39 | 69 | 772 |  |
| 19 | research-policy-path-tap-2 | 48 |  | 1/1 | 18 | 746 |  |
| 20 | research-policy-path | 25 |  |  |  | 745 |  |
| 21 | product-disclosures-open | 208 |  | 29/39 | 200 | 508 | 1 errors |
| 22 | product-disclosures | 755 |  | 15/25 | 61 | 504 |  |
| 23 | published-td-open | 19 |  | 17/27 | 250 | 528 |  |
| 24 | published-td | 19 |  |  |  | 524 |  |
| 25 | savings-bands-open | 7736 |  | 18/29 | 350 | 499 | 1 errors |
| 26 | savings-bands | 24 |  |  |  | 503 |  |
| 27 | projections-open | 7784 |  | 21/27 | 350 | 223 | 1 errors |
| 28 | projections-scroll | 752 |  | 27/50 | 81 | 235 |  |
| 29 | projections | 18 |  |  |  | 288 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7401 |  | 16/26 | 250 | 504 | 1 errors |
| 31 | product-facts | 771 |  | 30/52 | 73 | 506 |  |
| 32 | rba-open | 22 |  | 14/21 | 89 | 540 |  |
| 33 | rba | 21 |  |  |  | 541 |  |
| 34 | market-open | 23 |  | 26/39 | 81 | 495 |  |
| 35 | market | 20 |  | 11/18 | 61 | 447 |  |
| 36 | rba-response-open | 31 |  | 17/26 | 150 | 454 |  |
| 37 | rba-response | 17 |  |  |  | 440 |  |
| 38 | bank-behaviour-open | 18 |  | 16/25 | 150 | 450 |  |
| 39 | bank-behaviour | 18 |  |  |  | 457 |  |
| 40 | settings-open | 18 |  | 15/25 | 61 | 460 |  |
| 41 | settings | 3093 |  | 56/95 | 73 | 458 |  |
| 42 | settings-changelog-list | 17 |  | 128/246 | 65 | 460 |  |
| 43 | settings-changelog-target | 16 |  |  |  | 458 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 459 |  |
| 45 | td-after-scroll-open | 15 |  | 25/35 | 109 | 513 | boot js-start 493017, layout-mounted 493226, hydrated 493844, splash-hide 493844, cache-read 495532, core-ready 495554, manifest 499187, resolved 499209, market-core 545685, details-cache-read 557635, suitability-built 557635, post-refresh-wait 557678, rows-prepared 720726, search-index-idle 720726, detail-filters-idle 720726, leading-requested 720726, last-intent 720726, pricing-ready 721356, last-rows 721356, rates-ready 721780, pricing-starts 1, filter-runs 1, filter-rows 5636, filter-yields 6, filter-ms 170, sort-runs 1, sort-rows 2696, sort-yields 5, sort-ms 31 |
| 46 | td-after-scroll-scroll | 734 |  | 32/48 | 73 | 509 |  |
| 47 | td-after-scroll | 17 |  |  |  | 508 |  |
| 48 | profile-open | 17 |  | 14/23 | 69 | 514 |  |
| 49 | profile-tap-id | 41 |  | 14/17 | 150 | 512 |  |
| 50 | profile-scroll | 2750 |  |  |  | 512 |  |
| 51 | profile | 17 |  |  |  | 512 |  |
| 52 | product-history-open | 59 |  | 21/30 | 200 | 415 | 1 errors |
| 53 | product-history | 21 |  |  |  | 393 |  |
| 54 | bank-history-open | 20313 |  | 17/26 | 117 | 444 | no settle |
| 55 | bank-history | 4632 |  | 3/4 | 65 | 480 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7275 |  | 28/44 | 150 | 540 | 1 errors |
| 57 | mortgage-history-tap-1 | 9088 |  | 172/298 | 65 | 459 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 18 |  |  |  | 537 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 5024 |  | 20/32 | 150 | 582 | boot js-start 879382, layout-mounted 879588, hydrated 879735, splash-hide 879735, cache-read 881945, core-ready 881969, manifest 884579, resolved 884616, details-cache-read 946785, suitability-built 946785, post-refresh-wait 947301, rows-prepared 982138, search-index-idle 982138, detail-filters-idle 982138, leading-requested 982138, last-intent 982138, pricing-ready 982717, last-rows 982717, rates-ready 983043, pricing-starts 1, filter-runs 1, filter-rows 1927, filter-yields 1, filter-ms 85, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 3 |
| 60 | unlisted-savings-filter-tap-1 | 42 |  | 18/20 | 133 | 593 |  |
| 61 | unlisted-savings-filter-tap-2 | 46 |  | 2/2 | 46 | 596 |  |
| 62 | unlisted-savings-filter | 18 |  |  |  | 592 |  |

## Errors

### 1 cold start
```
12-25 12:51:48.024 E/australianrates( 4868): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 12:56:32.011 E/australianrates( 9557): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 12:57:23.895 E/australianrates(10211): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 12:57:57.162 E/australianrates(10797): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 12:58:49.134 E/australianrates(11454): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 13:03:58.670 E/australianrates(15083): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 13:05:15.783 E/australianrates(15959): Not starting debugger since process cannot load the jdwp agent.
```
