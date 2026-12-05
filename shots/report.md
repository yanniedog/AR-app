# App explorer: 1.0.490 (546)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 18.4 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 26052 |  | 48/64 | 250 | 468 | 1 errors; start 2605ms |
| 2 | browse-open | 5949 |  | 2/2 | 32 | 539 |  |
| 3 | browse | 100 |  | 2/2 | 81 | 560 | boot js-start 84092, layout-mounted 84378, cache-read 84469, hydrated 84734, splash-hide 84734, manifest 85787, resolved 86385, core-fetched 89394, core-saved 89714, pricing-wait-suitability 89826, search-index-idle 89826, details-start 90002, details-fetched 97741, rows-prepared 104877, detail-filters-idle 104877, leading-requested 104877, last-pricing 104877, suitability-built 106008, post-refresh-wait 106277, leading-scoped 107758, leading-page 107758, refresh-done 131881, pricing-ready 132759, last-rows 132759, rates-ready 134250, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 329, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 27068, filter-runs 2, filter-rows 37686, filter-yields 16, filter-ms 473, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 74 |
| 4 | watchlist-seed-open | 2463 |  | 2/2 | 20 | 466 |  |
| 5 | watchlist-seed-1 | 92 |  |  |  | 545 |  |
| 6 | watchlist-seed-2 | 44 |  |  |  | 550 |  |
| 7 | watchlist-open | 62 |  | 7/7 | 65 | 545 |  |
| 8 | watchlist-tap-1 | 15 |  |  |  | 538 | not found: {"label":"Compare"} |
| 9 | watchlist | 16 |  |  |  | 540 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 54 |  | 21/26 | 150 | 588 |  |
| 11 | research-policy-path-tap-1 | 2388 |  | 32/46 | 81 | 573 |  |
| 12 | research-policy-path-tap-2 | 39 |  | 1/1 | 16 | 593 |  |
| 13 | research-policy-path | 16 |  |  |  | 587 |  |
| 14 | product-disclosures-open | 75 |  | 18/27 | 73 | 650 |  |
| 15 | product-disclosures-tap-1 | 41 |  | 102/167 | 77 | 678 |  |
| 16 | product-disclosures-tap-2 | 55 |  |  |  | 687 |  |
| 17 | product-disclosures-tap-3 | 14 |  | 134/260 | 65 | 666 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 16 |  |  |  | 665 |  |
| 19 | trends-open | 53 |  | 30/42 | 89 | 694 |  |
| 20 | trends | 16 |  |  |  | 671 |  |
| 21 | search-open | 46 |  | 39/58 | 81 | 679 |  |
| 22 | search | 16 |  |  |  | 676 |  |
| 23 | bank-rates-open | 46 |  | 18/28 | 85 | 703 |  |
| 24 | bank-rates | 16 |  |  |  | 685 |  |
| 25 | compare-open | 60 |  | 13/16 | 133 | 705 |  |
| 26 | compare | 16 |  |  |  | 685 |  |
| 27 | audit-stall-timeout-open | 55 |  | 18/27 | 65 | 714 |  |
| 28 | audit-stall-timeout-tap-1 | 48 |  | 16/29 | 65 | 692 |  |
| 29 | audit-stall-timeout-tap-2 | 42 |  | 19/29 | 93 | 697 |  |
| 30 | audit-stall-timeout | 15 |  |  |  | 697 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 50 |  | 24/40 | 89 | 720 |  |
| 32 | projections | 16 |  |  |  | 701 |  |
| 33 | product-facts-open | 48 |  | 17/26 | 77 | 727 |  |
| 34 | product-facts-tap-1 | 15 |  | 201/346 | 69 | 780 | not found: {"label":"Product facts"} |
| 35 | product-facts | 740 |  | 16/30 | 69 | 744 |  |
| 36 | rba-open | 4156 |  | 16/26 | 69 | 771 |  |
| 37 | rba | 15 |  |  |  | 762 |  |
| 38 | rba-scrolled-open | 50 |  | 4/5 | 32 | 770 |  |
| 39 | rba-scrolled | 2259 |  | 49/76 | 73 | 767 |  |
| 40 | rba-response-open | 50 |  | 18/30 | 85 | 785 |  |
| 41 | rba-response | 15 |  |  |  | 776 |  |
| 42 | settings-open | 46 |  | 26/42 | 77 | 794 |  |
| 43 | settings | 3020 |  | 50/95 | 73 | 790 |  |
| 44 | debug-log-open | 46 |  | 16/23 | 73 | 810 |  |
| 45 | debug-log-tap-1 | 38 |  | 15/28 | 65 | 805 |  |
| 46 | debug-log-tap-2 | 46 |  | 15/25 | 77 | 812 |  |
| 47 | debug-log | 15 |  |  |  | 811 |  |
| 48 | profile-open | 49 |  | 17/25 | 69 | 821 |  |
| 49 | profile-tap-id | 44 |  | 15/16 | 250 | 822 |  |
| 50 | profile | 15 |  |  |  | 822 |  |
| 51 | product-history-open | 45 |  | 18/25 | 150 | 821 |  |
| 52 | product-history | 23 |  |  |  | 817 |  |
| 53 | bank-history-open | 66 |  | 23/33 | 81 | 829 |  |
| 54 | bank-history | 14 |  | 5/8 | 30 | 813 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 43 |  | 19/26 | 81 | 839 |  |
| 56 | mortgage-history-scroll | 809 |  | 46/68 | 81 | 857 |  |
| 57 | mortgage-history | 32 |  | 6/7 | 48 | 837 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 12:13:01.934 E/australianrates( 5069): Not starting debugger since process cannot load the jdwp agent.
```
