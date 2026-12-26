# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #58 mortgage-history: 20.0 s loading capture window · loading samples at least 15.6 s apart
- #54 bank-history-open: 19.9 s loading capture window · loading samples at least 17.9 s apart
- #57 mortgage-history-tap-1: 17.8 s loading capture window · loading samples at least 15.7 s apart

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 62 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 9066 |  | 44/58 | 300 | 608 | 1 errors; start 2035ms |
| 2 | browse-open | 30 |  | 20/25 | 113 | 663 | boot js-start 73083, layout-mounted 73354, cache-read 73421, hydrated 73594, splash-hide 73594, manifest 74865, resolved 74917, core-fetched 77816, core-saved 78112, browse-ready 78137, market-core 78199, details-start 83628, rows-prepared 94216, search-index-idle 94216, detail-filters-idle 94216, leading-requested 94216, last-intent 94216, last-pricing 94472, leading-scoped 96940, leading-page 96940, pricing-ready 100348, last-rows 100348, rates-ready 102664, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4573, filter-runs 2, filter-rows 36294, filter-yields 29, filter-ms 1483, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 643 |
| 3 | browse | 31 |  |  |  | 668 |  |
| 4 | browse-changelog-list | 34 |  |  |  | 665 |  |
| 5 | browse-changelog-target | 15 |  |  |  | 670 |  |
| 6 | browse-changelog-close | 2505 |  | 2/3 | 69 | 758 |  |
| 7 | save-alert-open | 16 |  |  |  | 873 |  |
| 8 | save-alert-tap-contains | 57 |  | 12/16 | 85 | 631 |  |
| 9 | save-alert | 16 |  |  |  | 647 |  |
| 10 | save-alert-dismiss-alert | 50 |  | 1/1 | 150 | 660 |  |
| 11 | watchlist-seed-open | 23 |  | 3/3 | 200 | 784 |  |
| 12 | watchlist-seed-2 | 49 |  | 0/1 | 14 | 732 |  |
| 13 | watchlist-seed-2-dismiss-alert | 20 |  |  |  | 759 |  |
| 14 | watchlist-open | 16 |  | 13/21 | 73 | 726 |  |
| 15 | watchlist-tap-1 | 37 |  | 1/1 | 18 | 723 |  |
| 16 | watchlist | 37 |  |  |  | 720 |  |
| 17 | research-policy-path-open | 15 |  | 15/28 | 101 | 735 |  |
| 18 | research-policy-path-tap-1 | 38 |  | 20/38 | 65 | 768 |  |
| 19 | research-policy-path-tap-2 | 43 |  | 1/1 | 16 | 744 |  |
| 20 | research-policy-path | 15 |  |  |  | 742 |  |
| 21 | product-disclosures-open | 7645 |  | 23/41 | 113 | 586 | 1 errors |
| 22 | product-disclosures | 813 |  | 32/54 | 65 | 526 |  |
| 23 | published-td-open | 15 |  | 18/27 | 150 | 549 |  |
| 24 | published-td | 16 |  |  |  | 549 |  |
| 25 | savings-bands-open | 8267 |  | 17/27 | 300 | 571 | 1 errors |
| 26 | savings-bands | 19 |  |  |  | 526 |  |
| 27 | projections-open | 7727 |  | 17/26 | 400 | 235 | 1 errors |
| 28 | projections-scroll | 771 |  | 29/48 | 81 | 229 |  |
| 29 | projections | 16 |  |  |  | 281 | timeout waiting for {"label":"Regular repayment"} |
| 30 | product-facts-open | 7087 |  | 20/29 | 300 | 570 | 1 errors |
| 31 | product-facts | 764 |  | 34/54 | 65 | 526 |  |
| 32 | rba-open | 17 |  | 14/24 | 93 | 559 |  |
| 33 | rba | 18 |  |  |  | 560 |  |
| 34 | market-open | 18 |  | 29/38 | 69 | 585 |  |
| 35 | market | 17 |  |  |  | 510 |  |
| 36 | rba-response-open | 18 |  | 22/32 | 150 | 442 |  |
| 37 | rba-response | 20 |  |  |  | 445 |  |
| 38 | bank-behaviour-open | 15 |  | 18/28 | 150 | 459 |  |
| 39 | bank-behaviour | 16 |  |  |  | 457 |  |
| 40 | settings-open | 2209 |  | 14/25 | 61 | 464 |  |
| 41 | settings | 2974 |  | 51/93 | 73 | 466 |  |
| 42 | settings-changelog-list | 14 |  | 115/244 | 61 | 471 |  |
| 43 | settings-changelog-target | 15 |  |  |  | 469 |  |
| 44 | settings-changelog-close | 15 |  |  |  | 469 |  |
| 45 | td-after-scroll-open | 14 |  | 19/35 | 101 | 519 | boot js-start 482305, layout-mounted 482481, hydrated 482973, splash-hide 482973, cache-read 484335, core-ready 484356, manifest 487973, resolved 488073, market-core 533088, details-cache-read 554207, suitability-built 554208, post-refresh-wait 554271, rows-prepared 705393, search-index-idle 705393, detail-filters-idle 705393, leading-requested 705393, last-intent 705393, pricing-ready 705967, last-rows 705967, rates-ready 706512, pricing-starts 1, filter-runs 1, filter-rows 5628, filter-yields 6, filter-ms 172, sort-runs 1, sort-rows 2696, sort-yields 7, sort-ms 82 |
| 46 | td-after-scroll-scroll | 782 |  | 32/49 | 73 | 527 |  |
| 47 | td-after-scroll | 15 |  |  |  | 527 |  |
| 48 | profile-open | 15 |  | 14/25 | 61 | 532 |  |
| 49 | profile-tap-id | 43 |  | 13/17 | 117 | 532 |  |
| 50 | profile-scroll | 2746 |  |  |  | 533 |  |
| 51 | profile | 15 |  |  |  | 532 |  |
| 52 | product-history-open | 6286 |  | 17/28 | 250 | 436 | 1 errors |
| 53 | product-history | 17 |  |  |  | 391 |  |
| 54 | bank-history-open | 22149 |  | 17/23 | 200 | 441 | no settle |
| 55 | bank-history | 9159 |  | 4/4 | 77 | 480 | timeout waiting for {"label":"Move detail"} |
| 56 | mortgage-history-open | 7472 |  | 29/39 | 250 | 472 | 1 errors |
| 57 | mortgage-history-tap-1 | 20111 |  | 107/160 | 69 | 463 | no settle |
| 58 | mortgage-history | 22213 |  | 5/8 | 101 | 635 | no settle |
| 59 | unlisted-savings-filter-open | 14 |  | 24/32 | 200 | 503 | boot js-start 871032, layout-mounted 871217, hydrated 871736, splash-hide 871736, cache-read 873389, core-ready 873414, manifest 876907, resolved 877140, details-cache-read 944319, suitability-built 944319, post-refresh-wait 944547, rows-prepared 950367, search-index-idle 950367, detail-filters-idle 950367, leading-requested 950367, last-intent 950367, pricing-ready 950917, last-rows 950917, rates-ready 951342, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 64, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 9 |
| 60 | unlisted-savings-filter-tap-1 | 4477 |  | 14/16 | 125 | 506 |  |
| 61 | unlisted-savings-filter-tap-2 | 39 |  | 2/2 | 32 | 513 |  |
| 62 | unlisted-savings-filter | 16 |  |  |  | 503 |  |

## Errors

### 1 cold start
```
12-26 10:16:57.172 E/australianrates( 5064): Not starting debugger since process cannot load the jdwp agent.
```

### 21 product-disclosures-open
```
12-26 10:21:29.471 E/australianrates( 9645): Not starting debugger since process cannot load the jdwp agent.
```

### 25 savings-bands-open
```
12-26 10:22:24.710 E/australianrates(10361): Not starting debugger since process cannot load the jdwp agent.
```

### 27 projections-open
```
12-26 10:22:56.744 E/australianrates(10899): Not starting debugger since process cannot load the jdwp agent.
```

### 30 product-facts-open
```
12-26 10:23:46.920 E/australianrates(11558): Not starting debugger since process cannot load the jdwp agent.
```

### 52 product-history-open
```
12-26 10:28:49.340 E/australianrates(15207): Not starting debugger since process cannot load the jdwp agent.
```

### 56 mortgage-history-open
```
12-26 10:30:15.584 E/australianrates(16169): Not starting debugger since process cannot load the jdwp agent.
```
