# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.6 s loading capture window · loading samples at least 17.6 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9749 |  | 79/106 | 129 | 566 | 4 errors; start 2455ms |
| 2 | browse-open | 49 |  | 15/23 | 150 | 599 |  |
| 3 | browse | 32 |  |  |  | 613 | boot js-start 64923, layout-mounted 65273, cache-read 65442, hydrated 65626, splash-hide 65626, manifest 67041, resolved 67070, core-fetched 69859, core-saved 70279, browse-ready 70312, market-core 70384, details-start 77294, rows-prepared 87115, search-index-idle 87115, detail-filters-idle 87115, leading-requested 87115, last-intent 87115, last-pricing 87452, leading-scoped 88919, leading-page 88919, pricing-ready 98777, last-rows 98777, rates-ready 101816, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10579, filter-runs 2, filter-rows 34851, filter-yields 28, filter-ms 2146, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 564 |
| 4 | browse-changelog-list | 22 |  |  |  | 626 |  |
| 5 | browse-changelog-target | 13 |  |  |  | 631 |  |
| 6 | browse-changelog-close | 14 |  | 3/3 | 81 | 570 |  |
| 7 | save-alert-open | 13 |  |  |  | 585 |  |
| 8 | save-alert-tap-contains | 77 |  | 14/17 | 85 | 607 |  |
| 9 | save-alert | 16 |  |  |  | 623 |  |
| 10 | save-alert-dismiss-alert | 54 |  | 2/3 | 150 | 618 |  |
| 11 | watchlist-seed-open | 15 |  | 0/1 | 10 | 638 |  |
| 12 | watchlist-seed-2 | 45 |  | 1/1 | 16 | 611 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 602 |  |
| 14 | watchlist-open | 13 |  | 11/20 | 81 | 617 |  |
| 15 | watchlist-tap-1 | 40 |  | 1/1 | 16 | 623 |  |
| 16 | watchlist | 14 |  |  |  | 608 |  |
| 17 | research-policy-path-open | 15 |  | 12/23 | 65 | 624 |  |
| 18 | research-policy-path-tap-1 | 39 |  | 24/42 | 65 | 662 |  |
| 19 | research-policy-path-tap-2 | 32 |  | 1/1 | 17 | 634 |  |
| 20 | research-policy-path | 14 |  |  |  | 632 |  |
| 21 | product-disclosures-open | 8004 |  | 26/41 | 150 | 499 | 1 errors |
| 22 | product-disclosures | 759 |  | 34/54 | 65 | 479 |  |
| 23 | published-td-open | 14 |  | 21/29 | 150 | 502 |  |
| 24 | published-td | 15 |  |  |  | 501 |  |
| 25 | savings-bands-open | 7973 |  | 20/26 | 250 | 458 | 1 errors |
| 26 | savings-bands | 20 |  |  |  | 459 |  |
| 27 | projections-open | 42 |  | 17/25 | 300 | 231 | 2 errors |
| 28 | projections-scroll | 787 |  | 28/54 | 81 | 175 |  |
| 29 | projections | 14 |  |  |  | 280 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 68 |  | 19/32 | 150 | 479 | 1 errors |
| 31 | product-facts | 728 |  | 30/53 | 65 | 478 |  |
| 32 | rba-open | 45 |  | 13/23 | 61 | 510 |  |
| 33 | rba | 15 |  |  |  | 512 |  |
| 34 | market-open | 73 |  | 25/39 | 73 | 366 |  |
| 35 | market | 19 |  |  |  | 411 |  |
| 36 | rba-response-open | 16 |  | 18/29 | 117 | 437 |  |
| 37 | rba-response | 19 |  |  |  | 433 |  |
| 38 | bank-behaviour-open | 13 |  | 15/26 | 101 | 442 |  |
| 39 | bank-behaviour | 13 |  |  |  | 443 |  |
| 40 | settings-open | 19 |  | 12/26 | 73 | 455 |  |
| 41 | settings | 2921 |  | 48/93 | 69 | 458 |  |
| 42 | settings-changelog-list | 15 |  | 111/248 | 57 | 460 |  |
| 43 | settings-changelog-target | 13 |  |  |  | 458 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 459 |  |
| 45 | td-after-scroll-open | 13 |  | 26/37 | 121 | 511 | boot js-start 461904, layout-mounted 462067, hydrated 462522, splash-hide 462522, cache-read 463783, core-ready 463802, manifest 467481, resolved 467519, market-core 505959, details-cache-read 526703, suitability-built 526703, post-refresh-wait 527225, rows-prepared 674606, search-index-idle 674606, detail-filters-idle 674606, leading-requested 674606, last-intent 674606, pricing-ready 675148, last-rows 675149, rates-ready 675512, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 7, filter-ms 141, sort-runs 1, sort-rows 1813, sort-yields 4, sort-ms 23 |
| 46 | td-after-scroll-scroll | 778 |  | 32/53 | 69 | 519 |  |
| 47 | td-after-scroll | 14 |  |  |  | 519 |  |
| 48 | profile-open | 12 |  | 14/27 | 57 | 524 |  |
| 49 | profile-tap-id | 40 |  | 15/17 | 133 | 524 |  |
| 50 | profile-scroll | 2746 |  |  |  | 525 |  |
| 51 | profile | 13 |  |  |  | 524 |  |
| 52 | product-history-open | 144 |  | 18/29 | 250 | 521 | 1 errors |
| 53 | product-history | 13 |  |  |  | 482 |  |
| 54 | bank-history-open | 21812 |  | 16/23 | 150 | 530 | no settle |
| 55 | bank-history | 7454 |  | 6/6 | 61 | 431 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7779 |  | 27/42 | 150 | 453 | 1 errors |
| 57 | mortgage-history-tap-1 | 13108 |  | 183/339 | 61 | 418 | not found: {"label":"30 days"} |
| 58 | mortgage-history | 13 |  |  |  | 481 | timeout waiting for {"contains":"Observed"} |
| 59 | unlisted-savings-filter-open | 4421 |  | 21/31 | 150 | 549 | boot js-start 830672, layout-mounted 830852, hydrated 830852, splash-hide 830852, cache-read 832761, core-ready 832792, manifest 836652, resolved 836801, details-cache-read 899542, suitability-built 899542, post-refresh-wait 899740, rows-prepared 935025, search-index-idle 935025, detail-filters-idle 935025, leading-requested 935025, last-intent 935025, pricing-ready 935405, last-rows 935405, rates-ready 935730, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 105, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 5 |
| 60 | unlisted-savings-filter-tap-1 | 36 |  | 15/15 | 150 | 540 |  |
| 61 | unlisted-savings-filter-tap-2 | 35 |  | 2/2 | 32 | 542 |  |
| 62 | unlisted-savings-filter | 13 |  |  |  | 539 |  |
| 63 | settings-optional-reporting-open | 12 |  | 18/25 | 97 | 549 |  |
| 64 | settings-optional-reporting-tap-1 | 32 |  | 59/111 | 69 | 544 |  |
| 65 | settings-optional-reporting | 13 |  |  |  | 544 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 00:57:08.450 E/australianrates( 4645): Not starting debugger since process cannot load the jdwp agent.
01-02 00:57:19.036 E/unknown:SurfaceMountingManager( 4645): Stopping surface [1]
01-02 00:57:19.067 E/unknown:SurfaceMountingManager( 4645): Surface [1] was stopped on SurfaceMountingManager.
01-02 00:57:19.068 E/unknown:IntBufferBatchMountItem( 4645): Skipping batch of MountItems; was stopped [1].
```

### 21 product-disclosures-open
```
01-02 01:01:37.087 E/australianrates( 9661): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 01:02:30.926 E/australianrates(10368): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 01:03:02.275 E/australianrates(11053): Not starting debugger since process cannot load the jdwp agent.
01-02 01:03:03.640 E/unknown:StateWrapperImpl(11053): Race between StateWrapperImpl destruction and updateState
```

### 30 product-facts-open
```
01-02 01:03:45.935 E/australianrates(11633): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 01:08:36.959 E/australianrates(15146): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 01:09:54.793 E/australianrates(16039): Not starting debugger since process cannot load the jdwp agent.
```
