# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.2 s loading capture window · loading samples at least 17.2 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7673 |  | 45/70 | 150 | 685 | 1 errors; start 1934ms |
| 2 | browse-open | 20 |  | 15/26 | 133 | 720 | boot js-start 58526, layout-mounted 58829, cache-read 58959, hydrated 59113, splash-hide 59113, manifest 60103, resolved 60206, core-fetched 62018, core-saved 62362, browse-ready 62424, market-core 62499, details-start 67479, rows-prepared 76327, search-index-idle 76327, detail-filters-idle 76327, leading-requested 76327, last-intent 76327, last-pricing 76432, leading-scoped 78541, leading-page 78541, pricing-ready 79636, last-rows 79636, rates-ready 80717, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2714, filter-runs 2, filter-rows 37409, filter-yields 22, filter-ms 776, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 201 |
| 3 | browse | 15 |  |  |  | 716 |  |
| 4 | save-alert-open | 11 |  |  |  | 727 |  |
| 5 | save-alert-tap-contains | 104 |  | 11/20 | 69 | 729 |  |
| 6 | save-alert | 12 |  | 2/3 | 48 | 760 |  |
| 7 | save-alert-dismiss-alert | 54 |  | 3/3 | 121 | 855 |  |
| 8 | watchlist-seed-open | 11 |  | 0/1 | 8 | 673 |  |
| 9 | watchlist-seed-2 | 36 |  | 0/1 | 14 | 686 |  |
| 10 | watchlist-seed-2-dismiss-alert | 11 |  |  |  | 682 |  |
| 11 | watchlist-open | 11 |  | 7/22 | 40 | 684 |  |
| 12 | watchlist-tap-1 | 28 |  | 1/1 | 16 | 683 |  |
| 13 | watchlist | 12 |  |  |  | 682 |  |
| 14 | research-policy-path-open | 10 |  | 12/32 | 48 | 699 |  |
| 15 | research-policy-path-tap-1 | 2204 |  | 19/46 | 57 | 735 |  |
| 16 | research-policy-path-tap-2 | 29 |  | 1/1 | 16 | 709 |  |
| 17 | research-policy-path | 16 |  |  |  | 711 |  |
| 18 | product-disclosures-open | 6698 |  | 20/31 | 150 | 625 | 1 errors |
| 19 | product-disclosures | 735 |  | 25/64 | 57 | 562 |  |
| 20 | published-savings-open | 14 |  | 13/29 | 129 | 591 |  |
| 21 | published-savings | 15 |  |  |  | 594 |  |
| 22 | published-td-open | 16 |  | 14/26 | 40 | 370 |  |
| 23 | published-td | 13 |  |  |  | 365 |  |
| 24 | savings-bands-open | 6573 |  | 17/31 | 200 | 631 | 1 errors |
| 25 | savings-bands | 16 |  |  |  | 560 |  |
| 26 | projections-open | 6419 |  | 13/27 | 250 | 236 | 1 errors |
| 27 | projections-scroll | 817 |  | 22/68 | 61 | 235 |  |
| 28 | projections | 11 |  |  |  | 288 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 6683 |  | 16/31 | 150 | 607 | 1 errors |
| 30 | product-facts | 729 |  | 25/63 | 53 | 560 |  |
| 31 | rba-open | 14 |  | 9/24 | 65 | 594 |  |
| 32 | rba | 13 |  |  |  | 597 |  |
| 33 | market-open | 28 |  | 27/56 | 57 | 449 |  |
| 34 | market | 13 |  |  |  | 447 |  |
| 35 | rba-response-open | 11 |  | 11/29 | 113 | 461 |  |
| 36 | rba-response | 15 |  |  |  | 458 |  |
| 37 | bank-behaviour-open | 12 |  | 14/33 | 93 | 480 |  |
| 38 | bank-behaviour | 12 |  |  |  | 475 |  |
| 39 | settings-open | 11 |  | 10/26 | 53 | 485 |  |
| 40 | settings | 2798 |  | 34/110 | 53 | 481 |  |
| 41 | td-after-scroll-open | 11 |  | 21/38 | 89 | 534 | boot js-start 400602, layout-mounted 400736, hydrated 400736, splash-hide 400736, cache-read 402021, core-ready 402037, manifest 405452, resolved 405512, market-core 447141, details-cache-read 449942, suitability-built 449943, post-refresh-wait 449958, rows-prepared 531085, search-index-idle 531085, detail-filters-idle 531085, leading-requested 531085, last-intent 531085, pricing-ready 531497, last-rows 531497, rates-ready 531883, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 108, sort-runs 1, sort-rows 3186, sort-yields 4, sort-ms 24 |
| 42 | td-after-scroll-scroll | 729 |  | 25/60 | 57 | 545 |  |
| 43 | td-after-scroll | 12 |  |  |  | 545 |  |
| 44 | profile-open | 11 |  | 6/26 | 48 | 551 |  |
| 45 | profile-tap-id | 29 |  | 13/20 | 77 | 551 |  |
| 46 | profile-scroll | 2687 |  |  |  | 551 |  |
| 47 | profile | 12 |  |  |  | 551 |  |
| 48 | product-history-open | 6740 |  | 13/26 | 200 | 560 | 1 errors |
| 49 | product-history | 13 |  |  |  | 565 |  |
| 50 | bank-history-open | 21346 |  | 15/29 | 101 | 460 | no settle |
| 51 | bank-history | 10 |  |  |  | 448 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 6715 |  | 16/30 | 200 | 485 | 1 errors |
| 53 | mortgage-history-tap-1 | 19 |  | 141/390 | 48 | 431 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 10 |  |  |  | 565 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 01:41:19.480 E/australianrates( 5284): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 01:44:34.849 E/australianrates( 8793): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 01:45:46.953 E/australianrates( 9830): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 01:46:15.498 E/australianrates(10268): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 01:47:02.190 E/australianrates(10906): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 01:50:27.678 E/australianrates(13672): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 01:51:40.543 E/australianrates(14560): Not starting debugger since process cannot load the jdwp agent.
```
