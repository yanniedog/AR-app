# App explorer: 1.0.586 (642)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #51 bank-history: 18.0 s loading capture window · loading samples at least 15.9 s apart
- #53 mortgage-history-tap-1: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #50 bank-history-open: 17.9 s loading capture window · loading samples at least 15.8 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10482 |  | 48/64 | 121 | 648 | 1 errors; start 2630ms |
| 2 | browse-open | 92 |  | 13/16 | 300 | 681 |  |
| 3 | browse | 75 |  | 1/1 | 150 | 687 |  |
| 4 | save-alert-open | 72 |  |  |  | 711 | boot js-start 83087, layout-mounted 83515, cache-read 83665, hydrated 83916, splash-hide 83916, manifest 85525, resolved 85605, core-fetched 88587, core-saved 88955, browse-ready 88987, market-core 89064, details-start 95481, rows-prepared 105850, search-index-idle 105850, detail-filters-idle 105850, leading-requested 105850, last-intent 105850, last-pricing 106505, leading-scoped 119663, leading-page 119663, pricing-ready 129799, last-rows 129799, rates-ready 133765, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 83, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21936, filter-runs 2, filter-rows 37409, filter-yields 39, filter-ms 3124, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 633 |
| 5 | save-alert-tap-contains | 85 |  | 13/13 | 113 | 719 |  |
| 6 | save-alert | 31 |  |  |  | 718 |  |
| 7 | save-alert-dismiss-alert | 58 |  | 1/1 | 150 | 720 |  |
| 8 | watchlist-seed-open | 24 |  | 1/1 | 16 | 728 |  |
| 9 | watchlist-seed-2 | 79 |  | 1/1 | 30 | 730 |  |
| 10 | watchlist-seed-2-dismiss-alert | 24 |  | 1/1 | 32 | 729 |  |
| 11 | watchlist-open | 17 |  | 13/19 | 97 | 837 |  |
| 12 | watchlist-tap-1 | 2270 |  | 1/1 | 16 | 843 |  |
| 13 | watchlist | 17 |  |  |  | 829 |  |
| 14 | research-policy-path-open | 17 |  | 13/26 | 133 | 851 |  |
| 15 | research-policy-path-tap-1 | 48 |  | 24/39 | 81 | 894 |  |
| 16 | research-policy-path-tap-2 | 53 |  | 1/1 | 20 | 872 |  |
| 17 | research-policy-path | 19 |  |  |  | 870 |  |
| 18 | product-disclosures-open | 7889 |  | 28/38 | 300 | 381 | 1 errors |
| 19 | product-disclosures | 735 |  | 13/25 | 65 | 380 |  |
| 20 | published-savings-open | 19 |  | 15/19 | 400 | 406 |  |
| 21 | published-savings | 18 |  |  |  | 406 |  |
| 22 | published-td-open | 21 |  | 16/21 | 53 | 417 |  |
| 23 | published-td | 19 |  |  |  | 418 |  |
| 24 | savings-bands-open | 2673 |  | 22/28 | 400 | 528 | 1 errors |
| 25 | savings-bands | 19 |  |  |  | 529 |  |
| 26 | projections-open | 61 |  | 15/19 | 550 | 235 | 1 errors |
| 27 | projections-scroll | 847 |  | 32/45 | 85 | 185 |  |
| 28 | projections | 20 |  |  |  | 292 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7812 |  | 21/28 | 350 | 538 | 1 errors |
| 30 | product-facts | 726 |  | 15/26 | 61 | 532 |  |
| 31 | rba-open | 26 |  | 13/19 | 150 | 563 |  |
| 32 | rba | 20 |  |  |  | 563 |  |
| 33 | market-open | 19 |  | 26/36 | 89 | 588 |  |
| 34 | market | 21 |  |  |  | 587 |  |
| 35 | rba-response-open | 25 |  | 19/26 | 150 | 604 |  |
| 36 | rba-response | 19 |  |  |  | 605 |  |
| 37 | bank-behaviour-open | 24 |  |  |  | 466 |  |
| 38 | bank-behaviour | 18 |  |  |  | 464 |  |
| 39 | settings-open | 18 |  | 19/28 | 69 | 471 |  |
| 40 | settings | 3026 |  | 56/89 | 77 | 474 |  |
| 41 | td-after-scroll-open | 18 |  | 24/35 | 101 | 507 | boot js-start 467835, layout-mounted 468057, hydrated 468709, splash-hide 468709, cache-read 470534, core-ready 470560, manifest 474444, resolved 474464, market-core 520026, details-cache-read 563595, suitability-built 563595, post-refresh-wait 563882, rows-prepared 613220, search-index-idle 613220, detail-filters-idle 613220, leading-requested 613220, last-intent 613220, pricing-ready 613977, last-rows 613977, rates-ready 614577, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 9, filter-ms 190, sort-runs 1, sort-rows 3186, sort-yields 8, sort-ms 104 |
| 42 | td-after-scroll-scroll | 747 |  | 37/49 | 81 | 505 |  |
| 43 | td-after-scroll | 18 |  |  |  | 508 |  |
| 44 | profile-open | 18 |  | 14/22 | 73 | 510 |  |
| 45 | profile-tap-id | 51 |  | 15/17 | 133 | 511 |  |
| 46 | profile-scroll | 2753 |  |  |  | 511 |  |
| 47 | profile | 17 |  |  |  | 510 |  |
| 48 | product-history-open | 6950 |  | 19/27 | 400 | 535 | 1 errors |
| 49 | product-history | 17 |  |  |  | 536 |  |
| 50 | bank-history-open | 20209 |  | 20/26 | 150 | 585 | no settle |
| 51 | bank-history | 20299 |  |  |  | 595 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 8001 |  | 27/41 | 250 | 532 | 1 errors |
| 53 | mortgage-history-tap-1 | 20179 |  | 158/264 | 65 | 579 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 9042 |  | 7/8 | 89 | 690 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 06:58:09.052 E/australianrates( 4806): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 07:01:58.437 E/australianrates( 8889): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 07:03:19.549 E/australianrates( 9874): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 07:03:49.314 E/australianrates(10284): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 07:04:34.233 E/australianrates(10894): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 07:08:21.354 E/australianrates(13691): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 07:09:51.980 E/australianrates(14672): Not starting debugger since process cannot load the jdwp agent.
```
