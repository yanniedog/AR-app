# App explorer: 1.0.564 (620)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 18.6 s loading capture window · loading samples at least 13.1 s apart

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 22460 |  | 49/65 | 200 | 484 | 1 errors; start 2330ms |
| 2 | browse-open | 38 |  | 14/23 | 97 | 603 |  |
| 3 | browse | 25 |  |  |  | 501 |  |
| 4 | save-alert-open | 32 |  |  |  | 550 |  |
| 5 | save-alert-tap-contains | 86 |  | 12/17 | 101 | 582 |  |
| 6 | save-alert | 18 |  |  |  | 599 |  |
| 7 | save-alert-dismiss-alert | 41 |  | 2/2 | 150 | 608 |  |
| 8 | watchlist-seed-open | 18 |  | 2/3 | 32 | 601 | boot js-start 64425, layout-mounted 64761, cache-read 64857, hydrated 65094, splash-hide 65094, manifest 66387, resolved 66434, core-fetched 69412, core-saved 69771, market-core 69827, details-start 70413, details-fetched 81726, suitability-built 84762, details-saved 85060, post-refresh-wait 91227, refresh-done 92364, rows-prepared 94693, search-index-idle 94693, detail-filters-idle 94693, leading-requested 94693, last-intent 94693, last-pricing 94949, leading-scoped 96156, leading-page 96156, pricing-ready 150727, last-rows 150727, rates-ready 151039, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4260, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 55310, filter-runs 2, filter-rows 37739, filter-yields 23, filter-ms 133, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 45 |
| 9 | watchlist-seed-2 | 42 |  | 1/1 | 16 | 614 |  |
| 10 | watchlist-seed-2-dismiss-alert | 13 |  |  |  | 608 |  |
| 11 | watchlist-open | 13 |  | 11/21 | 81 | 630 |  |
| 12 | watchlist-tap-1 | 2206 |  | 2/2 | 32 | 636 |  |
| 13 | watchlist | 14 |  |  |  | 617 |  |
| 14 | research-policy-path-open | 12 |  | 14/29 | 69 | 632 |  |
| 15 | research-policy-path-tap-1 | 2320 |  | 25/45 | 69 | 670 |  |
| 16 | research-policy-path-tap-2 | 34 |  | 1/1 | 16 | 643 |  |
| 17 | research-policy-path | 13 |  |  |  | 639 |  |
| 18 | product-disclosures-open | 4713 |  | 27/42 | 117 | 332 | 1 errors |
| 19 | product-disclosures | 1024 |  | 29/59 | 69 | 333 |  |
| 20 | published-savings-open | 12 |  | 16/30 | 150 | 425 |  |
| 21 | published-savings | 13 |  |  |  | 433 |  |
| 22 | published-td-open | 14 |  | 14/23 | 61 | 431 |  |
| 23 | published-td | 13 |  |  |  | 432 |  |
| 24 | filtered-lender-mortgages-open | 12 |  | 14/23 | 69 | 470 |  |
| 25 | filtered-lender-mortgages | 704 |  | 13/28 | 65 | 465 |  |
| 26 | projections-open | 7940 |  | 18/28 | 450 | 242 | 1 errors |
| 27 | projections-scroll | 754 |  | 26/54 | 77 | 190 |  |
| 28 | projections | 13 |  |  |  | 292 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7735 |  | 21/31 | 250 | 338 | 1 errors |
| 30 | product-facts | 1073 |  | 27/56 | 73 | 328 |  |
| 31 | rba-open | 11 |  | 10/18 | 85 | 421 |  |
| 32 | rba | 20 |  |  |  | 417 |  |
| 33 | market-open | 12 |  | 19/38 | 77 | 437 |  |
| 34 | market | 14 |  |  |  | 432 |  |
| 35 | rba-response-open | 13 |  | 17/28 | 113 | 447 |  |
| 36 | rba-response | 13 |  |  |  | 440 |  |
| 37 | bank-behaviour-open | 13 |  | 14/25 | 150 | 463 |  |
| 38 | bank-behaviour | 15 |  |  |  | 473 |  |
| 39 | settings-open | 12 |  | 14/25 | 57 | 480 |  |
| 40 | settings | 2891 |  | 51/94 | 65 | 473 |  |
| 41 | debug-log-open | 12 |  | 11/24 | 53 | 481 |  |
| 42 | debug-log-tap-1 | 34 |  | 15/32 | 57 | 479 |  |
| 43 | debug-log-tap-2 | 42 |  | 15/30 | 53 | 485 |  |
| 44 | debug-log | 13 |  |  |  | 484 |  |
| 45 | profile-open | 12 |  | 11/25 | 65 | 490 |  |
| 46 | profile-tap-id | 38 |  | 16/17 | 150 | 491 |  |
| 47 | profile-scroll | 2741 |  |  |  | 492 |  |
| 48 | profile | 12 |  |  |  | 491 |  |
| 49 | product-history-open | 4636 |  | 19/30 | 300 | 332 | 1 errors |
| 50 | product-history | 14 |  |  |  | 330 |  |
| 51 | bank-history-open | 4374 |  | 19/34 | 117 | 505 |  |
| 52 | bank-history | 14 |  |  |  | 526 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7652 |  | 29/46 | 200 | 338 | 1 errors |
| 54 | mortgage-history-tap-1 | 31 |  | 218/406 | 65 | 539 |  |
| 55 | mortgage-history | 14 |  |  |  | 540 |  |

## Errors

### 1 cold start
```
12-17 05:37:30.070 E/australianrates( 4763): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 05:40:37.926 E/australianrates( 9200): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-17 05:41:56.246 E/australianrates(10332): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 05:42:39.087 E/australianrates(10922): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 05:45:42.748 E/australianrates(13653): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-17 05:46:38.625 E/australianrates(14370): Not starting debugger since process cannot load the jdwp agent.
```
