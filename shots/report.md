# App explorer: 1.0.587 (643)

**Loading outside the scripted session:** 4 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #50 bank-history-open: 18.4 s loading capture window · loading samples at least 16.2 s apart
- #53 mortgage-history-tap-1: 18.3 s loading capture window · loading samples at least 16.1 s apart
- #54 mortgage-history: 18.3 s loading capture window · loading samples at least 16.1 s apart
- #51 bank-history: 16.4 s loading capture window · loading samples at least 11.5 s apart

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 54 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 12644 |  | 63/79 | 200 | 642 | 5 errors; start 3466ms |
| 2 | browse-open | 2529 |  | 19/24 | 117 | 701 | boot js-start 74358, layout-mounted 74832, cache-read 75013, hydrated 75367, splash-hide 75367, manifest 76322, resolved 76736, core-fetched 80937, core-saved 81665, browse-ready 81732, market-core 82064, details-start 88356, rows-prepared 100537, search-index-idle 100537, detail-filters-idle 100537, leading-requested 100537, last-intent 100537, last-pricing 101458, leading-scoped 105933, leading-page 105933, pricing-ready 108371, last-rows 108371, rates-ready 110725, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6047, filter-runs 2, filter-rows 37409, filter-yields 32, filter-ms 1659, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 530 |
| 3 | browse | 40 |  |  |  | 720 |  |
| 4 | save-alert-open | 34 |  |  |  | 713 |  |
| 5 | save-alert-tap-contains | 112 |  | 12/13 | 150 | 715 |  |
| 6 | save-alert | 35 |  |  |  | 717 |  |
| 7 | save-alert-dismiss-alert | 202 |  | 1/1 | 200 | 720 |  |
| 8 | watchlist-seed-open | 24 |  | 1/1 | 16 | 728 |  |
| 9 | watchlist-seed-2 | 3045 |  | 4/4 | 150 | 806 |  |
| 10 | watchlist-seed-2-dismiss-alert | 25 |  |  |  | 971 |  |
| 11 | watchlist-open | 18 |  | 11/19 | 97 | 696 |  |
| 12 | watchlist-tap-1 | 56 |  | 1/1 | 17 | 692 |  |
| 13 | watchlist | 21 |  |  |  | 657 |  |
| 14 | research-policy-path-open | 18 |  | 16/25 | 150 | 674 |  |
| 15 | research-policy-path-tap-1 | 2451 |  | 29/39 | 93 | 706 |  |
| 16 | research-policy-path-tap-2 | 53 |  | 1/1 | 18 | 682 |  |
| 17 | research-policy-path | 19 |  |  |  | 680 |  |
| 18 | product-disclosures-open | 7755 |  | 25/31 | 250 | 533 | 1 errors |
| 19 | product-disclosures | 763 |  | 30/45 | 89 | 535 |  |
| 20 | published-savings-open | 21 |  | 13/17 | 250 | 560 |  |
| 21 | published-savings | 20 |  |  |  | 561 |  |
| 22 | published-td-open | 26 |  | 17/21 | 69 | 573 |  |
| 23 | published-td | 25 |  |  |  | 574 |  |
| 24 | savings-bands-open | 7681 |  | 23/28 | 300 | 531 | 1 errors |
| 25 | savings-bands | 20 |  |  |  | 534 |  |
| 26 | projections-open | 7810 |  | 10/13 | 350 | 219 | 1 errors |
| 27 | projections-scroll | 842 |  | 32/45 | 85 | 240 |  |
| 28 | projections | 19 |  |  |  | 295 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 2647 |  | 23/29 | 300 | 561 | 1 errors |
| 30 | product-facts | 734 |  | 15/25 | 77 | 534 |  |
| 31 | rba-open | 21 |  | 12/18 | 125 | 563 |  |
| 32 | rba | 24 |  |  |  | 564 |  |
| 33 | market-open | 26 |  | 32/37 | 93 | 589 |  |
| 34 | market | 21 |  |  |  | 589 |  |
| 35 | rba-response-open | 19 |  | 20/30 | 150 | 622 |  |
| 36 | rba-response | 19 |  |  |  | 469 |  |
| 37 | bank-behaviour-open | 19 |  | 15/21 | 200 | 468 |  |
| 38 | bank-behaviour | 19 |  |  |  | 461 |  |
| 39 | settings-open | 18 |  | 14/21 | 77 | 467 |  |
| 40 | settings | 3143 |  | 55/85 | 85 | 472 |  |
| 41 | td-after-scroll-open | 18 |  | 28/37 | 101 | 504 | boot js-start 485401, layout-mounted 485614, hydrated 486320, splash-hide 486320, cache-read 488039, core-ready 488065, manifest 491479, resolved 491503, market-core 534042, details-cache-read 565942, suitability-built 565943, post-refresh-wait 566226, rows-prepared 626401, search-index-idle 626401, detail-filters-idle 626401, leading-requested 626401, last-intent 626401, pricing-ready 627114, last-rows 627114, rates-ready 627671, pricing-starts 1, filter-runs 1, filter-rows 6333, filter-yields 8, filter-ms 202, sort-runs 1, sort-rows 3186, sort-yields 8, sort-ms 88 |
| 42 | td-after-scroll-scroll | 725 |  | 16/23 | 81 | 505 |  |
| 43 | td-after-scroll | 18 |  |  |  | 505 |  |
| 44 | profile-open | 16 |  | 12/18 | 89 | 506 |  |
| 45 | profile-tap-id | 47 |  | 14/16 | 113 | 507 |  |
| 46 | profile-scroll | 2759 |  |  |  | 507 |  |
| 47 | profile | 17 |  |  |  | 507 |  |
| 48 | product-history-open | 7440 |  | 21/26 | 300 | 535 | 1 errors |
| 49 | product-history | 24 |  |  |  | 537 |  |
| 50 | bank-history-open | 20705 |  | 20/27 | 150 | 585 | no settle |
| 51 | bank-history | 20947 |  | 3/4 | 117 | 703 | no settle; timeout waiting for {"label":"Move detail"} |
| 52 | mortgage-history-open | 7026 |  | 25/35 | 133 | 568 | 1 errors |
| 53 | mortgage-history-tap-1 | 20798 |  | 111/155 | 85 | 608 | no settle |
| 54 | mortgage-history | 20573 |  |  |  | 634 | no settle |

## Errors

### 1 cold start
```
12-19 07:50:37.926 E/australianrates( 4660): Not starting debugger since process cannot load the jdwp agent.
12-19 07:50:58.865 E/unknown:SurfaceMountingManager( 4660): Stopping surface [1]
12-19 07:50:58.872 E/unknown:IntBufferBatchMountItem( 4660): Skipping batch of MountItems; was stopped [1].
12-19 07:50:58.908 E/unknown:SurfaceMountingManager( 4660): Surface [1] was stopped on SurfaceMountingManager.
12-19 07:50:58.909 E/unknown:IntBufferBatchMountItem( 4660): Skipping batch of MountItems; was stopped [1].
```

### 18 product-disclosures-open
```
12-19 07:54:40.785 E/australianrates( 8862): Not starting debugger since process cannot load the jdwp agent.
```

### 24 savings-bands-open
```
12-19 07:56:03.174 E/australianrates( 9907): Not starting debugger since process cannot load the jdwp agent.
```

### 26 projections-open
```
12-19 07:56:36.591 E/australianrates(10358): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-19 07:57:29.901 E/australianrates(11025): Not starting debugger since process cannot load the jdwp agent.
```

### 48 product-history-open
```
12-19 08:01:14.189 E/australianrates(13792): Not starting debugger since process cannot load the jdwp agent.
```

### 52 mortgage-history-open
```
12-19 08:02:47.144 E/australianrates(14794): Not starting debugger since process cannot load the jdwp agent.
```
