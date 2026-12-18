# App explorer: 1.0.584 (640)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 20.0 s loading capture window · loading samples at least 17.9 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 8777 |  | 37/59 | 200 | 646 | 1 errors; start 1570ms |
| 2 | browse-open | 2411 |  | 20/24 | 97 | 720 | boot js-start 68149, layout-mounted 68323, cache-read 68381, hydrated 68490, splash-hide 68490, manifest 69635, resolved 69654, core-fetched 72349, core-saved 72704, browse-ready 72734, market-core 72797, details-start 77157, rows-prepared 87983, search-index-idle 87983, detail-filters-idle 87983, leading-requested 87983, last-intent 87983, last-pricing 88288, leading-scoped 92662, leading-page 92662, pricing-ready 94147, last-rows 94147, rates-ready 95251, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5040, filter-runs 2, filter-rows 37409, filter-yields 16, filter-ms 724, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 231 |
| 3 | browse | 31 |  |  |  | 711 |  |
| 4 | save-alert-open | 28 |  |  |  | 723 |  |
| 5 | save-alert-tap-contains | 36 |  | 12/17 | 109 | 726 |  |
| 6 | save-alert | 15 |  |  |  | 728 |  |
| 7 | save-alert-dismiss-alert | 50 |  | 2/2 | 121 | 742 |  |
| 8 | watchlist-seed-open | 15 |  |  |  | 896 |  |
| 9 | watchlist-seed-2 | 52 |  | 0/1 | 11 | 656 |  |
| 10 | watchlist-seed-2-dismiss-alert | 4638 |  | 2/2 | 150 | 798 |  |
| 11 | watchlist-open | 14 |  | 9/21 | 53 | 787 |  |
| 12 | watchlist-tap-1 | 37 |  | 1/1 | 16 | 760 |  |
| 13 | watchlist | 16 |  |  |  | 759 |  |
| 14 | research-policy-path-open | 14 |  | 15/28 | 117 | 776 |  |
| 15 | research-policy-path-tap-1 | 2324 |  | 23/44 | 65 | 812 |  |
| 16 | research-policy-path-tap-2 | 40 |  | 1/1 | 16 | 783 |  |
| 17 | research-policy-path | 14 |  |  |  | 782 |  |
| 18 | product-disclosures-open | 7312 |  | 28/44 | 150 | 537 | 1 errors |
| 19 | product-disclosures | 788 |  | 32/58 | 65 | 539 |  |
| 20 | published-savings-open | 18 |  | 16/27 | 150 | 568 |  |
| 21 | published-savings | 18 |  |  |  | 568 |  |
| 22 | published-td-open | 18 |  | 15/22 | 57 | 533 |  |
| 23 | published-td | 28 |  |  |  | 613 |  |
| 24 | savings-bands-open | 7581 |  | 21/28 | 200 | 625 | 1 errors |
| 25 | savings-bands | 18 |  |  |  | 561 |  |
| 26 | projections-open | 8502 |  | 14/21 | 350 | 238 | 2 errors |
| 27 | projections-scroll | 796 |  | 25/55 | 65 | 243 |  |
| 28 | projections | 15 |  |  |  | 293 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 7513 |  | 16/26 | 200 | 601 | 1 errors |
| 30 | product-facts | 766 |  | 30/58 | 61 | 561 |  |
| 31 | rba-open | 14 |  | 13/21 | 69 | 593 |  |
| 32 | rba | 16 |  |  |  | 595 |  |
| 33 | market-open | 18 |  | 22/39 | 73 | 513 |  |
| 34 | market | 16 |  | 10/18 | 48 | 427 |  |
| 35 | rba-response-open | 15 |  | 13/27 | 105 | 442 |  |
| 36 | rba-response | 16 |  |  |  | 436 |  |
| 37 | bank-behaviour-open | 14 |  | 15/29 | 117 | 456 |  |
| 38 | bank-behaviour | 18 |  |  |  | 463 |  |
| 39 | settings-open | 13 |  | 10/23 | 73 | 471 |  |
| 40 | settings | 2923 |  | 47/102 | 61 | 466 |  |
| 41 | td-after-scroll-open | 14 |  | 19/36 | 81 | 530 | boot js-start 447394, layout-mounted 447589, hydrated 447590, splash-hide 447590, cache-read 449378, core-ready 449430, manifest 453056, resolved 453129, market-core 497174, details-cache-read 508778, suitability-built 508778, post-refresh-wait 508816, rows-prepared 586120, search-index-idle 586120, detail-filters-idle 586120, leading-requested 586120, last-intent 586120, pricing-ready 586645, last-rows 586645, rates-ready 587029, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 6, filter-ms 112, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 32 |
| 42 | td-after-scroll-scroll | 822 |  | 32/54 | 69 | 527 |  |
| 43 | td-after-scroll | 13 |  |  |  | 527 |  |
| 44 | profile-open | 13 |  | 12/23 | 61 | 533 |  |
| 45 | profile-tap-id | 36 |  | 15/17 | 97 | 536 |  |
| 46 | profile-scroll | 2734 |  |  |  | 536 |  |
| 47 | profile | 13 |  |  |  | 536 |  |
| 48 | product-history-open | 7195 |  | 20/30 | 150 | 463 | 1 errors |
| 49 | product-history | 14 |  |  |  | 414 |  |
| 50 | bank-history-open | 22206 |  | 17/26 | 150 | 465 | no settle |
| 51 | bank-history | 13 |  | 3/4 | 77 | 458 | timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7032 |  | 26/43 | 81 | 680 | 1 errors |
| 53 | mortgage-history-tap-1 | 8836 |  | 183/349 | 61 | 432 | not found: {"label":"30 days"} |
| 54 | mortgage-history | 15 |  |  |  | 531 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-18 22:28:11.580 E/australianrates( 4879): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-18 22:31:50.855 E/australianrates( 8723): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-18 22:33:08.541 E/australianrates( 9748): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-18 22:33:40.344 E/australianrates(10203): Not starting debugger since process cannot load the jdwp agent.
12-18 22:33:41.571 E/unknown:StateWrapperImpl(10203): Race between StateWrapperImpl destruction and updateState
```

### 29 product-facts-open
```
12-18 22:34:31.098 E/australianrates(10979): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-18 22:38:09.471 E/australianrates(13756): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-18 22:39:26.300 E/australianrates(14723): Not starting debugger since process cannot load the jdwp agent.
```
