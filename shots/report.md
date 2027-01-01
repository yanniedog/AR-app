# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 19.6 s loading capture window · loading samples at least 17.6 s apart
- #54 bank-history-open: 19.6 s loading capture window · loading samples at least 17.6 s apart
- #58 mortgage-history: 17.5 s loading capture window · loading samples at least 13.2 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8985 |  | 48/65 | 150 | 559 | 1 errors; start 2221ms |
| 2 | browse-open | 46 |  | 19/24 | 150 | 596 |  |
| 3 | browse | 31 |  |  |  | 609 | boot js-start 63499, layout-mounted 63871, cache-read 63959, hydrated 64081, splash-hide 64081, manifest 65172, resolved 65194, core-fetched 67788, core-saved 68211, browse-ready 68246, market-core 68340, details-start 73690, rows-prepared 83213, search-index-idle 83213, detail-filters-idle 83213, leading-requested 83213, last-intent 83213, last-pricing 83628, leading-scoped 86461, leading-page 86461, pricing-ready 93181, last-rows 93181, rates-ready 95069, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8833, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1174, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 493 |
| 4 | browse-changelog-list | 24 |  |  |  | 614 |  |
| 5 | browse-changelog-target | 14 |  |  |  | 620 |  |
| 6 | browse-changelog-close | 14 |  | 3/3 | 101 | 590 |  |
| 7 | save-alert-open | 13 |  |  |  | 583 |  |
| 8 | save-alert-tap-contains | 53 |  | 15/17 | 101 | 602 |  |
| 9 | save-alert | 18 |  |  |  | 611 |  |
| 10 | save-alert-dismiss-alert | 43 |  | 1/1 | 150 | 615 |  |
| 11 | watchlist-seed-open | 16 |  | 1/1 | 16 | 634 |  |
| 12 | watchlist-seed-2 | 42 |  | 1/1 | 17 | 614 |  |
| 13 | watchlist-seed-2-dismiss-alert | 14 |  |  |  | 603 |  |
| 14 | watchlist-open | 13 |  | 11/21 | 73 | 627 |  |
| 15 | watchlist-tap-1 | 38 |  | 1/1 | 16 | 621 |  |
| 16 | watchlist | 15 |  |  |  | 609 |  |
| 17 | research-policy-path-open | 13 |  | 16/27 | 73 | 626 |  |
| 18 | research-policy-path-tap-1 | 2303 |  | 21/42 | 65 | 663 |  |
| 19 | research-policy-path-tap-2 | 34 |  | 1/1 | 16 | 635 |  |
| 20 | research-policy-path | 16 |  |  |  | 633 |  |
| 21 | product-disclosures-open | 7491 |  | 25/42 | 200 | 536 | 1 errors |
| 22 | product-disclosures | 770 |  | 30/54 | 65 | 481 |  |
| 23 | published-td-open | 17 |  | 16/27 | 133 | 504 |  |
| 24 | published-td | 18 |  |  |  | 504 |  |
| 25 | savings-bands-open | 7975 |  | 19/25 | 250 | 459 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 459 |  |
| 27 | projections-open | 6411 |  | 16/24 | 300 | 218 | 1 errors |
| 28 | projections-scroll | 721 |  | 27/52 | 65 | 176 |  |
| 29 | projections | 13 |  |  |  | 281 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 75 |  | 17/28 | 250 | 518 | 1 errors |
| 31 | product-facts | 761 |  | 29/52 | 61 | 479 |  |
| 32 | rba-open | 15 |  | 16/24 | 113 | 511 |  |
| 33 | rba | 20 |  |  |  | 513 |  |
| 34 | market-open | 14 |  | 27/43 | 73 | 367 |  |
| 35 | market | 15 |  |  |  | 513 |  |
| 36 | rba-response-open | 13 |  | 25/45 | 81 | 452 |  |
| 37 | rba-response | 19 |  |  |  | 439 |  |
| 38 | bank-behaviour-open | 13 |  | 13/25 | 150 | 449 |  |
| 39 | bank-behaviour | 15 |  |  |  | 449 |  |
| 40 | settings-open | 13 |  | 15/24 | 65 | 466 |  |
| 41 | settings | 2977 |  | 46/99 | 69 | 465 |  |
| 42 | settings-changelog-list | 13 |  | 117/252 | 57 | 464 |  |
| 43 | settings-changelog-target | 12 |  |  |  | 463 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 463 |  |
| 45 | td-after-scroll-open | 12 |  | 22/36 | 97 | 515 | boot js-start 462151, layout-mounted 462322, hydrated 462785, splash-hide 462785, cache-read 464095, core-ready 464113, manifest 467807, resolved 467863, market-core 506127, details-cache-read 526160, suitability-built 526160, post-refresh-wait 526192, rows-prepared 674837, search-index-idle 674837, detail-filters-idle 674837, leading-requested 674837, last-intent 674837, pricing-ready 675385, last-rows 675385, rates-ready 675757, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 5, filter-ms 162, sort-runs 1, sort-rows 1813, sort-yields 4, sort-ms 21 |
| 46 | td-after-scroll-scroll | 759 |  | 34/51 | 81 | 523 |  |
| 47 | td-after-scroll | 13 |  |  |  | 524 |  |
| 48 | profile-open | 13 |  | 13/25 | 57 | 529 |  |
| 49 | profile-tap-id | 33 |  | 14/17 | 93 | 530 |  |
| 50 | profile-scroll | 2741 |  |  |  | 530 |  |
| 51 | profile | 14 |  |  |  | 529 |  |
| 52 | product-history-open | 7616 |  | 15/26 | 250 | 523 | 1 errors |
| 53 | product-history | 14 |  |  |  | 484 |  |
| 54 | bank-history-open | 21749 |  | 13/23 | 200 | 372 | no settle |
| 55 | bank-history | 2233 |  | 3/4 | 48 | 437 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 73 |  | 26/40 | 200 | 439 | 1 errors |
| 57 | mortgage-history-tap-1 | 21965 |  | 99/173 | 65 | 434 | no settle |
| 58 | mortgage-history | 21872 |  | 9/11 | 61 | 411 | no settle |
| 59 | unlisted-savings-filter-open | 12 |  | 22/36 | 150 | 526 | boot js-start 830089, layout-mounted 830258, hydrated 830725, splash-hide 830725, cache-read 832087, core-ready 832149, manifest 836000, resolved 836130, details-cache-read 895599, suitability-built 895600, post-refresh-wait 895744, rows-prepared 903481, search-index-idle 903481, detail-filters-idle 903481, leading-requested 903481, last-intent 903481, pricing-ready 903923, last-rows 903923, rates-ready 904381, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 140, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 35 |
| 60 | unlisted-savings-filter-tap-1 | 2218 |  | 14/16 | 85 | 528 |  |
| 61 | unlisted-savings-filter-tap-2 | 40 |  | 2/2 | 24 | 528 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 519 |  |
| 63 | settings-optional-reporting-open | 13 |  | 14/24 | 101 | 526 |  |
| 64 | settings-optional-reporting-tap-1 | 34 |  | 58/117 | 61 | 523 |  |
| 65 | settings-optional-reporting | 13 |  |  |  | 523 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 21:52:32.347 E/australianrates( 4721): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 21:56:58.772 E/australianrates( 9496): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 21:57:52.374 E/australianrates(10199): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 21:58:23.727 E/australianrates(10731): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 21:59:11.714 E/australianrates(11342): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 22:04:02.090 E/australianrates(14887): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 22:05:19.584 E/australianrates(15791): Not starting debugger since process cannot load the jdwp agent.
```
