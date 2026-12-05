# App explorer: 1.0.486 (542)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 17.9 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 27007 |  | 55/67 | 300 | 478 | 1 errors; start 3929ms |
| 2 | browse-open | 9026 |  | 4/4 | 32 | 555 | boot js-start 74435, layout-mounted 75147, cache-read 75423, hydrated 75958, splash-hide 75958, manifest 76646, resolved 77631, core-fetched 81059, core-saved 81699, pricing-wait-suitability 82068, search-index-idle 82068, details-start 82460, details-fetched 92976, rows-prepared 96997, detail-filters-idle 96997, leading-requested 96997, last-pricing 96997, leading-scoped 98772, leading-page 98772, suitability-built 98900, post-refresh-wait 99332, pricing-ready 117157, last-rows 117157, rates-ready 118315, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 305, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19669, filter-runs 2, filter-rows 37686, filter-yields 23, filter-ms 517, sort-runs 1, sort-rows 2145, sort-yields 3, sort-ms 184 |
| 3 | browse | 52 |  |  |  | 474 |  |
| 4 | watchlist-seed-open | 2651 |  | 2/2 | 61 | 464 |  |
| 5 | watchlist-seed-1 | 100 |  |  |  | 562 |  |
| 6 | watchlist-seed-2 | 60 |  | 2/2 | 32 | 535 |  |
| 7 | watchlist-open | 86 |  | 16/21 | 65 | 559 |  |
| 8 | watchlist-tap-1 | 42 |  | 2/2 | 34 | 540 |  |
| 9 | watchlist | 16 |  |  |  | 537 |  |
| 10 | research-policy-path-open | 54 |  | 23/28 | 150 | 573 |  |
| 11 | research-policy-path-tap-1 | 2394 |  | 29/42 | 85 | 608 |  |
| 12 | research-policy-path-tap-2 | 41 |  | 1/1 | 16 | 581 |  |
| 13 | research-policy-path | 19 |  |  |  | 582 |  |
| 14 | product-disclosures-open | 65 |  | 25/33 | 81 | 671 |  |
| 15 | product-disclosures-tap-1 | 42 |  | 100/140 | 101 | 677 |  |
| 16 | product-disclosures-tap-2 | 39 |  |  |  | 660 |  |
| 17 | product-disclosures-tap-3 | 15 |  | 148/239 | 77 | 676 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 16 |  |  |  | 659 |  |
| 19 | trends-open | 72 |  | 24/29 | 117 | 672 |  |
| 20 | trends | 16 |  |  |  | 665 |  |
| 21 | search-open | 4227 |  | 42/54 | 97 | 671 |  |
| 22 | search | 16 |  |  |  | 670 |  |
| 23 | bank-rates-open | 56 |  | 21/29 | 89 | 699 |  |
| 24 | bank-rates | 17 |  |  |  | 678 |  |
| 25 | compare-open | 52 |  | 13/17 | 113 | 691 |  |
| 26 | compare | 16 |  |  |  | 679 |  |
| 27 | audit-stall-timeout-open | 47 |  | 16/24 | 77 | 689 |  |
| 28 | audit-stall-timeout-tap-1 | 38 |  | 14/26 | 73 | 683 |  |
| 29 | audit-stall-timeout-tap-2 | 38 |  | 21/25 | 101 | 687 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 688 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 49 |  | 25/37 | 113 | 710 |  |
| 32 | projections | 16 |  |  |  | 695 |  |
| 33 | product-facts-open | 14316 |  | 44/57 | 73 | 753 | 3 errors |
| 34 | product-facts-tap-1 | 44 |  | 95/131 | 101 | 772 |  |
| 35 | product-facts | 817 |  | 36/48 | 89 | 786 |  |
| 36 | rba-open | 45 |  | 17/26 | 61 | 778 |  |
| 37 | rba | 16 |  |  |  | 768 |  |
| 38 | rba-scrolled-open | 48 |  | 4/5 | 32 | 777 |  |
| 39 | rba-scrolled | 2313 |  | 55/67 | 93 | 773 |  |
| 40 | rba-response-open | 53 |  | 27/35 | 65 | 790 |  |
| 41 | rba-response | 17 |  |  |  | 782 |  |
| 42 | settings-open | 56 |  | 29/42 | 85 | 799 |  |
| 43 | settings | 2988 |  | 63/85 | 81 | 797 |  |
| 44 | debug-log-open | 51 |  | 17/24 | 81 | 805 |  |
| 45 | debug-log-tap-1 | 41 |  | 14/27 | 85 | 805 |  |
| 46 | debug-log-tap-2 | 40 |  | 14/23 | 77 | 814 |  |
| 47 | debug-log | 17 |  |  |  | 813 |  |
| 48 | profile-open | 3429 |  | 18/24 | 73 | 857 |  |
| 49 | profile-tap-id | 39 |  | 12/13 | 200 | 828 |  |
| 50 | profile | 16 |  |  |  | 830 |  |
| 51 | product-history-open | 3790 |  | 31/38 | 117 | 815 |  |
| 52 | product-history | 17 |  | 3/3 | 16 | 810 |  |
| 53 | bank-history-open | 47 |  | 26/32 | 85 | 842 |  |
| 54 | bank-history | 15 |  | 7/9 | 36 | 829 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 58 |  | 40/49 | 77 | 878 |  |
| 56 | mortgage-history-scroll | 855 |  | 42/53 | 97 | 876 |  |
| 57 | mortgage-history | 14 |  | 7/8 | 48 | 852 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 08:12:08.612 E/australianrates( 4681): Not starting debugger since process cannot load the jdwp agent.
```

### 33 product-facts-open
```
12-05 08:18:36.382 W/ReactNativeJS( 4681): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 08:18:38.184 W/ReactNativeJS( 4681): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 08:18:40.803 W/ReactNativeJS( 4681): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```
