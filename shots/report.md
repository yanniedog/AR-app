# App explorer: 1.0.546 (602)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 18.7 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 7

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 22152 |  | 49/70 | 200 | 481 | 1 errors; start 2771ms |
| 2 | browse-open | 4796 |  | 17/27 | 101 | 513 | boot js-start 64355, layout-mounted 64966, cache-read 65088, hydrated 65392, splash-hide 65392, manifest 66925, resolved 68337, core-fetched 71427, core-saved 71862, details-start 72231, details-fetched 83009, suitability-built 84239, post-refresh-wait 85635, rows-prepared 93355, search-index-idle 93355, detail-filters-idle 93355, leading-requested 93355, last-intent 93355, last-pricing 93503, leading-scoped 94515, leading-page 94515, pricing-ready 101520, last-rows 101520, rates-ready 101886, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 144, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7691, filter-runs 2, filter-rows 37741, filter-yields 6, filter-ms 91, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 50 |
| 3 | browse | 16 |  |  |  | 519 |  |
| 4 | watchlist-seed-open | 14 |  |  |  | 605 |  |
| 5 | watchlist-seed-1 | 32 |  | 14/18 | 73 | 636 |  |
| 6 | watchlist-seed-2 | 10 |  |  |  | 636 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 10 |  | 11/17 | 81 | 626 |  |
| 8 | watchlist-tap-1 | 11 |  |  |  | 635 | not found: {"label":"Compare"} |
| 9 | watchlist | 11 |  |  |  | 624 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 10 |  | 22/27 | 93 | 640 |  |
| 11 | research-policy-path-tap-1 | 11 |  |  |  | 636 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 11 |  |  |  | 636 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 12 |  |  |  | 635 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 12 |  | 14/22 | 93 | 657 |  |
| 15 | product-disclosures | 688 |  |  |  | 648 |  |
| 16 | published-savings-open | 12 |  | 19/27 | 113 | 672 |  |
| 17 | published-savings | 13 |  |  |  | 666 |  |
| 18 | published-td-open | 12 |  | 12/21 | 61 | 680 |  |
| 19 | published-td | 13 |  |  |  | 675 |  |
| 20 | save-alert-open | 12 |  | 21/26 | 117 | 688 |  |
| 21 | save-alert-tap-contains | 11 |  |  |  | 678 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 11 |  |  |  | 678 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 14 |  | 16/23 | 77 | 651 |  |
| 24 | filtered-lender-mortgages | 683 |  |  |  | 643 |  |
| 25 | projections-open | 11 |  | 19/25 | 69 | 651 |  |
| 26 | projections | 689 |  |  |  | 641 |  |
| 27 | product-facts-open | 11 |  | 20/23 | 85 | 653 |  |
| 28 | product-facts | 679 |  |  |  | 649 |  |
| 29 | rba-open | 12 |  | 10/19 | 97 | 669 |  |
| 30 | rba | 12 |  |  |  | 660 |  |
| 31 | market-open | 11 |  | 11/18 | 81 | 664 | 13 errors |
| 32 | market | 11 |  |  |  | 658 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 10 |  | 17/24 | 85 | 665 | 13 errors |
| 34 | rba-response | 12 |  |  |  | 657 |  |
| 35 | bank-behaviour-open | 11 |  | 22/31 | 101 | 673 | 13 errors |
| 36 | bank-behaviour | 12 |  |  |  | 668 |  |
| 37 | settings-open | 12 |  | 16/24 | 85 | 675 | 13 errors |
| 38 | settings | 2696 |  |  |  | 672 |  |
| 39 | debug-log-open | 12 |  | 15/23 | 81 | 676 | 13 errors |
| 40 | debug-log-tap-1 | 10 |  |  |  | 678 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 10 |  |  |  | 679 | not found: {"label":"Debug log"} |
| 42 | debug-log | 10 |  |  |  | 679 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 11 |  | 14/21 | 69 | 683 |  |
| 44 | profile-tap-id | 9 |  |  |  | 681 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2683 |  |  |  | 681 |  |
| 46 | profile | 10 |  |  |  | 681 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 10 |  | 19/27 | 73 | 697 | 13 errors |
| 48 | product-history | 10 |  |  |  | 693 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 10 |  | 50/65 | 97 | 774 |  |
| 50 | bank-history | 28 |  | 352/430 | 109 | 757 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 11 |  | 32/49 | 89 | 792 |  |
| 52 | mortgage-history-tap-1 | 10 |  |  |  | 789 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 10 |  |  |  | 774 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 15:38:04.214 E/australianrates( 5173): Not starting debugger since process cannot load the jdwp agent.
```

### 31 market-open
```
12-16 15:45:53.618 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:45:53.619 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:45:53.619 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:45:53.619 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:45:53.619 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:45:53.619 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:45:53.619 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:45:53.619 E/unknown:ReactNative( 5173): append@1:866252
```

### 33 rba-response-open
```
12-16 15:46:18.051 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:46:18.052 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:46:18.052 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:46:18.052 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:46:18.052 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:46:18.052 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:46:18.052 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:46:18.052 E/unknown:ReactNative( 5173): append@1:866252
```

### 35 bank-behaviour-open
```
12-16 15:46:34.121 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:46:34.121 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:46:34.121 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:46:34.121 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:46:34.121 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:46:34.121 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:46:34.121 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:46:34.121 E/unknown:ReactNative( 5173): append@1:866252
```

### 37 settings-open
```
12-16 15:46:50.651 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:46:50.652 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:46:50.652 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:46:50.652 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:46:50.652 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:46:50.652 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:46:50.652 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:46:50.652 E/unknown:ReactNative( 5173): append@1:866252
```

### 39 debug-log-open
```
12-16 15:47:08.868 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:47:08.869 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:47:08.869 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:47:08.869 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:47:08.869 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:47:08.869 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:47:08.869 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:47:08.869 E/unknown:ReactNative( 5173): append@1:866252
```

### 47 product-history-open
```
12-16 15:50:08.085 E/ReactNativeJS( 5173): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:50:08.085 E/unknown:ReactNative( 5173): ?anon_0_@1:2810287
12-16 15:50:08.085 E/unknown:ReactNative( 5173): SyntheticError@1:165175
12-16 15:50:08.085 E/unknown:ReactNative( 5173): Wrapper@1:165690
12-16 15:50:08.085 E/unknown:ReactNative( 5173): _callSuper@1:150554
12-16 15:50:08.085 E/unknown:ReactNative( 5173): _construct@1:166038
12-16 15:50:08.085 E/unknown:ReactNative( 5173): _next@1:597175
12-16 15:50:08.085 E/unknown:ReactNative( 5173): append@1:866252
```
