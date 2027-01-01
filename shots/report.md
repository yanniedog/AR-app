# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 18.3 s loading capture window · loading samples at least 16.1 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10150 |  | 43/55 | 250 | 567 | 1 errors; start 2615ms |
| 2 | browse-open | 51 |  | 20/25 | 150 | 607 |  |
| 3 | browse | 60 |  |  |  | 615 | boot js-start 83115, layout-mounted 83596, cache-read 83752, hydrated 83949, splash-hide 83949, manifest 84996, resolved 85100, core-fetched 88067, core-saved 88523, browse-ready 88565, market-core 88672, details-start 94477, rows-prepared 104881, search-index-idle 104881, detail-filters-idle 104881, leading-requested 104881, last-intent 104881, last-pricing 105597, leading-scoped 108776, leading-page 108776, pricing-ready 116961, last-rows 116961, rates-ready 121783, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10434, filter-runs 2, filter-rows 34851, filter-yields 31, filter-ms 3918, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 554 |
| 4 | browse-changelog-list | 45 |  |  |  | 625 |  |
| 5 | browse-changelog-target | 38 |  |  |  | 631 |  |
| 6 | browse-changelog-close | 21 |  | 3/3 | 105 | 571 |  |
| 7 | save-alert-open | 21 |  |  |  | 683 |  |
| 8 | save-alert-tap-contains | 73 |  | 12/13 | 129 | 600 |  |
| 9 | save-alert | 20 |  |  |  | 611 |  |
| 10 | save-alert-dismiss-alert | 81 |  | 2/2 | 150 | 652 |  |
| 11 | watchlist-seed-open | 26 |  |  |  | 636 |  |
| 12 | watchlist-seed-2 | 66 |  | 1/1 | 18 | 651 |  |
| 13 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 634 |  |
| 14 | watchlist-open | 18 |  | 12/20 | 117 | 651 |  |
| 15 | watchlist-tap-1 | 49 |  | 1/1 | 32 | 661 |  |
| 16 | watchlist | 21 |  |  |  | 640 |  |
| 17 | research-policy-path-open | 20 |  | 21/28 | 150 | 656 |  |
| 18 | research-policy-path-tap-1 | 61 |  | 26/35 | 97 | 663 |  |
| 19 | research-policy-path-tap-2 | 51 |  | 0/1 | 15 | 639 |  |
| 20 | research-policy-path | 22 |  |  |  | 639 |  |
| 21 | product-disclosures-open | 74 |  | 31/37 | 200 | 465 | 1 errors |
| 22 | product-disclosures | 877 |  | 32/44 | 81 | 464 |  |
| 23 | published-td-open | 19 |  | 22/26 | 200 | 487 |  |
| 24 | published-td | 25 |  |  |  | 487 |  |
| 25 | savings-bands-open | 8400 |  | 20/27 | 350 | 471 | 1 errors |
| 26 | savings-bands | 21 |  |  |  | 465 |  |
| 27 | projections-open | 8115 |  | 17/22 | 450 | 214 | 1 errors |
| 28 | projections-scroll | 767 |  | 28/45 | 81 | 235 |  |
| 29 | projections | 18 |  |  |  | 282 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 8359 |  | 23/31 | 200 | 464 | 1 errors |
| 31 | product-facts | 829 |  | 30/45 | 85 | 465 |  |
| 32 | rba-open | 27 |  | 12/19 | 117 | 497 |  |
| 33 | rba | 20 |  |  |  | 498 |  |
| 34 | market-open | 26 |  | 29/36 | 85 | 522 |  |
| 35 | market | 20 |  | 11/17 | 73 | 424 |  |
| 36 | rba-response-open | 2333 |  | 18/26 | 150 | 423 |  |
| 37 | rba-response | 19 |  |  |  | 418 |  |
| 38 | bank-behaviour-open | 19 |  | 15/20 | 300 | 425 |  |
| 39 | bank-behaviour | 20 |  |  |  | 430 |  |
| 40 | settings-open | 19 |  | 15/20 | 81 | 440 |  |
| 41 | settings | 3107 |  | 57/79 | 81 | 434 |  |
| 42 | settings-changelog-list | 18 |  | 140/218 | 77 | 437 |  |
| 43 | settings-changelog-target | 18 |  |  |  | 434 |  |
| 44 | settings-changelog-close | 18 |  |  |  | 436 |  |
| 45 | td-after-scroll-open | 19 |  | 27/34 | 97 | 470 | boot js-start 511760, layout-mounted 511987, hydrated 512189, splash-hide 512189, cache-read 514301, core-ready 514324, manifest 518056, resolved 518493, market-core 565336, details-cache-read 579554, suitability-built 579554, post-refresh-wait 579578, rows-prepared 744700, search-index-idle 744700, detail-filters-idle 744700, leading-requested 744700, last-intent 744700, pricing-ready 745358, last-rows 745358, rates-ready 745803, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 5, filter-ms 200, sort-runs 1, sort-rows 1813, sort-yields 4, sort-ms 22 |
| 46 | td-after-scroll-scroll | 716 |  | 18/23 | 77 | 470 |  |
| 47 | td-after-scroll | 19 |  |  |  | 471 |  |
| 48 | profile-open | 18 |  | 16/20 | 89 | 472 |  |
| 49 | profile-tap-id | 48 |  | 15/16 | 133 | 473 |  |
| 50 | profile-scroll | 2759 |  |  |  | 473 |  |
| 51 | profile | 19 |  |  |  | 472 |  |
| 52 | product-history-open | 7532 |  | 23/28 | 300 | 471 | 1 errors |
| 53 | product-history | 21 |  |  |  | 470 |  |
| 54 | bank-history-open | 20582 |  | 20/26 | 150 | 519 | no settle |
| 55 | bank-history | 2920 |  | 4/6 | 101 | 647 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7720 |  | 30/40 | 250 | 504 | 1 errors |
| 57 | mortgage-history-tap-1 | 13720 |  | 209/298 | 81 | 688 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 18 |  |  |  | 454 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 4614 |  | 20/28 | 150 | 501 | boot js-start 909759, layout-mounted 909984, hydrated 910138, splash-hide 910138, cache-read 912564, core-ready 912590, manifest 915215, resolved 915327, details-cache-read 982291, suitability-built 982291, post-refresh-wait 982866, rows-prepared 1019543, search-index-idle 1019543, detail-filters-idle 1019543, leading-requested 1019543, last-intent 1019543, pricing-ready 1020193, last-rows 1020193, rates-ready 1020597, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 160, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 11 |
| 60 | unlisted-savings-filter-tap-1 | 46 |  | 16/17 | 150 | 509 |  |
| 61 | unlisted-savings-filter-tap-2 | 54 |  | 2/2 | 32 | 512 |  |
| 62 | unlisted-savings-filter | 20 |  |  |  | 508 |  |
| 63 | settings-optional-reporting-open | 18 |  | 17/24 | 150 | 522 |  |
| 64 | settings-optional-reporting-tap-1 | 52 |  | 69/98 | 81 | 519 |  |
| 65 | settings-optional-reporting | 19 |  |  |  | 519 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 14:22:03.793 E/australianrates( 4935): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 14:26:51.352 E/australianrates( 9542): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 14:27:45.800 E/australianrates(10183): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 14:28:19.653 E/australianrates(10619): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 14:29:13.105 E/australianrates(11256): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 14:34:29.123 E/australianrates(14837): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 14:35:51.122 E/australianrates(15714): Not starting debugger since process cannot load the jdwp agent.
```
