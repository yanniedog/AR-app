# App explorer: 1.0.484 (540)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 17518 |  | 47/58 | 200 | 421 | 14 errors; start 3706ms |
| 2 | browse-open | 12432 |  | 13/14 | 48 | 573 | boot js-start 72328, layout-mounted 73038, cache-read 73209, hydrated 73534, splash-hide 73534, manifest 75033, resolved 75572, core-fetched 78418, core-saved 79091, pricing-wait-suitability 79319, search-index-idle 79319, details-start 80291, details-fetched 84772, rows-prepared 86914, detail-filters-idle 86914, leading-requested 86914, last-pricing 86914, suitability-built 87125, post-refresh-wait 87250, leading-scoped 88223, leading-page 88223, pricing-ready 98414, last-rows 98414, rates-ready 99138, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 231, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11269, filter-runs 2, filter-rows 37686, filter-yields 15, filter-ms 567, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 46 |
| 3 | browse | 39 |  |  |  | 727 |  |
| 4 | watchlist-seed-open | 2884 |  | 2/2 | 30 | 528 |  |
| 5 | watchlist-seed-1 | 2692 |  | 1/1 | 32 | 535 |  |
| 6 | watchlist-seed-2 | 82 |  | 1/1 | 20 | 521 |  |
| 7 | watchlist-open | 68 |  | 15/20 | 85 | 533 |  |
| 8 | watchlist-tap-1 | 88 |  | 2/2 | 44 | 535 |  |
| 9 | watchlist | 18 |  |  |  | 533 |  |
| 10 | research-policy-path-open | 89 |  | 19/28 | 150 | 575 |  |
| 11 | research-policy-path-tap-1 | 2393 |  | 42/61 | 81 | 608 |  |
| 12 | research-policy-path-tap-2 | 49 |  | 1/1 | 32 | 578 |  |
| 13 | research-policy-path | 18 |  |  |  | 585 |  |
| 14 | product-disclosures-open | 62 |  |  |  | 583 |  |
| 15 | product-disclosures-tap-1 | 47 |  | 122/176 | 93 | 703 |  |
| 16 | product-disclosures-tap-2 | 45 |  | 4/5 | 48 | 694 |  |
| 17 | product-disclosures-tap-3 | 18 |  | 145/250 | 73 | 703 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 19 |  |  |  | 666 |  |
| 19 | trends-open | 64 |  | 25/34 | 93 | 681 |  |
| 20 | trends | 19 |  |  |  | 672 |  |
| 21 | search-open | 4108 |  | 43/50 | 113 | 685 |  |
| 22 | search | 20 |  |  |  | 676 |  |
| 23 | bank-rates-open | 59 |  | 20/23 | 97 | 693 |  |
| 24 | bank-rates | 19 |  |  |  | 683 |  |
| 25 | compare-open | 59 |  | 16/18 | 150 | 695 |  |
| 26 | compare | 19 |  |  |  | 684 |  |
| 27 | audit-stall-timeout-open | 57 |  | 19/26 | 73 | 697 |  |
| 28 | audit-stall-timeout-tap-1 | 51 |  | 16/25 | 61 | 689 |  |
| 29 | audit-stall-timeout-tap-2 | 74 |  | 16/27 | 150 | 694 |  |
| 30 | audit-stall-timeout | 19 |  |  |  | 694 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 67 |  | 32/39 | 97 | 713 |  |
| 32 | projections | 20 |  |  |  | 701 |  |
| 33 | product-facts-open | 6728 |  | 30/36 | 73 | 764 |  |
| 34 | product-facts-tap-1 | 18 |  | 216/319 | 85 | 757 | not found: {"label":"Product facts"} |
| 35 | product-facts | 758 |  | 17/28 | 77 | 748 |  |
| 36 | rba-open | 81 |  | 19/27 | 73 | 771 |  |
| 37 | rba | 21 |  |  |  | 764 |  |
| 38 | rba-scrolled-open | 64 |  | 4/5 | 36 | 769 |  |
| 39 | rba-scrolled | 2155 |  | 45/61 | 81 | 769 |  |
| 40 | rba-response-open | 57 |  | 20/33 | 73 | 786 |  |
| 41 | rba-response | 21 |  |  |  | 778 |  |
| 42 | settings-open | 59 |  | 29/44 | 69 | 795 |  |
| 43 | settings | 3285 |  | 66/88 | 85 | 793 |  |
| 44 | debug-log-open | 3678 |  | 19/24 | 85 | 810 |  |
| 45 | debug-log-tap-1 | 50 |  | 18/27 | 77 | 804 |  |
| 46 | debug-log-tap-2 | 61 |  | 18/25 | 89 | 818 |  |
| 47 | debug-log | 19 |  |  |  | 815 |  |
| 48 | profile-open | 58 |  | 16/23 | 69 | 825 |  |
| 49 | profile-tap-id | 65 |  | 14/16 | 200 | 828 |  |
| 50 | profile | 18 |  |  |  | 827 |  |
| 51 | product-history-open | 59 |  | 34/42 | 101 | 870 |  |
| 52 | product-history | 18 |  | 5/7 | 32 | 869 |  |
| 53 | bank-history-open | 72 |  | 24/35 | 85 | 872 |  |
| 54 | bank-history | 17 |  | 6/11 | 32 | 846 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 3787 |  | 35/41 | 93 | 882 |  |
| 56 | mortgage-history-scroll | 785 |  | 35/52 | 85 | 891 |  |
| 57 | mortgage-history | 17 |  | 8/10 | 38 | 870 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 06:23:24.268 E/australianrates( 4623): Not starting debugger since process cannot load the jdwp agent.
12-05 06:23:37.937 E/ReactNativeJS( 4623): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-05 06:23:37.939 E/unknown:ReactNative( 4623): ?anon_0_@1:2766888
12-05 06:23:37.939 E/unknown:ReactNative( 4623): SyntheticError@1:163508
12-05 06:23:37.939 E/unknown:ReactNative( 4623): Wrapper@1:164023
12-05 06:23:37.939 E/unknown:ReactNative( 4623): _callSuper@1:148896
12-05 06:23:37.939 E/unknown:ReactNative( 4623): _construct@1:164371
12-05 06:23:37.939 E/unknown:ReactNative( 4623): _next@1:595361
```
