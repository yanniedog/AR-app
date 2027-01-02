# App explorer: 1.0.611 (667)

**Loading outside the scripted session:** 4 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #57 mortgage-history-tap-1: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #58 mortgage-history: 17.9 s loading capture window · loading samples at least 15.8 s apart
- #54 bank-history-open: 17.8 s loading capture window · loading samples at least 15.7 s apart
- #55 bank-history: 16.7 s loading capture window · loading samples at least 11.2 s apart

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 65 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 10495 |  | 69/103 | 150 | 577 | 5 errors; start 3096ms |
| 2 | browse-open | 38 |  | 18/22 | 117 | 610 |  |
| 3 | browse | 62 |  | 2/2 | 32 | 624 | boot js-start 76202, layout-mounted 76773, cache-read 76888, hydrated 77080, splash-hide 77080, manifest 78714, resolved 78741, core-fetched 81339, core-saved 81744, browse-ready 81775, market-core 81869, details-start 87851, rows-prepared 100288, search-index-idle 100288, detail-filters-idle 100288, leading-requested 100288, last-intent 100288, last-pricing 100699, leading-scoped 103512, leading-page 103512, pricing-ready 111363, last-rows 111363, rates-ready 118707, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9600, filter-runs 2, filter-rows 34851, filter-yields 45, filter-ms 6297, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 769 |
| 4 | browse-changelog-list | 47 |  |  |  | 643 |  |
| 5 | browse-changelog-target | 27 |  |  |  | 636 |  |
| 6 | browse-changelog-close | 16 |  |  |  | 641 |  |
| 7 | save-alert-open | 2299 |  | 3/3 | 81 | 547 |  |
| 8 | save-alert-tap-contains | 67 |  | 12/16 | 89 | 637 |  |
| 9 | save-alert | 25 |  |  |  | 599 |  |
| 10 | save-alert-dismiss-alert | 42 |  | 1/1 | 150 | 609 |  |
| 11 | watchlist-seed-open | 19 |  | 1/1 | 18 | 624 |  |
| 12 | watchlist-seed-2 | 44 |  | 1/1 | 17 | 617 |  |
| 13 | watchlist-seed-2-dismiss-alert | 23 |  | 2/2 | 200 | 643 |  |
| 14 | watchlist-open | 16 |  | 12/19 | 113 | 638 |  |
| 15 | watchlist-tap-1 | 58 |  | 0/1 | 14 | 637 |  |
| 16 | watchlist | 16 |  |  |  | 616 |  |
| 17 | research-policy-path-open | 16 |  | 15/26 | 65 | 629 |  |
| 18 | research-policy-path-tap-1 | 2367 |  | 27/41 | 77 | 663 |  |
| 19 | research-policy-path-tap-2 | 40 |  | 1/1 | 17 | 637 |  |
| 20 | research-policy-path | 16 |  |  |  | 636 |  |
| 21 | product-disclosures-open | 7853 |  | 28/38 | 300 | 460 | 1 errors |
| 22 | product-disclosures | 779 |  | 31/49 | 73 | 461 |  |
| 23 | published-td-open | 22 |  | 19/26 | 200 | 482 |  |
| 24 | published-td | 23 |  |  |  | 481 |  |
| 25 | savings-bands-open | 73 |  | 22/28 | 350 | 534 | 1 errors |
| 26 | savings-bands | 18 |  |  |  | 478 |  |
| 27 | projections-open | 7458 |  | 20/26 | 400 | 246 | 1 errors |
| 28 | projections-scroll | 718 |  | 13/22 | 73 | 220 |  |
| 29 | projections | 17 |  |  |  | 276 |  |
| 30 | product-facts-open | 7863 |  | 21/27 | 350 | 536 | 1 errors |
| 31 | product-facts | 745 |  | 33/51 | 73 | 480 |  |
| 32 | rba-open | 19 |  | 13/18 | 150 | 511 |  |
| 33 | rba | 24 |  |  |  | 511 |  |
| 34 | market-open | 16 |  | 28/42 | 73 | 367 |  |
| 35 | market | 18 |  |  |  | 366 |  |
| 36 | rba-response-open | 17 |  | 20/33 | 150 | 371 |  |
| 37 | rba-response | 27 |  |  |  | 441 |  |
| 38 | bank-behaviour-open | 16 |  | 12/21 | 200 | 446 |  |
| 39 | bank-behaviour | 18 |  |  |  | 443 |  |
| 40 | settings-open | 16 |  | 14/21 | 65 | 455 |  |
| 41 | settings | 3093 |  | 59/94 | 73 | 459 |  |
| 42 | settings-changelog-list | 16 |  | 127/231 | 65 | 461 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 459 |  |
| 44 | settings-changelog-close | 16 |  |  |  | 459 |  |
| 45 | td-after-scroll-open | 15 |  | 23/34 | 129 | 509 | boot js-start 484968, layout-mounted 485172, hydrated 485779, splash-hide 485779, cache-read 487511, core-ready 487533, manifest 491386, resolved 491403, market-core 536472, details-cache-read 564087, suitability-built 564087, post-refresh-wait 564301, rows-prepared 709634, search-index-idle 709634, detail-filters-idle 709634, leading-requested 709634, last-intent 709634, pricing-ready 710268, last-rows 710268, rates-ready 710713, pricing-starts 1, filter-runs 1, filter-rows 4532, filter-yields 6, filter-ms 173, sort-runs 1, sort-rows 1813, sort-yields 5, sort-ms 27 |
| 46 | td-after-scroll-scroll | 849 |  | 34/50 | 77 | 513 |  |
| 47 | td-after-scroll | 17 |  |  |  | 514 |  |
| 48 | profile-open | 16 |  | 16/24 | 77 | 518 |  |
| 49 | profile-tap-id | 43 |  | 16/16 | 150 | 519 |  |
| 50 | profile-scroll | 2750 |  |  |  | 519 |  |
| 51 | profile | 16 |  |  |  | 518 |  |
| 52 | product-history-open | 7690 |  | 17/27 | 350 | 465 | 1 errors |
| 53 | product-history | 19 |  |  |  | 464 |  |
| 54 | bank-history-open | 20049 |  | 18/23 | 200 | 511 | no settle |
| 55 | bank-history | 21207 |  | 4/4 | 65 | 641 | no settle; timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7489 |  | 27/36 | 200 | 427 | 1 errors |
| 57 | mortgage-history-tap-1 | 20377 |  | 107/164 | 69 | 455 | no settle |
| 58 | mortgage-history | 20192 |  |  |  | 440 | no settle |
| 59 | unlisted-savings-filter-open | 27 |  | 35/44 | 93 | 518 | boot js-start 882165, layout-mounted 882392, hydrated 882973, splash-hide 882973, cache-read 884530, core-ready 884561, manifest 888191, resolved 888504, rows-prepared 959706, search-index-idle 959706, detail-filters-idle 959706, leading-requested 959706, last-intent 959706, pricing-ready 960226, last-rows 960226, rates-ready 960975, pricing-starts 1, filter-runs 1, filter-rows 1696, filter-yields 1, filter-ms 303, sort-runs 1, sort-rows 297, sort-yields 1, sort-ms 144 |
| 60 | unlisted-savings-filter-tap-1 | 4492 |  | 15/16 | 150 | 521 |  |
| 61 | unlisted-savings-filter-tap-2 | 42 |  | 2/2 | 32 | 521 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 516 |  |
| 63 | settings-optional-reporting-open | 16 |  | 20/28 | 101 | 525 |  |
| 64 | settings-optional-reporting-tap-1 | 44 |  | 71/108 | 73 | 522 |  |
| 65 | settings-optional-reporting | 15 |  |  |  | 521 | timeout waiting for {"label":"Paused"} |

## Errors

### 1 cold start
```
01-02 08:22:38.292 E/australianrates( 4720): Not starting debugger since process cannot load the jdwp agent.
01-02 08:22:54.864 E/unknown:SurfaceMountingManager( 4720): Stopping surface [1]
01-02 08:22:54.873 E/unknown:IntBufferBatchMountItem( 4720): Skipping batch of MountItems; was stopped [1].
01-02 08:22:54.895 E/unknown:SurfaceMountingManager( 4720): Surface [1] was stopped on SurfaceMountingManager.
01-02 08:22:54.909 E/unknown:IntBufferBatchMountItem( 4720): Skipping batch of MountItems; was stopped [1].
```

### 21 product-disclosures-open
```
01-02 08:27:21.601 E/australianrates( 9408): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
01-02 08:28:18.954 E/australianrates(10204): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
01-02 08:28:46.720 E/australianrates(10602): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
01-02 08:29:27.873 E/australianrates(11154): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
01-02 08:34:33.587 E/australianrates(14809): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
01-02 08:36:05.043 E/australianrates(15846): Not starting debugger since process cannot load the jdwp agent.
```
