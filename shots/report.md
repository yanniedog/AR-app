# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.9 s apart
- #57 mortgage-history-tap-1: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #55 bank-history: 16.0 s loading capture window · loading samples at least 11.3 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15521 |  | 43/57 | 150 | 568 | 1 errors; start 3194ms |
| 2 | browse-open | 61 |  | 17/25 | 113 | 608 |  |
| 3 | browse | 31 |  |  |  | 617 | boot js-start 74148, layout-mounted 74589, cache-read 74797, hydrated 75149, splash-hide 75149, manifest 76674, resolved 76763, core-fetched 80461, core-saved 81121, browse-ready 81259, market-core 81474, details-start 88952, rows-prepared 99809, search-index-idle 99809, detail-filters-idle 99809, leading-requested 99809, last-intent 99809, last-pricing 100409, leading-scoped 104197, leading-page 104197, pricing-ready 110775, last-rows 110775, rates-ready 113617, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9531, filter-runs 2, filter-rows 34851, filter-yields 29, filter-ms 1832, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 760 |
| 4 | browse-changelog-list | 22 |  |  |  | 635 |  |
| 5 | browse-changelog-target | 17 |  |  |  | 630 |  |
| 6 | browse-changelog-close | 60 |  |  |  | 648 |  |
| 7 | save-alert-open | 23 |  |  |  | 754 |  |
| 8 | save-alert-tap-contains | 53 |  | 14/17 | 105 | 851 |  |
| 9 | save-alert | 23 |  |  |  | 590 |  |
| 10 | save-alert-dismiss-alert | 62 |  | 1/1 | 200 | 602 |  |
| 11 | watchlist-seed-open | 22 |  | 1/1 | 32 | 630 |  |
| 12 | watchlist-seed-2 | 2319 |  | 3/3 | 250 | 682 |  |
| 13 | watchlist-seed-2-dismiss-alert | 23 |  |  |  | 702 |  |
| 14 | watchlist-open | 16 |  | 14/20 | 97 | 696 |  |
| 15 | watchlist-tap-1 | 42 |  | 0/1 | 13 | 695 |  |
| 16 | watchlist | 17 |  |  |  | 670 |  |
| 17 | research-policy-path-open | 17 |  | 21/24 | 113 | 684 |  |
| 18 | research-policy-path-tap-1 | 2319 |  | 27/41 | 69 | 720 |  |
| 19 | research-policy-path-tap-2 | 48 |  | 0/1 | 14 | 693 |  |
| 20 | research-policy-path | 19 |  |  |  | 693 |  |
| 21 | product-disclosures-open | 7492 |  | 29/41 | 150 | 462 | 1 errors |
| 22 | product-disclosures | 773 |  | 35/50 | 81 | 460 |  |
| 23 | published-td-open | 17 |  | 22/28 | 200 | 482 |  |
| 24 | published-td | 23 |  |  |  | 481 |  |
| 25 | savings-bands-open | 2755 |  | 20/27 | 300 | 456 | 1 errors |
| 26 | savings-bands | 24 |  |  |  | 458 |  |
| 27 | projections-open | 169 |  | 16/21 | 500 | 241 | 1 errors |
| 28 | projections-scroll | 773 |  | 30/47 | 73 | 203 |  |
| 29 | projections | 18 |  |  |  | 278 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 96 |  | 20/27 | 350 | 517 | 1 errors |
| 31 | product-facts | 791 |  | 16/26 | 61 | 477 |  |
| 32 | rba-open | 26 |  | 11/19 | 150 | 506 |  |
| 33 | rba | 20 |  |  |  | 507 |  |
| 34 | market-open | 18 |  | 30/43 | 81 | 371 |  |
| 35 | market | 23 |  |  |  | 370 |  |
| 36 | rba-response-open | 17 |  | 24/37 | 150 | 343 |  |
| 37 | rba-response | 18 |  |  |  | 432 |  |
| 38 | bank-behaviour-open | 27 |  | 13/23 | 150 | 450 |  |
| 39 | bank-behaviour | 18 |  |  |  | 440 |  |
| 40 | settings-open | 19 |  | 13/22 | 73 | 452 |  |
| 41 | settings | 3045 |  | 49/74 | 77 | 454 |  |
| 42 | settings-changelog-list | 16 |  | 128/237 | 69 | 461 |  |
| 43 | settings-changelog-target | 16 |  |  |  | 458 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 459 |  |
| 45 | td-after-scroll-open | 17 |  | 22/35 | 133 | 509 | boot js-start 493907, layout-mounted 494122, hydrated 494711, splash-hide 494711, cache-read 496283, core-ready 496307, manifest 500299, resolved 500314, market-core 539876, details-cache-read 572594, suitability-built 572595, post-refresh-wait 572832, rows-prepared 713897, search-index-idle 713897, detail-filters-idle 713897, leading-requested 713897, last-intent 713897, pricing-ready 714582, last-rows 714582, rates-ready 715037, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 8, filter-ms 183, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 25 |
| 46 | td-after-scroll-scroll | 766 |  | 35/46 | 77 | 515 |  |
| 47 | td-after-scroll | 16 |  |  |  | 514 |  |
| 48 | profile-open | 17 |  | 15/23 | 85 | 519 |  |
| 49 | profile-tap-id | 43 |  | 16/17 | 117 | 519 |  |
| 50 | profile-scroll | 2752 |  |  |  | 519 |  |
| 51 | profile | 16 |  |  |  | 519 |  |
| 52 | product-history-open | 7710 |  | 21/30 | 350 | 462 | 1 errors |
| 53 | product-history | 18 |  |  |  | 463 |  |
| 54 | bank-history-open | 20202 |  | 18/25 | 200 | 510 | no settle |
| 55 | bank-history | 20458 |  | 4/4 | 81 | 639 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7380 |  | 28/39 | 350 | 373 | 1 errors |
| 57 | mortgage-history-tap-1 | 20137 |  | 196/316 | 73 | 433 | no settle; not found: {"label":"30 days"} |
| 58 | mortgage-history | 18 |  | 8/9 | 85 | 690 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 19 |  | 21/32 | 200 | 493 | boot js-start 886522, layout-mounted 886733, hydrated 887340, splash-hide 887340, cache-read 889343, core-ready 889370, manifest 892044, resolved 892062, details-cache-read 969851, suitability-built 969852, post-refresh-wait 970535, rows-prepared 985440, search-index-idle 985440, detail-filters-idle 985440, leading-requested 985440, last-intent 985440, pricing-ready 986030, last-rows 986030, rates-ready 986462, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 128, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 7 |
| 60 | unlisted-savings-filter-tap-1 | 42 |  | 6/6 | 300 | 524 |  |
| 61 | unlisted-savings-filter-tap-2 | 49 |  | 2/2 | 42 | 527 |  |
| 62 | unlisted-savings-filter | 20 |  |  |  | 519 |  |
| 63 | settings-optional-reporting-open | 17 |  | 18/25 | 129 | 532 |  |
| 64 | settings-optional-reporting-tap-1 | 44 |  | 77/130 | 73 | 530 |  |
| 65 | settings-optional-reporting | 17 |  |  |  | 527 |  |

## Errors

### 1 cold start
```
01-02 11:23:08.060 E/australianrates( 4679): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 11:27:56.809 E/australianrates( 9475): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 11:28:53.429 E/australianrates(10172): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 11:29:22.650 E/australianrates(10694): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 11:30:08.583 E/australianrates(11256): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 11:35:09.755 E/australianrates(14810): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 11:36:41.064 E/australianrates(15788): Not starting debugger since process cannot load the jdwp agent.
```
