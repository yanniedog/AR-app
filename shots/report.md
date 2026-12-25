# App explorer: 1.0.598 (654)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #55 bank-history: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.7 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9350 |  | 43/57 | 350 | 615 | 1 errors; start 2589ms |
| 2 | browse-open | 4819 |  | 14/23 | 150 | 652 |  |
| 3 | browse | 83 |  | 2/2 | 29 | 665 | boot js-start 82166, layout-mounted 82663, cache-read 82759, hydrated 82954, splash-hide 82954, manifest 83536, resolved 84089, core-fetched 86617, core-saved 86964, browse-ready 86993, market-core 87086, details-start 92830, rows-prepared 103189, search-index-idle 103189, detail-filters-idle 103189, leading-requested 103189, last-intent 103189, last-pricing 103699, leading-scoped 111778, leading-page 111778, pricing-ready 121213, last-rows 121213, rates-ready 125586, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 70, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16558, filter-runs 2, filter-rows 36323, filter-yields 33, filter-ms 2315, sort-runs 1, sort-rows 1997, sort-yields 8, sort-ms 1636 |
| 4 | browse-changelog-list | 37 |  |  |  | 674 |  |
| 5 | browse-changelog-target | 30 |  |  |  | 680 |  |
| 6 | browse-changelog-close | 15 |  |  |  | 685 |  |
| 7 | save-alert-open | 4639 |  | 3/3 | 125 | 561 |  |
| 8 | save-alert-tap-contains | 47 |  | 12/16 | 125 | 651 |  |
| 9 | save-alert | 23 |  |  |  | 736 |  |
| 10 | save-alert-dismiss-alert | 49 |  | 1/1 | 125 | 643 |  |
| 11 | watchlist-seed-open | 27 |  | 1/1 | 17 | 659 |  |
| 12 | watchlist-seed-2 | 51 |  | 1/1 | 16 | 685 |  |
| 13 | watchlist-seed-2-dismiss-alert | 17 |  |  |  | 679 |  |
| 14 | watchlist-open | 19 |  | 13/17 | 73 | 694 |  |
| 15 | watchlist-tap-1 | 2231 |  | 1/1 | 32 | 695 |  |
| 16 | watchlist | 17 |  |  |  | 681 |  |
| 17 | research-policy-path-open | 16 |  | 16/27 | 129 | 698 |  |
| 18 | research-policy-path-tap-1 | 67 |  | 24/38 | 73 | 731 |  |
| 19 | research-policy-path-tap-2 | 54 |  | 1/1 | 16 | 708 |  |
| 20 | research-policy-path | 18 |  |  |  | 705 |  |
| 21 | product-disclosures-open | 8070 |  | 30/38 | 250 | 501 | 1 errors |
| 22 | product-disclosures | 753 |  | 30/47 | 73 | 500 |  |
| 23 | published-td-open | 23 |  | 19/28 | 200 | 522 |  |
| 24 | published-td | 17 |  |  |  | 521 |  |
| 25 | savings-bands-open | 7720 |  | 18/30 | 250 | 501 | 1 errors |
| 26 | savings-bands | 18 |  |  |  | 500 |  |
| 27 | projections-open | 8043 |  | 15/21 | 600 | 219 | 1 errors |
| 28 | projections-scroll | 821 |  | 33/47 | 85 | 222 |  |
| 29 | projections | 15 |  |  |  | 286 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 63 |  | 19/28 | 250 | 442 | 1 errors |
| 31 | product-facts | 719 |  | 17/23 | 77 | 381 |  |
| 32 | rba-open | 33 |  | 15/19 | 117 | 414 |  |
| 33 | rba | 17 |  |  |  | 414 |  |
| 34 | market-open | 17 |  | 26/39 | 81 | 439 |  |
| 35 | market | 18 |  |  |  | 438 |  |
| 36 | rba-response-open | 16 |  | 20/32 | 77 | 452 |  |
| 37 | rba-response | 19 |  |  |  | 381 |  |
| 38 | bank-behaviour-open | 17 |  | 16/25 | 150 | 508 |  |
| 39 | bank-behaviour | 25 |  |  |  | 489 |  |
| 40 | settings-open | 16 |  | 14/25 | 69 | 503 |  |
| 41 | settings | 3078 |  | 60/88 | 77 | 508 |  |
| 42 | settings-changelog-list | 15 |  | 128/234 | 69 | 513 |  |
| 43 | settings-changelog-target | 16 |  |  |  | 510 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 510 |  |
| 45 | td-after-scroll-open | 16 |  | 25/34 | 101 | 561 | boot js-start 512640, layout-mounted 512844, hydrated 513451, splash-hide 513451, cache-read 515040, core-ready 515066, manifest 518908, resolved 518955, market-core 559354, details-cache-read 599288, suitability-built 599288, post-refresh-wait 599537, rows-prepared 731887, search-index-idle 731887, detail-filters-idle 731887, leading-requested 731887, last-intent 731887, pricing-ready 732597, last-rows 732597, rates-ready 733177, pricing-starts 1, filter-runs 1, filter-rows 5636, filter-yields 8, filter-ms 207, sort-runs 1, sort-rows 2696, sort-yields 7, sort-ms 92 |
| 46 | td-after-scroll-scroll | 777 |  | 34/48 | 81 | 527 |  |
| 47 | td-after-scroll | 16 |  |  |  | 527 |  |
| 48 | profile-open | 15 |  | 15/23 | 65 | 528 |  |
| 49 | profile-tap-id | 42 |  | 15/17 | 150 | 530 |  |
| 50 | profile-scroll | 2738 |  |  |  | 528 |  |
| 51 | profile | 17 |  |  |  | 528 |  |
| 52 | product-history-open | 189 |  | 18/27 | 350 | 502 | 1 errors |
| 53 | product-history | 19 |  |  |  | 503 |  |
| 54 | bank-history-open | 20083 |  | 17/24 | 250 | 550 | no settle |
| 55 | bank-history | 20096 |  |  |  | 560 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 8013 |  | 27/39 | 300 | 508 | 1 errors |
| 57 | mortgage-history-tap-1 | 20011 |  | 177/291 | 69 | 559 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 17 |  | 8/8 | 65 | 670 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 16 |  | 24/35 | 150 | 513 | boot js-start 897534, layout-mounted 897756, hydrated 898414, splash-hide 898414, cache-read 900470, core-ready 900498, manifest 904209, resolved 904381, details-cache-read 987341, suitability-built 987342, post-refresh-wait 987514, rows-prepared 997022, search-index-idle 997022, detail-filters-idle 997022, leading-requested 997022, last-intent 997022, pricing-ready 997561, last-rows 997561, rates-ready 998070, pricing-starts 1, filter-runs 1, filter-rows 1927, filter-yields 1, filter-ms 74, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 20 |
| 60 | unlisted-savings-filter-tap-1 | 50 |  | 6/6 | 350 | 532 |  |
| 61 | unlisted-savings-filter-tap-2 | 40 |  | 2/2 | 34 | 537 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 535 |  |

## Errors

### 1 cold start
```
12-25 11:46:37.166 E/australianrates( 5075): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 11:51:26.216 E/australianrates( 9744): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 11:52:24.058 E/australianrates(10489): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 11:52:56.796 E/australianrates(10938): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 11:53:48.012 E/australianrates(11581): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 11:58:48.517 E/australianrates(15160): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 12:00:13.027 E/australianrates(16128): Not starting debugger since process cannot load the jdwp agent.
```
