# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 19.8 s loading capture window · loading samples at least 15.5 s apart
- #55 bank-history: 19.7 s loading capture window · loading samples at least 17.6 s apart
- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.9 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10416 |  | 47/67 | 150 | 591 | 1 errors; start 2718ms |
| 2 | browse-open | 28 |  | 16/25 | 133 | 646 |  |
| 3 | browse | 26 |  |  |  | 660 | boot js-start 64415, layout-mounted 64922, cache-read 65049, hydrated 65348, splash-hide 65348, manifest 66728, resolved 66859, core-fetched 69995, core-saved 70351, browse-ready 70382, market-core 70460, details-start 76263, rows-prepared 85988, search-index-idle 85988, detail-filters-idle 85988, leading-requested 85988, last-intent 85988, last-pricing 86547, leading-scoped 89772, leading-page 89772, pricing-ready 95442, last-rows 95442, rates-ready 98708, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8062, filter-runs 2, filter-rows 36294, filter-yields 30, filter-ms 1326, sort-runs 1, sort-rows 1997, sort-yields 8, sort-ms 1604 |
| 4 | browse-changelog-list | 32 |  |  |  | 662 |  |
| 5 | browse-changelog-target | 18 |  |  |  | 668 |  |
| 6 | browse-changelog-close | 4427 |  | 3/3 | 65 | 550 |  |
| 7 | save-alert-open | 15 |  |  |  | 675 |  |
| 8 | save-alert-tap-contains | 50 |  | 14/16 | 85 | 631 |  |
| 9 | save-alert | 15 |  |  |  | 651 |  |
| 10 | save-alert-dismiss-alert | 65 |  | 1/1 | 150 | 670 |  |
| 11 | watchlist-seed-open | 22 |  |  |  | 653 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 16 | 666 |  |
| 13 | watchlist-seed-2-dismiss-alert | 22 |  |  |  | 653 |  |
| 14 | watchlist-open | 16 |  | 10/20 | 93 | 669 |  |
| 15 | watchlist-tap-1 | 40 |  | 1/1 | 16 | 683 |  |
| 16 | watchlist | 16 |  |  |  | 659 |  |
| 17 | research-policy-path-open | 15 |  | 12/27 | 81 | 676 |  |
| 18 | research-policy-path-tap-1 | 2298 |  | 25/41 | 65 | 714 |  |
| 19 | research-policy-path-tap-2 | 39 |  | 1/1 | 16 | 685 |  |
| 20 | research-policy-path | 18 |  |  |  | 683 |  |
| 21 | product-disclosures-open | 7504 |  | 24/40 | 200 | 568 | 1 errors |
| 22 | product-disclosures | 755 |  | 14/26 | 65 | 524 |  |
| 23 | published-td-open | 15 |  | 16/29 | 150 | 547 |  |
| 24 | published-td | 16 |  |  |  | 546 |  |
| 25 | savings-bands-open | 37 |  | 17/27 | 300 | 558 | 1 errors |
| 26 | savings-bands | 17 |  |  |  | 520 |  |
| 27 | projections-open | 95 |  | 18/26 | 500 | 260 | 1 errors |
| 28 | projections-scroll | 761 |  | 28/53 | 65 | 219 |  |
| 29 | projections | 19 |  |  |  | 286 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7514 |  | 14/27 | 300 | 446 | 1 errors |
| 31 | product-facts | 803 |  | 33/54 | 69 | 385 |  |
| 32 | rba-open | 20 |  | 13/21 | 101 | 417 |  |
| 33 | rba | 14 |  |  |  | 417 |  |
| 34 | market-open | 14 |  | 24/43 | 61 | 443 |  |
| 35 | market | 16 |  |  |  | 443 |  |
| 36 | rba-response-open | 15 |  | 17/25 | 150 | 481 |  |
| 37 | rba-response | 18 |  |  |  | 486 |  |
| 38 | bank-behaviour-open | 14 |  | 18/28 | 150 | 498 |  |
| 39 | bank-behaviour | 15 |  |  |  | 499 |  |
| 40 | settings-open | 2591 |  | 13/27 | 65 | 508 |  |
| 41 | settings | 3008 |  | 55/97 | 69 | 507 |  |
| 42 | settings-changelog-list | 13 |  | 112/246 | 61 | 510 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 508 |  |
| 44 | settings-changelog-close | 14 |  |  |  | 509 |  |
| 45 | td-after-scroll-open | 17 |  | 24/37 | 113 | 522 | boot js-start 464752, layout-mounted 464944, hydrated 464944, splash-hide 464944, cache-read 466780, core-ready 466801, manifest 470408, resolved 470425, market-core 514243, details-cache-read 536623, suitability-built 536623, post-refresh-wait 536832, rows-prepared 686150, search-index-idle 686150, detail-filters-idle 686150, leading-requested 686150, last-intent 686150, pricing-ready 686823, last-rows 686823, rates-ready 687396, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 7, filter-ms 218, sort-runs 1, sort-rows 2696, sort-yields 7, sort-ms 94 |
| 46 | td-after-scroll-scroll | 795 |  | 34/52 | 65 | 524 |  |
| 47 | td-after-scroll | 15 |  |  |  | 524 |  |
| 48 | profile-open | 13 |  | 14/26 | 73 | 526 |  |
| 49 | profile-tap-id | 38 |  | 15/18 | 109 | 526 |  |
| 50 | profile-scroll | 2749 |  |  |  | 526 |  |
| 51 | profile | 14 |  |  |  | 526 |  |
| 52 | product-history-open | 108 |  | 20/28 | 250 | 591 | 1 errors |
| 53 | product-history | 17 |  |  |  | 522 |  |
| 54 | bank-history-open | 20318 |  | 22/26 | 150 | 570 | no settle |
| 55 | bank-history | 21840 |  |  |  | 439 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7086 |  | 24/39 | 150 | 472 | 1 errors |
| 57 | mortgage-history-tap-1 | 22072 |  | 190/336 | 65 | 439 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 14 |  |  |  | 423 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 15 |  |  |  | 546 |  |
| 60 | unlisted-savings-filter-tap-1 | 37 |  | 31/47 | 150 | 561 | boot js-start 851406, layout-mounted 851617, hydrated 852107, splash-hide 852107, cache-read 853578, core-ready 853621, manifest 856953, resolved 856967, details-cache-read 925692, suitability-built 925693, post-refresh-wait 925936, rows-prepared 961907, search-index-idle 961907, detail-filters-idle 961907, leading-requested 961907, last-intent 961907, pricing-ready 962444, last-rows 962444, rates-ready 962792, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 2, filter-ms 118, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 29 |
| 61 | unlisted-savings-filter-tap-2 | 36 |  | 2/2 | 48 | 563 |  |
| 62 | unlisted-savings-filter | 13 |  |  |  | 558 |  |

## Errors

### 1 cold start
```
12-25 18:21:33.428 E/australianrates( 4713): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-25 18:26:09.277 E/australianrates( 9490): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-25 18:27:03.785 E/australianrates(10322): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-25 18:27:30.527 E/australianrates(10750): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-25 18:28:14.411 E/australianrates(11335): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-25 18:33:15.151 E/australianrates(15059): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-25 18:34:41.251 E/australianrates(16163): Not starting debugger since process cannot load the jdwp agent.
```
