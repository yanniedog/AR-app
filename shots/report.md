# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 18.4 s loading capture window · loading samples at least 16.3 s apart
- #53 mortgage-history-tap-1: 18.3 s loading capture window · loading samples at least 16.2 s apart
- #51 bank-history: 15.9 s loading capture window · loading samples at least 11.4 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 11957 |  | 45/60 | 300 | 665 | 1 errors; start 3489ms |
| 2 | browse-open | 3475 |  | 12/19 | 150 | 699 |  |
| 3 | browse | 47 |  |  |  | 704 | boot js-start 71974, layout-mounted 72606, cache-read 72793, hydrated 73046, splash-hide 73046, manifest 74802, resolved 75028, core-fetched 78082, core-saved 78683, browse-ready 78724, market-core 78835, details-start 86089, rows-prepared 94895, search-index-idle 94895, detail-filters-idle 94895, leading-requested 94895, last-intent 94895, last-pricing 95072, leading-scoped 101896, leading-page 101896, pricing-ready 107608, last-rows 107608, rates-ready 112076, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 63, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11568, filter-runs 2, filter-rows 37409, filter-yields 40, filter-ms 3507, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 675 |
| 4 | save-alert-open | 76 |  |  |  | 723 |  |
| 5 | save-alert-tap-contains | 105 |  | 13/16 | 133 | 721 |  |
| 6 | save-alert | 32 |  |  |  | 722 |  |
| 7 | save-alert-dismiss-alert | 97 |  | 1/1 | 150 | 725 |  |
| 8 | watchlist-seed-open | 43 |  | 1/1 | 20 | 732 |  |
| 9 | watchlist-seed-2 | 111 |  | 1/1 | 27 | 708 |  |
| 10 | watchlist-seed-2-dismiss-alert | 55 |  |  |  | 840 |  |
| 11 | watchlist-open | 19 |  | 13/18 | 97 | 639 |  |
| 12 | watchlist-tap-1 | 52 |  | 1/1 | 18 | 626 |  |
| 13 | watchlist | 19 |  |  |  | 618 |  |
| 14 | research-policy-path-open | 20 |  | 16/28 | 121 | 634 |  |
| 15 | research-policy-path-tap-1 | 50 |  | 24/33 | 81 | 666 |  |
| 16 | research-policy-path-tap-2 | 53 |  | 1/1 | 18 | 643 |  |
| 17 | research-policy-path | 19 |  |  |  | 642 |  |
| 18 | product-disclosures-open | 7157 |  | 22/29 | 250 | 540 | 1 errors |
| 19 | product-disclosures | 829 |  | 31/46 | 85 | 541 |  |
| 20 | published-savings-open | 24 |  | 17/21 | 200 | 568 |  |
| 21 | published-savings | 20 |  |  |  | 567 |  |
| 22 | published-td-open | 20 |  | 19/22 | 57 | 580 |  |
| 23 | published-td | 20 |  |  |  | 581 |  |
| 24 | savings-bands-open | 7662 |  | 22/27 | 350 | 539 | 1 errors |
| 25 | savings-bands | 21 |  |  |  | 540 |  |
| 26 | projections-open | 106 |  | 17/21 | 500 | 275 | 1 errors |
| 27 | projections-scroll | 749 |  | 33/48 | 77 | 248 |  |
| 28 | projections | 25 |  |  |  | 290 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 6932 |  | 20/28 | 300 | 546 | 1 errors |
| 30 | product-facts | 724 |  | 15/21 | 65 | 540 |  |
| 31 | rba-open | 38 |  | 14/19 | 150 | 570 |  |
| 32 | rba | 20 |  |  |  | 571 |  |
| 33 | market-open | 22 |  | 26/35 | 81 | 598 |  |
| 34 | market | 21 |  |  |  | 597 |  |
| 35 | rba-response-open | 21 |  | 21/32 | 133 | 659 |  |
| 36 | rba-response | 21 |  |  |  | 718 |  |
| 37 | bank-behaviour-open | 18 |  | 16/25 | 150 | 735 |  |
| 38 | bank-behaviour | 19 |  |  |  | 728 |  |
| 39 | settings-open | 18 |  | 14/24 | 81 | 503 |  |
| 40 | settings | 3151 |  | 63/85 | 85 | 507 |  |
| 41 | td-after-scroll-open | 18 |  | 27/36 | 101 | 536 | boot js-start 474505, layout-mounted 474718, hydrated 475440, splash-hide 475440, cache-read 477007, core-ready 477033, manifest 480436, resolved 480481, market-core 526622, details-cache-read 554367, suitability-built 554367, post-refresh-wait 554631, rows-prepared 619782, search-index-idle 619782, detail-filters-idle 619782, leading-requested 619782, last-intent 619782, pricing-ready 620520, last-rows 620520, rates-ready 621100, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 8, filter-ms 218, sort-runs 1, sort-rows 3186, sort-yields 8, sort-ms 94 |
| 42 | td-after-scroll-scroll | 762 |  | 20/22 | 89 | 539 |  |
| 43 | td-after-scroll | 18 |  |  |  | 539 |  |
| 44 | profile-open | 18 |  | 13/21 | 73 | 541 |  |
| 45 | profile-tap-id | 48 |  | 13/14 | 133 | 541 |  |
| 46 | profile-scroll | 2755 |  |  |  | 541 |  |
| 47 | profile | 19 |  |  |  | 541 |  |
| 48 | product-history-open | 7438 |  | 19/25 | 300 | 541 | 1 errors |
| 49 | product-history | 19 |  |  |  | 543 |  |
| 50 | bank-history-open | 20722 |  | 20/25 | 150 | 590 | no settle |
| 51 | bank-history | 20424 |  | 4/4 | 97 | 709 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7048 |  | 27/31 | 300 | 568 | 1 errors |
| 53 | mortgage-history-tap-1 | 20584 |  | 192/290 | 77 | 654 | no settle; not found: {"label":"30 days"} |
| 54 | mortgage-history | 17 |  | 8/10 | 133 | 690 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-18 18:25:18.832 E/australianrates( 4447): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-18 18:29:19.108 E/australianrates( 9266): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-18 18:30:41.000 E/australianrates(10257): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-18 18:31:14.547 E/australianrates(10715): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-18 18:32:02.188 E/australianrates(11316): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-18 18:35:51.055 E/australianrates(14117): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-18 18:37:23.472 E/australianrates(15163): Not starting debugger since process cannot load the jdwp agent.
```
