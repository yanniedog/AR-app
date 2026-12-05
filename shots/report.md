# App explorer: 1.0.485 (541)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 18601 |  | 47/61 | 200 | 450 | 1 errors; start 2082ms |
| 2 | browse-open | 5981 |  | 4/4 | 48 | 534 | boot js-start 66163, layout-mounted 66483, cache-read 66601, hydrated 66827, splash-hide 66827, manifest 67388, resolved 68021, core-fetched 70017, core-saved 70449, pricing-wait-suitability 70676, search-index-idle 70676, details-start 70997, details-fetched 76507, rows-prepared 81334, detail-filters-idle 81334, leading-requested 81334, last-pricing 81334, suitability-built 81808, leading-scoped 82871, leading-page 82871, post-refresh-wait 83461, pricing-ready 97815, last-rows 97815, rates-ready 99296, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 267, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16017, filter-runs 2, filter-rows 37686, filter-yields 31, filter-ms 1191, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 126 |
| 3 | browse | 33 |  |  |  | 705 |  |
| 4 | watchlist-seed-open | 2817 |  | 1/2 | 23 | 532 |  |
| 5 | watchlist-seed-1 | 2603 |  | 0/1 | 9 | 521 |  |
| 6 | watchlist-seed-2 | 31 |  | 1/1 | 16 | 518 |  |
| 7 | watchlist-open | 45 |  | 16/21 | 44 | 550 |  |
| 8 | watchlist-tap-1 | 30 |  | 1/2 | 36 | 527 |  |
| 9 | watchlist | 13 |  |  |  | 525 |  |
| 10 | research-policy-path-open | 47 |  | 21/27 | 150 | 558 |  |
| 11 | research-policy-path-tap-1 | 2306 |  | 35/68 | 61 | 551 |  |
| 12 | research-policy-path-tap-2 | 36 |  | 1/1 | 16 | 553 |  |
| 13 | research-policy-path | 13 |  |  |  | 551 |  |
| 14 | product-disclosures-open | 47 |  | 20/34 | 81 | 696 |  |
| 15 | product-disclosures-tap-1 | 36 |  | 90/167 | 73 | 705 |  |
| 16 | product-disclosures-tap-2 | 33 |  | 2/2 | 17 | 696 |  |
| 17 | product-disclosures-tap-3 | 12 |  | 122/278 | 57 | 725 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 13 |  |  |  | 690 |  |
| 19 | trends-open | 39 |  | 27/40 | 125 | 713 |  |
| 20 | trends | 14 |  |  |  | 695 |  |
| 21 | search-open | 40 |  | 38/51 | 93 | 709 |  |
| 22 | search | 14 |  |  |  | 699 |  |
| 23 | bank-rates-open | 49 |  | 17/28 | 77 | 729 |  |
| 24 | bank-rates | 14 |  |  |  | 707 |  |
| 25 | compare-open | 44 |  | 12/18 | 93 | 712 |  |
| 26 | compare | 14 |  |  |  | 707 |  |
| 27 | audit-stall-timeout-open | 47 |  | 12/26 | 65 | 711 |  |
| 28 | audit-stall-timeout-tap-1 | 42 |  | 13/30 | 48 | 711 |  |
| 29 | audit-stall-timeout-tap-2 | 36 |  | 18/27 | 85 | 716 |  |
| 30 | audit-stall-timeout | 14 |  |  |  | 715 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 47 |  | 24/39 | 69 | 735 |  |
| 32 | projections | 14 |  |  |  | 719 |  |
| 33 | product-facts-open | 40 |  | 28/40 | 57 | 765 |  |
| 34 | product-facts-tap-1 | 14 |  | 174/358 | 69 | 760 | not found: {"label":"Product facts"} |
| 35 | product-facts | 698 |  | 14/31 | 48 | 748 |  |
| 36 | rba-open | 50 |  | 16/28 | 53 | 799 |  |
| 37 | rba | 14 |  |  |  | 757 |  |
| 38 | rba-scrolled-open | 46 |  | 3/5 | 32 | 758 |  |
| 39 | rba-scrolled | 2238 |  | 46/82 | 61 | 758 |  |
| 40 | rba-response-open | 41 |  | 20/38 | 65 | 768 |  |
| 41 | rba-response | 15 |  |  |  | 764 |  |
| 42 | settings-open | 45 |  | 24/49 | 65 | 775 |  |
| 43 | settings | 2908 |  | 49/94 | 65 | 774 |  |
| 44 | debug-log-open | 55 |  | 14/23 | 42 | 791 |  |
| 45 | debug-log-tap-1 | 33 |  | 13/30 | 48 | 778 |  |
| 46 | debug-log-tap-2 | 40 |  | 15/25 | 57 | 786 |  |
| 47 | debug-log | 13 |  |  |  | 785 |  |
| 48 | profile-open | 38 |  | 14/28 | 57 | 790 |  |
| 49 | profile-tap-id | 38 |  | 15/17 | 121 | 792 |  |
| 50 | profile | 13 |  |  |  | 792 |  |
| 51 | product-history-open | 39 |  | 21/37 | 89 | 833 |  |
| 52 | product-history | 13 |  | 1/2 | 16 | 819 |  |
| 53 | bank-history-open | 39 |  | 23/37 | 85 | 852 |  |
| 54 | bank-history | 13 |  | 7/8 | 32 | 848 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 40 |  | 29/43 | 65 | 919 |  |
| 56 | mortgage-history-scroll | 762 |  | 34/61 | 69 | 917 |  |
| 57 | mortgage-history | 12 |  | 8/10 | 32 | 884 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 07:19:55.976 E/australianrates( 4906): Not starting debugger since process cannot load the jdwp agent.
```
