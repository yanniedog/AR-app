# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #55 bank-history: 18.2 s loading capture window · loading samples at least 15.9 s apart
- #54 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 3 | settle timeouts 2 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10834 |  | 47/56 | 150 | 564 | 1 errors; start 3117ms |
| 2 | browse-open | 29 |  | 19/26 | 200 | 599 |  |
| 3 | browse | 37 |  | 1/2 | 42 | 614 | boot js-start 82091, layout-mounted 82611, cache-read 82847, hydrated 83020, splash-hide 83020, manifest 84404, resolved 84509, core-fetched 87431, core-saved 87873, browse-ready 87922, market-core 88055, details-start 94374, rows-prepared 103431, search-index-idle 103431, detail-filters-idle 103431, leading-requested 103431, last-intent 103431, last-pricing 103735, leading-scoped 107211, leading-page 107211, pricing-ready 119627, last-rows 119627, rates-ready 124446, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 64, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14847, filter-runs 2, filter-rows 34851, filter-yields 35, filter-ms 3579, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 914 |
| 4 | browse-changelog-list | 29 |  |  |  | 623 |  |
| 5 | browse-changelog-target | 34 |  |  |  | 628 |  |
| 6 | browse-changelog-close | 16 |  |  |  | 689 |  |
| 7 | save-alert-open | 22 |  | 3/3 | 89 | 718 |  |
| 8 | save-alert-tap-contains | 68 |  | 14/17 | 81 | 809 |  |
| 9 | save-alert | 17 |  |  |  | 586 |  |
| 10 | save-alert-dismiss-alert | 83 |  | 1/1 | 150 | 597 |  |
| 11 | watchlist-seed-open | 17 |  | 1/1 | 32 | 610 |  |
| 12 | watchlist-seed-2 | 49 |  | 1/1 | 16 | 707 |  |
| 13 | watchlist-seed-2-dismiss-alert | 23 |  |  |  | 703 |  |
| 14 | watchlist-open | 16 |  | 13/19 | 117 | 724 |  |
| 15 | watchlist-tap-1 | 48 |  | 0/1 | 14 | 728 |  |
| 16 | watchlist | 18 |  |  |  | 707 |  |
| 17 | research-policy-path-open | 16 |  | 16/27 | 117 | 721 |  |
| 18 | research-policy-path-tap-1 | 45 |  | 20/38 | 65 | 756 |  |
| 19 | research-policy-path-tap-2 | 47 |  | 1/1 | 18 | 730 |  |
| 20 | research-policy-path | 18 |  |  |  | 729 |  |
| 21 | product-disclosures-open | 7147 |  | 26/41 | 133 | 483 | 1 errors |
| 22 | product-disclosures | 784 |  | 38/51 | 73 | 482 |  |
| 23 | published-td-open | 18 |  | 16/26 | 250 | 504 |  |
| 24 | published-td | 21 |  |  |  | 503 |  |
| 25 | savings-bands-open | 7627 |  | 20/28 | 350 | 463 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 462 |  |
| 27 | projections-open | 7816 |  | 19/25 | 450 | 220 | 1 errors |
| 28 | projections-scroll | 797 |  | 28/49 | 77 | 221 |  |
| 29 | projections | 17 |  |  |  | 282 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 6857 |  | 19/29 | 300 | 519 | 1 errors |
| 31 | product-facts | 722 |  | 14/26 | 69 | 481 |  |
| 32 | rba-open | 18 |  | 13/19 | 150 | 511 |  |
| 33 | rba | 23 |  |  |  | 511 |  |
| 34 | market-open | 23 |  | 25/40 | 77 | 535 |  |
| 35 | market | 24 |  |  |  | 535 |  |
| 36 | rba-response-open | 26 |  | 21/28 | 150 | 365 |  |
| 37 | rba-response | 19 |  |  |  | 429 |  |
| 38 | bank-behaviour-open | 17 |  | 15/24 | 150 | 437 |  |
| 39 | bank-behaviour | 17 |  |  |  | 434 |  |
| 40 | settings-open | 18 |  | 14/23 | 73 | 455 |  |
| 41 | settings | 2940 |  | 54/88 | 73 | 451 |  |
| 42 | settings-changelog-list | 17 |  | 127/236 | 65 | 453 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 452 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 452 |  |
| 45 | td-after-scroll-open | 16 |  | 22/34 | 117 | 502 | boot js-start 505136, layout-mounted 505345, hydrated 505914, splash-hide 505914, cache-read 507223, core-ready 507249, manifest 510961, resolved 510977, market-core 556054, details-cache-read 583243, suitability-built 583243, post-refresh-wait 583501, rows-prepared 729496, search-index-idle 729496, detail-filters-idle 729496, leading-requested 729496, last-intent 729496, pricing-ready 730173, last-rows 730173, rates-ready 730620, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 5, filter-ms 163, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 25 |
| 46 | td-after-scroll-scroll | 784 |  | 30/43 | 81 | 508 |  |
| 47 | td-after-scroll | 17 |  |  |  | 508 |  |
| 48 | profile-open | 15 |  | 14/24 | 65 | 512 |  |
| 49 | profile-tap-id | 41 |  | 13/18 | 121 | 512 |  |
| 50 | profile-scroll | 2748 |  |  |  | 513 |  |
| 51 | profile | 18 |  |  |  | 512 |  |
| 52 | product-history-open | 7679 |  | 15/28 | 250 | 466 | 1 errors |
| 53 | product-history | 18 |  |  |  | 467 |  |
| 54 | bank-history-open | 20102 |  | 19/28 | 200 | 513 | no settle |
| 55 | bank-history | 20511 |  |  |  | 618 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7553 |  | 31/44 | 200 | 502 | 1 errors |
| 57 | mortgage-history-tap-1 | 49 |  | 98/140 | 77 | 551 |  |
| 58 | mortgage-history | 18 |  |  |  | 537 |  |
| 59 | unlisted-savings-filter-open | 21 |  | 20/33 | 150 | 649 | boot js-start 901388, layout-mounted 901586, hydrated 902178, splash-hide 902178, cache-read 904166, core-ready 904193, manifest 906823, resolved 906933, rows-prepared 952050, search-index-idle 952050, detail-filters-idle 952050, leading-requested 952050, last-intent 952050, pricing-ready 952577, last-rows 952577, rates-ready 953166, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 232, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 127 |
| 60 | unlisted-savings-filter-tap-1 | 49 |  | 15/17 | 150 | 598 |  |
| 61 | unlisted-savings-filter-tap-2 | 4498 |  | 7/7 | 65 | 482 |  |
| 62 | unlisted-savings-filter | 18 |  |  |  | 465 |  |
| 63 | settings-optional-reporting-open | 16 |  | 15/25 | 117 | 486 |  |
| 64 | settings-optional-reporting-tap-1 | 45 |  | 71/108 | 77 | 475 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 474 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-01 23:25:53.218 E/australianrates( 5050): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
01-01 23:30:35.528 E/australianrates( 9530): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-01 23:31:32.865 E/australianrates(10234): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-01 23:32:05.573 E/australianrates(10660): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-01 23:32:56.871 E/australianrates(11284): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-01 23:38:02.081 E/australianrates(14886): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-01 23:39:33.050 E/australianrates(15867): Not starting debugger since process cannot load the jdwp agent.
```
