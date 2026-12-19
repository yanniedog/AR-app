# App explorer: 1.0.585 (641)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 19.8 s loading capture window · loading samples at least 17.8 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7617 |  | 42/59 | 200 | 647 | 1 errors; start 1845ms |
| 2 | browse-open | 24 |  | 17/23 | 65 | 698 | boot js-start 66250, layout-mounted 66540, cache-read 66618, hydrated 66722, splash-hide 66722, manifest 67711, resolved 67790, core-fetched 69958, core-saved 70211, browse-ready 70235, market-core 70289, details-start 74106, rows-prepared 85843, search-index-idle 85843, detail-filters-idle 85843, leading-requested 85843, last-intent 85843, last-pricing 86073, leading-scoped 89656, leading-page 89656, pricing-ready 90853, last-rows 90853, rates-ready 94363, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4264, filter-runs 2, filter-rows 37409, filter-yields 34, filter-ms 2146, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 1133 |
| 3 | browse | 33 |  |  |  | 716 |  |
| 4 | save-alert-open | 24 |  |  |  | 718 |  |
| 5 | save-alert-tap-contains | 43 |  | 10/16 | 93 | 721 |  |
| 6 | save-alert | 13 |  |  |  | 724 |  |
| 7 | save-alert-dismiss-alert | 69 |  | 4/4 | 121 | 750 |  |
| 8 | watchlist-seed-open | 14 |  |  |  | 908 |  |
| 9 | watchlist-seed-2 | 49 |  | 1/1 | 17 | 675 |  |
| 10 | watchlist-seed-2-dismiss-alert | 4476 |  | 1/2 | 150 | 778 |  |
| 11 | watchlist-open | 13 |  | 10/21 | 61 | 800 |  |
| 12 | watchlist-tap-1 | 36 |  | 1/1 | 16 | 780 |  |
| 13 | watchlist | 15 |  |  |  | 778 |  |
| 14 | research-policy-path-open | 14 |  | 13/28 | 117 | 795 |  |
| 15 | research-policy-path-tap-1 | 2334 |  | 22/43 | 65 | 832 |  |
| 16 | research-policy-path-tap-2 | 38 |  | 0/1 | 13 | 803 |  |
| 17 | research-policy-path | 16 |  |  |  | 803 |  |
| 18 | product-disclosures-open | 8191 |  | 28/40 | 150 | 588 | 1 errors |
| 19 | product-disclosures | 772 |  | 29/56 | 65 | 564 |  |
| 20 | published-savings-open | 17 |  | 16/26 | 150 | 595 |  |
| 21 | published-savings | 16 |  |  |  | 594 |  |
| 22 | published-td-open | 18 |  | 15/23 | 48 | 608 |  |
| 23 | published-td | 16 |  |  |  | 608 |  |
| 24 | savings-bands-open | 89 |  | 17/28 | 200 | 607 | 1 errors |
| 25 | savings-bands | 20 |  |  |  | 560 |  |
| 26 | projections-open | 7923 |  | 20/33 | 300 | 275 | 1 errors |
| 27 | projections-scroll | 731 |  | 24/54 | 65 | 249 |  |
| 28 | projections | 14 |  |  |  | 284 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 68 |  | 16/26 | 250 | 455 | 1 errors |
| 30 | product-facts | 828 |  | 30/56 | 65 | 408 |  |
| 31 | rba-open | 14 |  | 14/21 | 81 | 441 |  |
| 32 | rba | 17 |  |  |  | 445 |  |
| 33 | market-open | 17 |  | 21/41 | 61 | 469 |  |
| 34 | market | 18 |  | 11/19 | 73 | 632 |  |
| 35 | rba-response-open | 2279 |  | 13/28 | 117 | 467 |  |
| 36 | rba-response | 16 |  |  |  | 459 |  |
| 37 | bank-behaviour-open | 14 |  | 17/25 | 150 | 471 |  |
| 38 | bank-behaviour | 17 |  |  |  | 480 |  |
| 39 | settings-open | 14 |  | 12/25 | 57 | 482 |  |
| 40 | settings | 2933 |  | 52/99 | 65 | 478 |  |
| 41 | td-after-scroll-open | 14 |  | 24/40 | 85 | 512 | boot js-start 436265, layout-mounted 436435, hydrated 436556, splash-hide 436556, cache-read 438152, core-ready 438171, manifest 441924, resolved 441940, market-core 480739, details-cache-read 497652, suitability-built 497653, post-refresh-wait 497694, rows-prepared 572810, search-index-idle 572810, detail-filters-idle 572810, leading-requested 572810, last-intent 572810, pricing-ready 573379, last-rows 573379, rates-ready 573746, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 136, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 31 |
| 42 | td-after-scroll-scroll | 745 |  | 32/50 | 65 | 515 |  |
| 43 | td-after-scroll | 15 |  |  |  | 515 |  |
| 44 | profile-open | 14 |  | 12/27 | 57 | 518 |  |
| 45 | profile-tap-id | 38 |  | 16/18 | 150 | 518 |  |
| 46 | profile-scroll | 2763 |  |  |  | 521 |  |
| 47 | profile | 14 |  |  |  | 521 |  |
| 48 | product-history-open | 7674 |  | 18/27 | 200 | 631 | 1 errors |
| 49 | product-history | 14 |  |  |  | 567 |  |
| 50 | bank-history-open | 22089 |  | 20/29 | 150 | 620 | no settle |
| 51 | bank-history | 13 |  | 4/4 | 65 | 469 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7978 |  | 25/46 | 200 | 473 | 1 errors |
| 53 | mortgage-history-tap-1 | 8885 |  | 174/359 | 61 | 443 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 14 |  |  |  | 547 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-19 02:19:56.886 E/australianrates( 4879): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-19 02:23:33.356 E/australianrates( 8802): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 02:24:51.411 E/australianrates( 9842): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 02:25:17.001 E/australianrates(10222): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 02:26:07.296 E/australianrates(10983): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 02:29:43.514 E/australianrates(13747): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 02:31:00.170 E/australianrates(14684): Not starting debugger since process cannot load the jdwp agent.
```
