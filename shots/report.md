# App explorer: 1.0.478 (534)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 7031 |  | 34/51 | 200 | 417 | 1 errors; start 1804ms; boot js-start 60996, layout-mounted 61259, cache-read 61324, hydrated 61443, splash-hide 61443, manifest 62093, resolved 62668, core-fetched 63998, core-saved 64293, pricing-wait-suitability 64403, search-index-idle 64403, details-start 64583, details-fetched 67007, rows-prepared 68524, detail-filters-idle 68524, leading-requested 68524, last-pricing 68524, suitability-built 68701, post-refresh-wait 68803, leading-scoped 69263, leading-page 69263, pricing-ready 76504, last-rows 76504, rates-ready 76784, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 165, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7782, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 145, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 42 |
| 2 | browse-open | 74 |  |  |  | 580 |  |
| 3 | browse | 28 |  |  |  | 681 |  |
| 4 | watchlist-seed-open | 69 |  |  |  | 551 |  |
| 5 | watchlist-seed-1 | 30 |  | 1/1 | 16 | 520 |  |
| 6 | watchlist-seed-2 | 59 |  | 1/1 | 17 | 520 |  |
| 7 | watchlist-open | 53 |  | 11/21 | 61 | 531 |  |
| 8 | watchlist-tap-1 | 26 |  | 2/2 | 34 | 532 |  |
| 9 | watchlist | 13 |  |  |  | 535 |  |
| 10 | research-policy-path-open | 38 |  | 17/31 | 57 | 556 |  |
| 11 | research-policy-path-tap-1 | 2238 |  | 24/44 | 69 | 572 |  |
| 12 | research-policy-path-tap-2 | 28 |  | 1/1 | 16 | 575 |  |
| 13 | research-policy-path | 14 |  |  |  | 574 |  |
| 14 | product-disclosures-open | 62 |  | 19/33 | 77 | 657 |  |
| 15 | product-disclosures-tap-1 | 27 |  | 79/184 | 69 | 658 |  |
| 16 | product-disclosures-tap-2 | 28 |  | 2/4 | 27 | 651 |  |
| 17 | product-disclosures-tap-3 | 28 |  | 13/43 | 53 | 670 |  |
| 18 | product-disclosures | 12 |  |  |  | 644 |  |
| 19 | trends-open | 40 |  | 23/39 | 65 | 662 |  |
| 20 | trends | 12 |  |  |  | 649 |  |
| 21 | search-open | 46 |  | 30/51 | 81 | 685 |  |
| 22 | search | 12 |  |  |  | 654 |  |
| 23 | bank-rates-open | 48 |  | 17/34 | 57 | 665 |  |
| 24 | bank-rates | 12 |  |  |  | 658 |  |
| 25 | compare-open | 37 |  | 10/20 | 85 | 660 |  |
| 26 | compare | 12 |  |  |  | 658 |  |
| 27 | audit-stall-timeout-open | 42 |  | 12/27 | 61 | 662 |  |
| 28 | audit-stall-timeout-tap-1 | 26 |  | 2/2 | 17 | 661 |  |
| 29 | audit-stall-timeout-tap-2 | 38 |  | 13/32 | 81 | 666 |  |
| 30 | audit-stall-timeout | 11 |  |  |  | 666 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 41 |  | 11/28 | 65 | 671 |  |
| 32 | projections | 12 |  |  |  | 668 |  |
| 33 | product-facts-open | 42 |  | 28/40 | 65 | 727 |  |
| 34 | product-facts-tap-1 | 32 |  | 56/133 | 65 | 745 |  |
| 35 | product-facts | 777 |  | 24/69 | 57 | 757 |  |
| 36 | rba-open | 2622 |  | 10/26 | 73 | 736 |  |
| 37 | rba | 11 |  |  |  | 723 |  |
| 38 | rba-scrolled-open | 42 |  | 2/4 | 17 | 727 |  |
| 39 | rba-scrolled | 2126 |  | 32/91 | 48 | 726 |  |
| 40 | rba-response-open | 41 |  | 12/27 | 57 | 738 |  |
| 41 | rba-response | 12 |  |  |  | 734 |  |
| 42 | settings-open | 34 |  | 14/30 | 48 | 745 |  |
| 43 | settings | 2903 |  | 35/111 | 53 | 743 |  |
| 44 | debug-log-open | 39 |  | 10/26 | 44 | 747 |  |
| 45 | debug-log-tap-1 | 26 |  | 2/2 | 34 | 746 |  |
| 46 | debug-log-tap-2 | 26 |  | 21/54 | 61 | 753 |  |
| 47 | debug-log | 12 |  |  |  | 752 |  |
| 48 | profile-open | 40 |  | 11/27 | 57 | 758 |  |
| 49 | profile-tap-id | 28 |  | 14/18 | 150 | 760 |  |
| 50 | profile | 12 |  |  |  | 759 |  |
| 51 | product-history-open | 45 |  | 18/36 | 101 | 804 |  |
| 52 | product-history | 25 |  | 1/3 | 16 | 790 |  |
| 53 | bank-history-open | 38 |  | 20/40 | 81 | 843 |  |
| 54 | bank-history | 11 |  | 4/6 | 17 | 830 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 55 |  | 29/48 | 65 | 869 |  |
| 56 | mortgage-history-scroll | 753 |  | 30/69 | 65 | 921 |  |
| 57 | mortgage-history | 12 |  | 2/3 | 16 | 868 |  |

## Errors

### 1 cold start
```
12-05 01:34:18.516 E/australianrates( 5294): Not starting debugger since process cannot load the jdwp agent.
```
