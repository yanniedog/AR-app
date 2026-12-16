# App explorer: 1.0.550 (606)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 18.8 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 5

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 21991 |  | 49/73 | 200 | 494 | 1 errors; start 1985ms |
| 2 | browse-open | 4655 |  | 13/24 | 133 | 516 |  |
| 3 | browse | 31 |  |  |  | 524 |  |
| 4 | save-alert-open | 14 |  |  |  | 581 |  |
| 5 | save-alert-tap-contains | 41 |  | 12/17 | 81 | 594 |  |
| 6 | save-alert | 18 |  |  |  | 613 |  |
| 7 | save-alert-dismiss-alert | 96 |  | 2/2 | 150 | 587 |  |
| 8 | watchlist-seed-open | 13 |  | 3/3 | 32 | 618 | boot js-start 72120, layout-mounted 72519, cache-read 72629, hydrated 72838, splash-hide 72838, manifest 74133, resolved 74171, core-fetched 76857, core-saved 77330, market-core 77391, details-start 77528, details-fetched 91815, suitability-built 93539, details-saved 93653, post-refresh-wait 97205, refresh-done 98272, rows-prepared 108947, search-index-idle 108947, detail-filters-idle 108947, leading-requested 108947, last-intent 108947, last-pricing 109240, leading-scoped 110337, leading-page 110337, pricing-ready 160830, last-rows 160830, rates-ready 161117, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4227, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 51147, filter-runs 2, filter-rows 37741, filter-yields 19, filter-ms 103, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 44 |
| 9 | watchlist-seed-2 | 32 |  | 1/1 | 17 | 610 |  |
| 10 | watchlist-seed-2-dismiss-alert | 16 |  |  |  | 622 |  |
| 11 | watchlist-open | 12 |  | 11/18 | 73 | 627 |  |
| 12 | watchlist-tap-1 | 32 |  | 1/1 | 16 | 626 |  |
| 13 | watchlist | 13 |  |  |  | 625 |  |
| 14 | research-policy-path-open | 12 |  | 14/26 | 81 | 642 |  |
| 15 | research-policy-path-tap-1 | 2291 |  | 24/39 | 65 | 678 |  |
| 16 | research-policy-path-tap-2 | 34 |  | 1/1 | 16 | 652 |  |
| 17 | research-policy-path | 13 |  |  |  | 650 |  |
| 18 | product-disclosures-open | 5126 |  | 26/44 | 300 | 337 | 1 errors |
| 19 | product-disclosures | 1010 |  | 28/59 | 65 | 327 |  |
| 20 | published-savings-open | 13 |  | 17/29 | 125 | 432 |  |
| 21 | published-savings | 15 |  |  |  | 430 |  |
| 22 | published-td-open | 14 |  | 13/21 | 48 | 424 |  |
| 23 | published-td | 14 |  |  |  | 421 |  |
| 24 | filtered-lender-mortgages-open | 13 |  | 11/24 | 77 | 455 |  |
| 25 | filtered-lender-mortgages | 762 |  | 14/26 | 57 | 460 |  |
| 26 | projections-open | 2203 |  | 16/33 | 77 | 460 |  |
| 27 | projections-scroll | 758 |  | 29/54 | 73 | 465 |  |
| 28 | projections | 12 |  |  |  | 462 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7182 |  | 20/30 | 200 | 306 | 1 errors |
| 30 | product-facts | 761 |  | 22/49 | 77 | 303 |  |
| 31 | rba-open | 12 |  | 11/21 | 81 | 455 |  |
| 32 | rba | 14 |  |  |  | 465 |  |
| 33 | market-open | 12 |  | 22/39 | 65 | 489 |  |
| 34 | market | 19 |  |  |  | 478 |  |
| 35 | rba-response-open | 12 |  | 15/28 | 109 | 493 |  |
| 36 | rba-response | 13 |  |  |  | 484 |  |
| 37 | bank-behaviour-open | 12 |  | 13/25 | 150 | 489 |  |
| 38 | bank-behaviour | 14 |  |  |  | 488 |  |
| 39 | settings-open | 13 |  | 11/26 | 65 | 496 |  |
| 40 | settings | 2958 |  | 51/97 | 65 | 493 |  |
| 41 | debug-log-open | 12 |  | 12/23 | 57 | 496 |  |
| 42 | debug-log-tap-1 | 34 |  | 13/31 | 48 | 496 |  |
| 43 | debug-log-tap-2 | 32 |  | 15/26 | 69 | 500 |  |
| 44 | debug-log | 14 |  |  |  | 499 |  |
| 45 | profile-open | 12 |  | 10/27 | 57 | 504 |  |
| 46 | profile-tap-id | 34 |  | 14/16 | 121 | 504 |  |
| 47 | profile-scroll | 2733 |  |  |  | 505 |  |
| 48 | profile | 13 |  |  |  | 504 |  |
| 49 | product-history-open | 7130 |  | 20/30 | 250 | 353 | 1 errors |
| 50 | product-history | 13 |  |  |  | 337 |  |
| 51 | bank-history-open | 2198 |  | 20/30 | 97 | 460 |  |
| 52 | bank-history | 14 |  | 4/4 | 19 | 539 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 7243 |  | 29/45 | 150 | 330 | 1 errors |
| 54 | mortgage-history-tap-1 | 30 |  | 205/407 | 61 | 549 |  |
| 55 | mortgage-history | 14 |  |  |  | 553 |  |

## Errors

### 1 cold start
```
12-16 19:37:00.817 E/australianrates( 4988): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-16 19:40:06.950 E/australianrates( 8771): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-16 19:42:00.689 E/australianrates(10338): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-16 19:45:03.948 E/australianrates(12936): Not starting debugger since process cannot load the jdwp agent.
```

### 53 mortgage-history-open
```
12-16 19:45:59.381 E/australianrates(13636): Not starting debugger since process cannot load the jdwp agent.
```
