# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 4 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #58 mortgage-history: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.8 s apart
- #55 bank-history: 16.5 s loading capture window · loading samples at least 11.3 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 15243 |  | 52/68 | 150 | 581 | 1 errors; start 3843ms |
| 2 | browse-open | 40 |  | 15/21 | 150 | 598 |  |
| 3 | browse | 49 |  | 1/2 | 29 | 616 | boot js-start 90712, layout-mounted 91334, cache-read 91593, hydrated 91953, splash-hide 91953, manifest 93763, resolved 93865, core-fetched 98778, core-saved 99611, browse-ready 99653, market-core 99920, details-start 108011, rows-prepared 117892, search-index-idle 117892, detail-filters-idle 117892, leading-requested 117892, last-intent 117892, last-pricing 118157, leading-scoped 120528, leading-page 120528, pricing-ready 126804, last-rows 126804, rates-ready 136869, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7926, filter-runs 2, filter-rows 34851, filter-yields 52, filter-ms 8873, sort-runs 1, sort-rows 1836, sort-yields 6, sort-ms 973 |
| 4 | browse-changelog-list | 26 |  |  |  | 633 |  |
| 5 | browse-changelog-target | 17 |  |  |  | 628 |  |
| 6 | browse-changelog-close | 18 |  |  |  | 579 |  |
| 7 | save-alert-open | 20 |  | 2/2 | 93 | 728 |  |
| 8 | save-alert-tap-contains | 65 |  | 12/16 | 113 | 516 |  |
| 9 | save-alert | 18 |  |  |  | 530 |  |
| 10 | save-alert-dismiss-alert | 81 |  | 1/1 | 150 | 575 |  |
| 11 | watchlist-seed-open | 18 |  | 1/1 | 16 | 680 |  |
| 12 | watchlist-seed-2 | 48 |  | 3/3 | 200 | 655 |  |
| 13 | watchlist-seed-2-dismiss-alert | 18 |  |  |  | 680 |  |
| 14 | watchlist-open | 16 |  | 14/20 | 117 | 654 |  |
| 15 | watchlist-tap-1 | 49 |  | 0/1 | 15 | 665 |  |
| 16 | watchlist | 17 |  |  |  | 640 |  |
| 17 | research-policy-path-open | 17 |  | 16/27 | 117 | 655 |  |
| 18 | research-policy-path-tap-1 | 43 |  | 20/36 | 81 | 687 |  |
| 19 | research-policy-path-tap-2 | 41 |  | 1/1 | 16 | 664 |  |
| 20 | research-policy-path | 17 |  |  |  | 662 |  |
| 21 | product-disclosures-open | 7265 |  | 26/37 | 250 | 480 | 1 errors |
| 22 | product-disclosures | 781 |  | 34/43 | 97 | 480 |  |
| 23 | published-td-open | 18 |  | 15/26 | 200 | 501 |  |
| 24 | published-td | 18 |  |  |  | 501 |  |
| 25 | savings-bands-open | 63 |  | 18/27 | 400 | 534 | 1 errors |
| 26 | savings-bands | 18 |  |  |  | 478 |  |
| 27 | projections-open | 171 |  | 17/21 | 500 | 243 | 1 errors |
| 28 | projections-scroll | 814 |  | 28/48 | 77 | 205 |  |
| 29 | projections | 18 |  |  |  | 269 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 6121 |  | 21/30 | 350 | 334 | 1 errors |
| 31 | product-facts | 780 |  | 33/51 | 73 | 334 |  |
| 32 | rba-open | 18 |  | 16/20 | 133 | 365 |  |
| 33 | rba | 24 |  |  |  | 365 |  |
| 34 | market-open | 18 |  | 23/36 | 77 | 390 |  |
| 35 | market | 32 |  |  |  | 389 |  |
| 36 | rba-response-open | 23 |  | 25/34 | 117 | 553 |  |
| 37 | rba-response | 24 |  |  |  | 411 |  |
| 38 | bank-behaviour-open | 17 |  | 15/23 | 150 | 415 |  |
| 39 | bank-behaviour | 17 |  |  |  | 412 |  |
| 40 | settings-open | 16 |  | 13/22 | 57 | 425 |  |
| 41 | settings | 3029 |  | 63/88 | 81 | 432 |  |
| 42 | settings-changelog-list | 15 |  | 128/236 | 61 | 430 |  |
| 43 | settings-changelog-target | 17 |  |  |  | 428 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 429 |  |
| 45 | td-after-scroll-open | 16 |  | 22/34 | 150 | 478 | boot js-start 504232, layout-mounted 504439, hydrated 505046, splash-hide 505046, cache-read 506684, core-ready 506707, manifest 510398, resolved 510851, market-core 555304, details-cache-read 584558, suitability-built 584558, post-refresh-wait 584772, rows-prepared 728069, search-index-idle 728069, detail-filters-idle 728069, leading-requested 728069, last-intent 728069, pricing-ready 728731, last-rows 728731, rates-ready 729188, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 6, filter-ms 178, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 28 |
| 46 | td-after-scroll-scroll | 802 |  | 34/47 | 81 | 484 |  |
| 47 | td-after-scroll | 18 |  |  |  | 484 |  |
| 48 | profile-open | 15 |  | 11/22 | 73 | 488 |  |
| 49 | profile-tap-id | 55 |  | 16/17 | 150 | 491 |  |
| 50 | profile-scroll | 2761 |  |  |  | 489 |  |
| 51 | profile | 17 |  |  |  | 488 |  |
| 52 | product-history-open | 7354 |  | 18/28 | 350 | 337 | 1 errors |
| 53 | product-history | 18 |  |  |  | 338 |  |
| 54 | bank-history-open | 20161 |  | 16/26 | 200 | 385 | no settle |
| 55 | bank-history | 20984 |  | 3/4 | 65 | 425 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 47 |  | 25/39 | 200 | 423 | 1 errors |
| 57 | mortgage-history-tap-1 | 20582 |  | 106/165 | 73 | 431 | no settle |
| 58 | mortgage-history | 20193 |  |  |  | 438 | no settle |
| 59 | unlisted-savings-filter-open | 4489 |  | 28/40 | 125 | 708 | boot js-start 900227, layout-mounted 900432, hydrated 901027, splash-hide 901027, cache-read 902792, core-ready 902820, manifest 906763, resolved 906932, rows-prepared 972907, search-index-idle 972907, detail-filters-idle 972907, leading-requested 972907, last-intent 972907, pricing-ready 973482, last-rows 973482, rates-ready 974039, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 213, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 128 |
| 60 | unlisted-savings-filter-tap-1 | 45 |  |  |  | 483 |  |
| 61 | unlisted-savings-filter-tap-2 | 43 |  | 2/2 | 32 | 489 |  |
| 62 | unlisted-savings-filter | 18 |  |  |  | 481 |  |
| 63 | settings-optional-reporting-open | 16 |  | 15/25 | 150 | 489 |  |
| 64 | settings-optional-reporting-tap-1 | 40 |  | 70/106 | 73 | 486 |  |
| 65 | settings-optional-reporting | 16 |  |  |  | 485 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 06:43:22.828 E/australianrates( 5126): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-02 06:48:07.520 E/australianrates( 9568): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 06:49:04.725 E/australianrates(10266): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 06:49:32.323 E/australianrates(10628): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 06:50:17.268 E/australianrates(11198): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 06:55:21.855 E/australianrates(14791): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 06:56:53.229 E/australianrates(15820): Not starting debugger since process cannot load the jdwp agent.
```
