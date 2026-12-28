# App explorer: 1.0.602 (658)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #54 bank-history-open: 19.5 s loading capture window · loading samples at least 17.4 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8433 |  | 50/68 | 200 | 627 | 1 errors; start 1962ms |
| 2 | browse-open | 32 |  | 17/24 | 125 | 674 | boot js-start 64666, layout-mounted 64969, cache-read 65060, hydrated 65159, splash-hide 65159, manifest 66332, resolved 66407, core-fetched 68398, core-saved 68785, browse-ready 68818, market-core 68899, details-start 73938, rows-prepared 83958, search-index-idle 83958, detail-filters-idle 83958, leading-requested 83958, last-intent 83958, last-pricing 84110, leading-scoped 85406, leading-page 85406, pricing-ready 87897, last-rows 87897, rates-ready 89251, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3190, filter-runs 2, filter-rows 36294, filter-yields 21, filter-ms 909, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 309 |
| 3 | browse | 30 |  |  |  | 667 |  |
| 4 | browse-changelog-list | 15 |  |  |  | 675 |  |
| 5 | browse-changelog-target | 18 |  | 3/3 | 65 | 805 |  |
| 6 | browse-changelog-close | 20 |  | 2/2 | 150 | 647 |  |
| 7 | save-alert-open | 16 |  |  |  | 662 |  |
| 8 | save-alert-tap-contains | 51 |  | 11/17 | 101 | 762 |  |
| 9 | save-alert | 18 |  |  |  | 740 |  |
| 10 | save-alert-dismiss-alert | 40 |  | 1/1 | 150 | 755 |  |
| 11 | watchlist-seed-open | 13 |  | 1/1 | 18 | 746 |  |
| 12 | watchlist-seed-2 | 43 |  | 1/1 | 16 | 741 |  |
| 13 | watchlist-seed-2-dismiss-alert | 13 |  |  |  | 742 |  |
| 14 | watchlist-open | 13 |  | 10/20 | 65 | 749 |  |
| 15 | watchlist-tap-1 | 41 |  | 1/1 | 16 | 746 |  |
| 16 | watchlist | 17 |  |  |  | 747 |  |
| 17 | research-policy-path-open | 13 |  | 11/24 | 81 | 761 |  |
| 18 | research-policy-path-tap-1 | 4954 |  | 22/44 | 65 | 787 |  |
| 19 | research-policy-path-tap-2 | 35 |  | 1/1 | 16 | 772 |  |
| 20 | research-policy-path | 15 |  |  |  | 770 |  |
| 21 | product-disclosures-open | 7537 |  | 23/41 | 101 | 591 | 1 errors |
| 22 | product-disclosures | 803 |  | 27/59 | 61 | 524 |  |
| 23 | published-td-open | 15 |  | 21/31 | 150 | 549 |  |
| 24 | published-td | 15 |  |  |  | 550 |  |
| 25 | savings-bands-open | 7565 |  | 16/28 | 250 | 429 | 1 errors |
| 26 | savings-bands | 15 |  |  |  | 386 |  |
| 27 | projections-open | 36 |  | 14/26 | 350 | 228 | 2 errors |
| 28 | projections-scroll | 736 |  | 23/58 | 65 | 186 |  |
| 29 | projections | 16 |  |  |  | 288 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 36 |  | 16/29 | 300 | 556 | 1 errors |
| 31 | product-facts | 707 |  | 11/25 | 48 | 520 |  |
| 32 | rba-open | 16 |  | 14/20 | 81 | 553 |  |
| 33 | rba | 15 |  |  |  | 557 |  |
| 34 | market-open | 44 |  | 29/55 | 65 | 374 |  |
| 35 | market | 18 |  |  |  | 463 |  |
| 36 | rba-response-open | 15 |  | 16/30 | 97 | 469 |  |
| 37 | rba-response | 15 |  |  |  | 467 |  |
| 38 | bank-behaviour-open | 16 |  | 17/30 | 150 | 489 |  |
| 39 | bank-behaviour | 16 |  |  |  | 482 |  |
| 40 | settings-open | 15 |  | 17/32 | 53 | 494 |  |
| 41 | settings | 2890 |  | 43/102 | 61 | 491 |  |
| 42 | settings-changelog-list | 14 |  | 100/262 | 48 | 495 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 494 |  |
| 44 | settings-changelog-close | 13 |  |  |  | 494 |  |
| 45 | td-after-scroll-open | 14 |  | 22/40 | 109 | 559 | boot js-start 456043, layout-mounted 456190, hydrated 456292, splash-hide 456292, cache-read 457654, core-ready 457672, manifest 461331, resolved 461359, market-core 499716, details-cache-read 507320, suitability-built 507320, post-refresh-wait 507353, rows-prepared 667520, search-index-idle 667520, detail-filters-idle 667520, leading-requested 667520, last-intent 667520, pricing-ready 667999, last-rows 667999, rates-ready 668448, pricing-starts 1, filter-runs 1, filter-rows 5502, filter-yields 6, filter-ms 177, sort-runs 1, sort-rows 2655, sort-yields 5, sort-ms 27 |
| 46 | td-after-scroll-scroll | 701 |  | 14/26 | 65 | 551 |  |
| 47 | td-after-scroll | 15 |  |  |  | 551 |  |
| 48 | profile-open | 14 |  | 11/27 | 65 | 556 |  |
| 49 | profile-tap-id | 41 |  | 16/19 | 125 | 556 |  |
| 50 | profile-scroll | 2750 |  |  |  | 556 |  |
| 51 | profile | 14 |  |  |  | 555 |  |
| 52 | product-history-open | 7100 |  | 18/28 | 250 | 568 | 1 errors |
| 53 | product-history | 22 |  |  |  | 524 |  |
| 54 | bank-history-open | 21723 |  | 15/24 | 150 | 400 | no settle |
| 55 | bank-history | 14 |  | 3/5 | 57 | 449 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 6212 |  | 26/42 | 150 | 457 | 1 errors |
| 57 | mortgage-history-tap-1 | 38 |  | 81/157 | 57 | 459 |  |
| 58 | mortgage-history | 16 |  |  |  | 462 |  |
| 59 | unlisted-savings-filter-open | 15 |  | 23/38 | 150 | 670 | boot js-start 822279, layout-mounted 822454, hydrated 822892, splash-hide 822892, cache-read 824032, core-ready 824053, manifest 827206, resolved 827224, rows-prepared 868874, search-index-idle 868874, detail-filters-idle 868874, leading-requested 868874, last-intent 868874, pricing-ready 869293, last-rows 869293, rates-ready 869731, pricing-starts 1, filter-runs 1, filter-rows 1910, filter-yields 1, filter-ms 139, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 81 |
| 60 | unlisted-savings-filter-tap-1 | 45 |  |  |  | 510 |  |
| 61 | unlisted-savings-filter-tap-2 | 38 |  | 14/18 | 200 | 508 |  |
| 62 | unlisted-savings-filter | 15 |  |  |  | 504 |  |
| 63 | settings-optional-reporting-open | 15 |  | 16/26 | 81 | 512 |  |
| 64 | settings-optional-reporting-tap-1 | 48 |  | 56/122 | 57 | 509 |  |
| 65 | settings-optional-reporting | 13 |  |  |  | 508 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
12-28 16:32:34.920 E/australianrates( 4892): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-28 16:37:01.177 E/australianrates( 9342): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-28 16:37:54.480 E/australianrates(10066): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-28 16:38:24.923 E/australianrates(10592): Not starting debugger since process cannot load the jdwp agent.
12-28 16:38:25.850 E/unknown:StateWrapperImpl(10592): Race between StateWrapperImpl destruction and updateState
```

### 30 product-facts-open
```
12-28 16:39:06.806 E/australianrates(11146): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-28 16:43:55.790 E/australianrates(14764): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-28 16:45:12.824 E/australianrates(15824): Not starting debugger since process cannot load the jdwp agent.
```
