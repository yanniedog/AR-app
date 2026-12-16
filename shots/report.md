# App explorer: 1.0.545 (601)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 19.5 s observed loading

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode script | 53 steps | crashes 0 | step failures 18 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 26717 |  | 46/63 | 250 | 416 | 1 errors; start 3734ms |
| 2 | browse-open | 2611 |  | 16/19 | 200 | 473 |  |
| 3 | browse | 27 |  | 2/2 | 30 | 538 | boot js-start 74015, layout-mounted 74647, cache-read 74826, hydrated 75294, splash-hide 75294, manifest 76445, resolved 78098, core-fetched 82328, core-saved 83029, details-start 83560, details-fetched 96252, suitability-built 98910, post-refresh-wait 101214, rows-prepared 108250, search-index-idle 108250, detail-filters-idle 108250, leading-requested 108250, last-intent 108250, last-pricing 108799, leading-scoped 112963, leading-page 112963, details-saved 119568, refresh-done 126946, pricing-ready 131947, last-rows 131947, rates-ready 132387, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 237, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21753, filter-runs 1, filter-rows 12748, filter-yields 5, filter-ms 136, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 39 |
| 4 | watchlist-seed-open | 33 |  |  |  | 570 |  |
| 5 | watchlist-seed-1 | 79 |  | 13/15 | 150 | 522 |  |
| 6 | watchlist-seed-2 | 18 |  |  |  | 524 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 7 | watchlist-open | 18 |  | 12/14 | 113 | 528 |  |
| 8 | watchlist-tap-1 | 18 |  |  |  | 524 | not found: {"label":"Compare"} |
| 9 | watchlist | 18 |  |  |  | 529 | timeout waiting for {"label":"Done","clickable":true,"enabled":true} |
| 10 | research-policy-path-open | 17 |  | 16/23 | 150 | 544 |  |
| 11 | research-policy-path-tap-1 | 19 |  |  |  | 540 | not found: {"label":"Show Economy"} |
| 12 | research-policy-path-tap-2 | 18 |  |  |  | 540 | not found: {"label":"Previous date"} |
| 13 | research-policy-path | 16 |  |  |  | 540 | timeout waiting for {"label":"Previous date","clickable":true,"enabled":true} |
| 14 | product-disclosures-open | 16 |  | 17/20 | 150 | 565 |  |
| 15 | product-disclosures | 698 |  |  |  | 554 |  |
| 16 | published-savings-open | 18 |  | 16/20 | 200 | 575 |  |
| 17 | published-savings | 18 |  |  |  | 569 |  |
| 18 | published-td-open | 16 |  | 15/20 | 101 | 582 |  |
| 19 | published-td | 18 |  |  |  | 577 |  |
| 20 | save-alert-open | 17 |  | 21/23 | 150 | 587 |  |
| 21 | save-alert-tap-contains | 18 |  |  |  | 578 | not found: {"contains":"Save,","clickable":true,"enabled":true} |
| 22 | save-alert | 17 |  |  |  | 578 | timeout waiting for {"label":"Enable alerts","clickable":true,"enabled":true} |
| 23 | filtered-lender-mortgages-open | 18 |  | 17/22 | 133 | 591 |  |
| 24 | filtered-lender-mortgages | 701 |  |  |  | 589 |  |
| 25 | projections-open | 18 |  | 26/31 | 150 | 602 |  |
| 26 | projections | 701 |  |  |  | 598 |  |
| 27 | product-facts-open | 18 |  | 19/23 | 125 | 621 |  |
| 28 | product-facts | 702 |  |  |  | 614 |  |
| 29 | rba-open | 17 |  | 12/16 | 150 | 648 |  |
| 30 | rba | 18 |  |  |  | 634 |  |
| 31 | market-open | 18 |  | 12/16 | 117 | 643 |  |
| 32 | market | 17 |  |  |  | 633 | timeout waiting for {"label":"Bank response"} |
| 33 | rba-response-open | 18 |  | 25/27 | 133 | 641 |  |
| 34 | rba-response | 18 |  |  |  | 634 |  |
| 35 | bank-behaviour-open | 18 |  | 23/27 | 150 | 655 |  |
| 36 | bank-behaviour | 18 |  |  |  | 649 |  |
| 37 | settings-open | 17 |  | 17/23 | 125 | 666 |  |
| 38 | settings | 2746 |  |  |  | 660 |  |
| 39 | debug-log-open | 16 |  | 14/19 | 150 | 668 |  |
| 40 | debug-log-tap-1 | 16 |  |  |  | 666 | not found: {"label":"Diagnostics"} |
| 41 | debug-log-tap-2 | 15 |  |  |  | 666 | not found: {"label":"Debug log"} |
| 42 | debug-log | 16 |  |  |  | 665 | timeout waiting for {"label":"Upload and copy link","clickable":true,"enabled":true} |
| 43 | profile-open | 15 |  | 19/23 | 129 | 672 |  |
| 44 | profile-tap-id | 16 |  |  |  | 671 | not found: {"id":"profile:Savings:accountFeatures:open","clickable":true} |
| 45 | profile-scroll | 2752 |  |  |  | 670 |  |
| 46 | profile | 16 |  |  |  | 671 | timeout waiting for {"label":"PayID","clickable":true,"enabled":true} |
| 47 | product-history-open | 15 |  | 15/17 | 117 | 693 |  |
| 48 | product-history | 17 |  |  |  | 688 | timeout waiting for {"contains":"5.30% → 5.50%"} |
| 49 | bank-history-open | 17 |  | 143/161 | 129 | 783 |  |
| 50 | bank-history | 93 |  | 358/386 | 150 | 794 | timeout waiting for {"label":"Move detail"} |
| 51 | mortgage-history-open | 17 |  | 39/48 | 150 | 748 |  |
| 52 | mortgage-history-tap-1 | 14 |  |  |  | 752 | not found: {"label":"30 days"} |
| 53 | mortgage-history | 15 |  |  |  | 751 | timeout waiting for {"contains":"Observed"} |

## Errors

### 1 cold start
```
12-16 12:26:12.735 E/australianrates( 4604): Not starting debugger since process cannot load the jdwp agent.
```
