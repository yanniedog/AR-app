# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.2 s loading capture window · loading samples at least 17.2 s apart

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-20

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7866 |  | 41/64 | 117 | 659 | 1 errors; start 1639ms |
| 2 | browse-open | 29 |  | 14/26 | 105 | 719 | boot js-start 60534, layout-mounted 60751, cache-read 60804, hydrated 60901, splash-hide 60901, manifest 62394, resolved 62427, core-fetched 64441, core-saved 64688, browse-ready 64729, market-core 64786, details-start 68794, rows-prepared 78769, search-index-idle 78769, detail-filters-idle 78769, leading-requested 78769, last-intent 78769, last-pricing 78913, leading-scoped 81809, leading-page 81809, pricing-ready 83003, last-rows 83003, rates-ready 84321, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3503, filter-runs 2, filter-rows 37458, filter-yields 22, filter-ms 886, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 292 |
| 3 | browse | 15 |  |  |  | 714 |  |
| 4 | save-alert-open | 38 |  |  |  | 723 |  |
| 5 | save-alert-tap-contains | 33 |  | 12/17 | 61 | 727 |  |
| 6 | save-alert | 13 |  | 3/3 | 48 | 745 |  |
| 7 | save-alert-dismiss-alert | 27 |  | 3/3 | 97 | 858 |  |
| 8 | watchlist-seed-open | 14 |  |  |  | 688 |  |
| 9 | watchlist-seed-2 | 29 |  | 1/1 | 16 | 711 |  |
| 10 | watchlist-seed-2-dismiss-alert | 10 |  |  |  | 699 |  |
| 11 | watchlist-open | 11 |  | 8/21 | 57 | 700 |  |
| 12 | watchlist-tap-1 | 27 |  | 1/1 | 16 | 699 |  |
| 13 | watchlist | 12 |  |  |  | 698 |  |
| 14 | research-policy-path-open | 10 |  | 14/32 | 81 | 714 |  |
| 15 | research-policy-path-tap-1 | 2195 |  | 20/45 | 53 | 750 |  |
| 16 | research-policy-path-tap-2 | 25 |  | 1/1 | 16 | 737 |  |
| 17 | research-policy-path | 15 |  |  |  | 726 |  |
| 18 | product-disclosures-open | 69 |  | 18/29 | 250 | 628 | 1 errors |
| 19 | product-disclosures | 736 |  | 25/61 | 57 | 566 |  |
| 20 | published-savings-open | 11 |  | 15/29 | 133 | 597 |  |
| 21 | published-savings | 13 |  |  |  | 597 |  |
| 22 | published-td-open | 13 |  | 8/22 | 48 | 379 |  |
| 23 | published-td | 13 |  |  |  | 377 |  |
| 24 | savings-bands-open | 50 |  | 14/31 | 200 | 626 | 1 errors |
| 25 | savings-bands | 16 |  |  |  | 564 |  |
| 26 | projections-open | 41 |  | 15/31 | 250 | 218 | 2 errors |
| 27 | projections-scroll | 756 |  | 18/64 | 48 | 193 |  |
| 28 | projections | 11 |  |  |  | 288 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 55 |  | 15/29 | 150 | 626 | 1 errors |
| 30 | product-facts | 796 |  | 19/67 | 46 | 564 |  |
| 31 | rba-open | 13 |  | 11/23 | 65 | 598 |  |
| 32 | rba | 13 |  |  |  | 601 |  |
| 33 | market-open | 13 |  | 23/64 | 48 | 631 |  |
| 34 | market | 16 |  |  |  | 445 |  |
| 35 | rba-response-open | 11 |  | 12/33 | 53 | 447 |  |
| 36 | rba-response | 12 |  |  |  | 448 |  |
| 37 | bank-behaviour-open | 13 |  | 11/24 | 117 | 462 |  |
| 38 | bank-behaviour | 13 |  |  |  | 458 |  |
| 39 | settings-open | 11 |  | 9/27 | 48 | 470 |  |
| 40 | settings | 2837 |  | 32/114 | 48 | 468 |  |
| 41 | td-after-scroll-open | 10 |  | 16/38 | 125 | 520 | boot js-start 389183, layout-mounted 389300, hydrated 389341, splash-hide 389341, cache-read 390539, core-ready 390554, manifest 394186, resolved 394197, market-core 430641, details-cache-read 439279, suitability-built 439279, post-refresh-wait 439317, rows-prepared 515744, search-index-idle 515744, detail-filters-idle 515744, leading-requested 515744, last-intent 515744, pricing-ready 516229, last-rows 516229, rates-ready 516592, pricing-starts 1, filter-runs 1, filter-rows 6328, filter-yields 6, filter-ms 151, sort-runs 1, sort-rows 3175, sort-yields 5, sort-ms 25 |
| 42 | td-after-scroll-scroll | 760 |  | 25/59 | 61 | 529 |  |
| 43 | td-after-scroll | 12 |  |  |  | 528 |  |
| 44 | profile-open | 11 |  | 10/27 | 44 | 534 |  |
| 45 | profile-tap-id | 29 |  | 12/17 | 81 | 535 |  |
| 46 | profile-scroll | 2683 |  |  |  | 535 |  |
| 47 | profile | 12 |  |  |  | 534 |  |
| 48 | product-history-open | 212 |  | 15/28 | 200 | 587 | 1 errors |
| 49 | product-history | 14 |  |  |  | 564 |  |
| 50 | bank-history-open | 21315 |  | 15/26 | 150 | 617 | no settle |
| 51 | bank-history | 10 |  | 4/6 | 48 | 464 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 6485 |  | 16/29 | 150 | 474 | 1 errors |
| 53 | mortgage-history-tap-1 | 13 |  | 137/390 | 48 | 489 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 10 |  |  |  | 584 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 18:23:23.906 E/australianrates( 5205): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 18:26:41.371 E/australianrates( 8808): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 18:27:47.941 E/australianrates( 9758): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 18:28:11.950 E/australianrates(10189): Not starting debugger since process cannot load the jdwp agent.
12-19 18:28:12.869 E/unknown:StateWrapperImpl(10189): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-19 18:28:53.082 E/australianrates(10799): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 18:32:15.139 E/australianrates(13501): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 18:33:22.605 E/australianrates(14415): Not starting debugger since process cannot load the jdwp agent.
```
