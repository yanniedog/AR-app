# App explorer: 1.0.487 (543)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 50.8 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 57 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 69299 |  | 91/117 | 150 | 536 | 4 errors; start 3331ms; boot js-start 77868, layout-mounted 78361, cache-read 78589, hydrated 78916, splash-hide 78916, manifest 80779, resolved 81252, core-fetched 83333, core-saved 83989, pricing-wait-suitability 84228, search-index-idle 84228, details-start 84583, details-fetched 92394, rows-prepared 99002, detail-filters-idle 99002, leading-requested 99002, last-pricing 99002, suitability-built 99616, post-refresh-wait 99941, leading-scoped 101012, leading-page 101012, pricing-ready 118549, last-rows 118549, rates-ready 119294, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 274, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19019, filter-runs 2, filter-rows 37686, filter-yields 14, filter-ms 257, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 77 |
| 2 | browse-open | 110 |  | 1/2 | 16 | 473 |  |
| 3 | browse | 86 |  |  |  | 562 |  |
| 4 | watchlist-seed-open | 87 |  | 2/2 | 36 | 584 |  |
| 5 | watchlist-seed-1 | 111 |  | 1/1 | 16 | 545 |  |
| 6 | watchlist-seed-2 | 42 |  | 0/1 | 11 | 546 |  |
| 7 | watchlist-open | 51 |  | 13/23 | 61 | 555 |  |
| 8 | watchlist-tap-1 | 47 |  | 2/2 | 32 | 559 |  |
| 9 | watchlist | 17 |  |  |  | 557 |  |
| 10 | research-policy-path-open | 56 |  | 20/27 | 150 | 601 |  |
| 11 | research-policy-path-tap-1 | 2391 |  | 33/46 | 85 | 631 |  |
| 12 | research-policy-path-tap-2 | 43 |  | 1/1 | 17 | 604 |  |
| 13 | research-policy-path | 15 |  |  |  | 601 |  |
| 14 | product-disclosures-open | 80 |  | 22/32 | 105 | 709 |  |
| 15 | product-disclosures-tap-1 | 4539 |  | 105/155 | 85 | 679 |  |
| 16 | product-disclosures-tap-2 | 60 |  | 2/4 | 32 | 676 |  |
| 17 | product-disclosures-tap-3 | 15 |  | 143/263 | 69 | 670 | not found: {"label":"Constraints"} |
| 18 | product-disclosures | 17 |  |  |  | 669 |  |
| 19 | trends-open | 71 |  | 32/46 | 101 | 691 |  |
| 20 | trends | 16 |  |  |  | 674 |  |
| 21 | search-open | 4202 |  | 43/61 | 81 | 709 |  |
| 22 | search | 17 |  |  |  | 671 |  |
| 23 | bank-rates-open | 54 |  | 20/27 | 81 | 684 |  |
| 24 | bank-rates | 17 |  |  |  | 680 |  |
| 25 | compare-open | 58 |  | 12/17 | 113 | 693 |  |
| 26 | compare | 17 |  |  |  | 680 |  |
| 27 | audit-stall-timeout-open | 49 |  | 18/29 | 77 | 708 |  |
| 28 | audit-stall-timeout-tap-1 | 45 |  | 13/28 | 61 | 685 |  |
| 29 | audit-stall-timeout-tap-2 | 43 |  | 17/26 | 97 | 692 |  |
| 30 | audit-stall-timeout | 18 |  |  |  | 692 | timeout waiting for {"contains":"Stall timeout"} |
| 31 | projections-open | 48 |  | 24/37 | 85 | 719 |  |
| 32 | projections | 16 |  |  |  | 700 |  |
| 33 | product-facts-open | 51 |  | 28/39 | 65 | 763 |  |
| 34 | product-facts-tap-1 | 16 |  | 193/335 | 77 | 762 | not found: {"label":"Product facts"} |
| 35 | product-facts | 727 |  | 19/32 | 53 | 751 |  |
| 36 | rba-open | 48 |  | 12/20 | 85 | 773 |  |
| 37 | rba | 16 |  |  |  | 765 |  |
| 38 | rba-scrolled-open | 52 |  | 2/5 | 42 | 771 |  |
| 39 | rba-scrolled | 2253 |  | 49/77 | 77 | 770 |  |
| 40 | rba-response-open | 48 |  | 24/38 | 73 | 789 |  |
| 41 | rba-response | 16 |  |  |  | 780 |  |
| 42 | settings-open | 59 |  | 28/47 | 73 | 797 |  |
| 43 | settings | 2974 |  | 65/97 | 69 | 795 |  |
| 44 | debug-log-open | 57 |  | 19/25 | 97 | 833 |  |
| 45 | debug-log-tap-1 | 45 |  | 14/29 | 69 | 808 |  |
| 46 | debug-log-tap-2 | 44 |  | 15/22 | 77 | 817 |  |
| 47 | debug-log | 15 |  |  |  | 815 |  |
| 48 | profile-open | 42 |  | 15/24 | 65 | 826 |  |
| 49 | profile-tap-id | 43 |  | 14/15 | 350 | 827 |  |
| 50 | profile | 15 |  |  |  | 826 |  |
| 51 | product-history-open | 53 |  | 35/45 | 85 | 801 |  |
| 52 | product-history | 16 |  | 4/5 | 30 | 798 |  |
| 53 | bank-history-open | 56 |  | 30/41 | 97 | 818 |  |
| 54 | bank-history | 15 |  | 9/11 | 32 | 816 | timeout waiting for {"label":"Move detail"} |
| 55 | mortgage-history-open | 3696 |  | 33/45 | 69 | 881 |  |
| 56 | mortgage-history-scroll | 766 |  | 35/56 | 81 | 868 |  |
| 57 | mortgage-history | 15 |  | 5/10 | 29 | 842 | timeout waiting for {"label":"1 year","clickable":true,"enabled":true} |

## Errors

### 1 cold start
```
12-05 09:08:03.455 E/australianrates( 4764): Not starting debugger since process cannot load the jdwp agent.
12-05 09:08:19.676 E/unknown:SurfaceMountingManager( 4764): Stopping surface [1]
12-05 09:08:19.707 E/unknown:SurfaceMountingManager( 4764): Surface [1] was stopped on SurfaceMountingManager.
12-05 09:08:19.739 E/unknown:IntBufferBatchMountItem( 4764): Skipping batch of MountItems; was stopped [1].
```
