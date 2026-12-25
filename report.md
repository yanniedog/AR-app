# App explorer: 1.0.599 (655)

**Real-use session FAIL vs 1.0.594: 1 broken, 9 friction, 36 slower**

- Broken: 15.7 s loading capture window · loading samples at least 13.7 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: 19.1 s loading capture window · loading samples at least 13.6 s apart on "restart with a saved rate"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 6.8 s after "leave savings profile"
- Slower: Dropped frames 53% to 68% on "open Rates from Market"
- Slower: Dropped frames 38% to 65% on "scroll product sources"
- Slower: "scroll product sources" content 3.1 s to 5.5 s
- Slower: Dropped frames 43% to 66% on "scroll past attributes to history"
- Slower: Dropped frames 53% to 75% on "back to rates"
- Slower: Dropped frames 53% to 76% on "scroll rates 1"
- Slower: Dropped frames 47% to 65% on "open savings published catalogue from rates"
- Slower: Dropped frames 46% to 74% on "open td published catalogue from rates"
- Slower: Dropped frames 47% to 69% on "open market"
- Slower: Dropped frames 50% to 68% on "open bank behaviour"
- Slower: "return from bank behaviour" content 2.2 s to 4.3 s
- Slower: Dropped frames 48% to 68% on "return from bank response fact sheet"
- Slower: Dropped frames 58% to 79% on "open rba"
- Slower: Dropped frames 43% to 60% on "back from rba"
- Slower: Dropped frames 41% to 68% on "open saved"
- Slower: Dropped frames 58% to 77% on "verify Income Plus rate history"
- Slower: Dropped frames 49% to 66% on "start category switch"
- Slower: Dropped frames 52% to 67% on "open term deposits"
- Slower: Dropped frames 52% to 71% on "restore home loans"
- Slower: Dropped frames 50% to 68% on "open savings search"
- Slower: Dropped frames 48% to 67% on "inspect savings quote"
- Slower: Dropped frames 44% to 61% on "return from savings quote"
- Slower: Dropped frames 56% to 80% on "clear query and restore results"
- Slower: Dropped frames 43% to 65% on "open unsaved rate"
- Slower: "dismiss update before saved product" content 0.0 s to 2.2 s
- Slower: Dropped frames 43% to 73% on "leave removed product"
- Slower: Dropped frames 50% to 69% on "follow browse rates recovery"
- Slower: Dropped frames 56% to 71% on "return from two-rate comparison"
- Slower: Dropped frames 38% to 65% on "open savings profile"
- Slower: "choose ongoing savings" content 2.7 s to 7.3 s
- Slower: Dropped frames 48% to 63% on "reconcile saved savings matches"
- Slower: Dropped frames 66% to 83% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 42% to 72% on "reset empty savings view"
- Slower: Dropped frames 35% to 57% on "clear audit requirements"
- Slower: Dropped frames 52% to 67% on "restore home loans rates"
- Slower: "restore home loans rates" content 3.2 s to 5.0 s

**Initial Rates readiness:** 43.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 19.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #126 /node: 20.2 s loading capture window · loading samples at least 18.0 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 160 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 19
Baseline 1.0.594
**Audit live: outcome failed | 929 s | audit log 851722 bytes (audit-log.txt) https://paste.c-net.org/76cb2d47-6ce6-fe86-f3d6-82db84969164 | debug log 5796356 bytes read from host https://paste.c-net.org/2656eb66-7e71-c946-b0ce-9eb6dffb5e10**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14381 | +3224 | 202/296 | 81 | 623 | 1 errors; start 2790ms |
| 2 | open Rates from Market | 15369 | +3447 | 353/516 | 77 | 673 |  |
| 3 | open product | 55 | -1 | 13/24 | 89 | 693 | boot js-start 996164, layout-mounted 996832, cache-read 997181, hydrated 997411, splash-hide 997411, manifest 998280, resolved 998382, core-fetched 1004804, core-saved 1005783, browse-ready 1005817, market-core 1006009, details-start 1009959, rows-prepared 1020671, search-index-idle 1020671, detail-filters-idle 1020671, leading-requested 1020671, last-intent 1020671, last-pricing 1021085, leading-scoped 1037033, leading-page 1037033, pricing-ready 1038386, last-rows 1038386, rates-ready 1039907, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 60, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16754, filter-runs 2, filter-rows 36323, filter-yields 23, filter-ms 917, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 433 |
| 4 | scroll product | 813 | +32 | 30/53 | 69 | 694 |  |
| 5 | scroll open fees and features | 806 | +103 | 31/55 | 61 | 770 |  |
| 6 | scroll open eligibility and constraints | 802 | +38 | 32/56 | 69 | 783 |  |
| 7 | scroll product sources | 821 | +54 | 33/51 | 85 | 859 |  |
| 8 | scroll past attributes to history | 765 | 0 | 33/50 | 85 | 624 |  |
| 9 | back to rates | 45 | +1 | 45/60 | 81 | 630 |  |
| 10 | scroll rates 1 | 735 | -50 | 35/46 | 93 | 655 |  |
| 11 | scroll rates 2 | 861 | +112 | 24/37 | 89 | 775 |  |
| 12 | scroll rates back | 702 | +1 |  |  | 751 |  |
| 13 | restore rates list after scrolls | 21 | +2 | 26/42 | 69 | 771 |  |
| 14 | open lenders | 3315 | +3273 | 16/19 | 250 | 762 |  |
| 15 | scroll lenders | 905 | +127 | 20/22 | 150 | 764 |  |
| 16 | back from lenders | 59 | +23 | 9/10 | 105 | 754 |  |
| 17 | switch to savings and see a priced account | 91 | +47 | 33/56 | 73 | 766 |  |
| 18 | open savings published catalogue from rates | 58 | +25 | 24/37 | 101 | 763 |  |
| 19 | back from savings catalogue | 46 | +10 | 17/27 | 105 | 780 |  |
| 20 | switch to term deposits and see a priced offer | 3469 | +601 | 50/78 | 81 | 818 |  |
| 21 | open td published catalogue from rates | 46 | -4601 | 26/35 | 109 | 803 |  |
| 22 | back from td catalogue | 44 | +4 | 19/29 | 101 | 838 |  |
| 23 | switch to home loans | 49 | -2276 | 8/10 | 133 | 894 |  |
| 24 | open filters | 48 | +11 | 29/32 | 150 | 846 |  |
| 25 | close filters | 44 | +11 | 6/7 | 109 | 851 |  |
| 26 | open market from rates changes | 46 | +8 | 31/52 | 69 | 856 |  |
| 27 | return to rates after changes | 57 | +22 | 16/26 | 85 | 833 |  |
| 28 | open market | 49 | +14 | 22/32 | 81 | 831 |  |
| 29 | open bank behaviour | 49 | +14 | 23/34 | 113 | 839 |  |
| 30 | compare responses to cuts | 54 | +14 | 8/15 | 61 | 844 |  |
| 31 | return from bank behaviour | 2252 | +2223 | 18/30 | 85 | 850 |  |
| 32 | open bank response fact sheet | 55 | +17 | 29/53 | 77 | 840 |  |
| 33 | verify and dismiss native bank response share | 23 | +10 | 13/22 | 65 | 834 |  |
| 34 | return from bank response fact sheet | 48 | +11 | 15/22 | 97 | 836 |  |
| 35 | open rba | 2628 | -2419 | 54/68 | 65 | 850 |  |
| 36 | scroll rba | 768 | +40 | 29/52 | 65 | 843 |  |
| 37 | back from rba | 47 | -24 | 12/20 | 81 | 845 |  |
| 38 | collapse market movers before sharing | 63 | +28 | 7/12 | 48 | 841 |  |
| 39 | open customer benefit ranks | 46 | +8 | 9/12 | 69 | 844 |  |
| 40 | collapse customer benefit before sharing | 65 | +30 | 7/13 | 57 | 842 |  |
| 41 | verify and dismiss native Market changes share | 17 | +4 | 31/54 | 77 | 845 |  |
| 42 | scroll market | 807 | +60 | 25/43 | 81 | 843 |  |
| 43 | open saved | 49 | +12 | 25/37 | 85 | 845 |  |
| 44 | open saved bonus planner | 49 | +7 | 11/13 | 69 | 844 |  |
| 45 | inspect savings switch costs | 51 | +16 | 11/14 | 61 | 845 |  |
| 46 | collapse savings switch costs | 47 | 0 | 10/13 | 65 | 845 |  |
| 47 | return to rates | 49 | +11 | 19/26 | 109 | 864 |  |
| 48 | verify Income Plus rate history | 119 | +73 | 23/30 | 250 | 524 | 1 errors |
| 49 | start category switch | 53 | +4 | 132/199 | 81 | 566 |  |
| 50 | open term deposits | 7009 | +1339 | 190/282 | 81 | 622 | boot js-start 1506168, layout-mounted 1506765, hydrated 1508002, splash-hide 1508003, cache-read 1509904, core-ready 1509925, manifest 1513702, resolved 1513830, rows-prepared 1518833, search-index-idle 1518833, detail-filters-idle 1518833, leading-requested 1518833, last-intent 1518833, last-pricing 1520024, leading-scoped 1524968, leading-page 1524968, pricing-ready 1525839, last-rows 1525839, rates-ready 1526329, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5234, filter-runs 2, filter-rows 36323, filter-yields 4, filter-ms 267, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 88 |
| 51 | verify term deposit rates | 767 | +20 | 31/44 | 93 | 622 |  |
| 52 | inspect term deposit quote | 50 | +7 | 21/31 | 69 | 635 |  |
| 53 | return from term deposit quote | 48 | +11 | 13/20 | 93 | 640 |  |
| 54 | restore home loans | 52 | +8 | 20/28 | 77 | 688 |  |
| 55 | start search from rates | 19 | +3 | 16/25 | 77 | 713 |  |
| 56 | open savings search | 3449 | -134 | 76/111 | 81 | 538 |  |
| 57 | inspect savings quote | 64 | -5 | 22/33 | 85 | 462 |  |
| 58 | return from savings quote | 4595 | +226 | 19/31 | 65 | 531 |  |
| 59 | search Macquarie | 79 | -84 | 62/75 | 150 | 559 |  |
| 60 | verify Macquarie result | 19 | +5 | 12/16 | 18 | 549 | 1 errors |
| 61 | clear query and restore results | 59 | +20 | 24/30 | 101 | 567 |  |
| 62 | return from savings search | 2922 | +129 | 61/91 | 73 | 659 |  |
| 63 | start filter rollback | 19 | +6 | 16/26 | 65 | 690 | 29 errors |
| 64 | open mortgage filter draft | 22463 | +19014 | 20/21 | 200 | 671 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4776 |  |  |  |  |  |
| 66 | start save from rates | 18 | +1 | 16/20 | 150 | 684 |  |
| 67 | open unsaved rate | 59 | +23 | 17/26 | 89 | 687 |  |
| 68 | save a rate | 80 | +32 | 24/25 | 200 | 681 |  |
| 69 | keep alerts off | 50 | +16 | 6/6 | 133 | 681 |  |
| 70 | leave saved product | 56 | +19 | 15/24 | 81 | 664 |  |
| 71 | restart with a saved rate | 22519 | +13136 | 156/247 | 81 | 318 | 1 errors; start 2597ms |
| 72 | verify saved rate after restart | 54 | +20 | 20/38 | 117 | 318 |  |
| 73 | dismiss update before saved product | 47 | +35 | 1/2 | 85 | 314 |  |
| 74 | open product from saved rates | 55 | +22 | 18/27 | 81 | 649 |  |
| 75 | remove saved rate | 52 | +18 | 8/14 | 65 | 649 |  |
| 76 | leave removed product | 47 | +7 | 16/22 | 81 | 650 |  |
| 77 | follow browse rates recovery | 13806 | +1398 | 317/461 | 77 | 681 |  |
| 78 | start compare from rates | 17 | -3090 | 16/23 | 65 | 716 | boot js-start 1731136, layout-mounted 1731816, hydrated 1731982, splash-hide 1731982, cache-read 1738291, core-ready 1738416, market-core 1738642, manifest 1740104, resolved 1740128, post-refresh-wait 1740917, rows-prepared 1799826, search-index-idle 1799826, detail-filters-idle 1799826, leading-requested 1799826, last-intent 1799826, last-pricing 1801280, leading-scoped 1814418, leading-page 1814418, pricing-ready 1815522, last-rows 1815522, rates-ready 1817067, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13628, filter-runs 2, filter-rows 36323, filter-yields 25, filter-ms 954, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 427 |
| 79 | enter selection mode | 53 | +14 | 10/14 | 48 | 702 |  |
| 80 | select first comparison rate | 46 | +4 | 12/16 | 65 | 706 |  |
| 81 | select second comparison rate | 52 | +20 | 8/14 | 57 | 714 |  |
| 82 | open two-rate comparison | 48 | +8 | 21/31 | 113 | 679 |  |
| 83 | return from two-rate comparison | 56 | -4385 | 42/59 | 93 | 687 |  |
| 84 | open savings profile | 18 | +5 | 15/23 | 69 | 819 |  |
| 85 | open savings features | 51 | +17 | 21/22 | 125 | 806 |  |
| 86 | require Card access | 50 | +11 | 10/11 | 97 | 822 |  |
| 87 | require PayID | 6883 | -1922 | 13/16 | 93 | 650 |  |
| 88 | require Unlimited transactions | 6972 | -1915 | 10/14 | 81 | 655 |  |
| 89 | require Bill payment | 6854 | -1858 | 11/14 | 93 | 735 |  |
| 90 | save four savings features | 7045 | -1593 | 13/15 | 121 | 753 |  |
| 91 | open savings rate kinds | 56 | +6 | 19/22 | 150 | 738 |  |
| 92 | choose ongoing savings | 4631 | +4594 | 18/25 | 93 | 750 |  |
| 93 | reconcile saved savings matches | 19 | +2 | 40/63 | 77 | 759 |  |
| 94 | narrow saved accounts to an empty search | 2513 | +2441 | 67/81 | 133 | 765 |  |
| 95 | reset empty savings view | 54 | +17 | 28/39 | 85 | 770 | 1 errors |
| 96 | open a priced matching account | 51 | +17 | 20/33 | 73 | 768 |  |
| 97 | restore audit profile | 18 | +5 | 15/26 | 65 | 767 |  |
| 98 | clear audit requirements | 87 | +45 | 35/61 | 65 | 767 |  |
| 99 | leave savings profile | 8998 | +324 | 10/23 | 77 | 751 |  |
| 100 | restore home loans rates | 2954 | +2895 | 121/181 | 77 | 796 |  |
| 101 | cold start | 4436 | +2873 | 36/48 | 150 | 326 | 1 errors; start 1342ms |
| 102 | /browse | 24 | +8 | 20/25 | 105 | 667 | boot js-start 2037855, layout-mounted 2038053, hydrated 2038081, splash-hide 2038081, cache-read 2040274, core-ready 2040288, market-core 2040344, manifest 2041617, resolved 2041644, post-refresh-wait 2042598, rows-prepared 2053435, search-index-idle 2053435, detail-filters-idle 2053435, leading-requested 2053435, last-intent 2053435, last-pricing 2053758, leading-scoped 2054536, leading-page 2054536, pricing-ready 2055012, last-rows 2055012, rates-ready 2055221, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 842, filter-runs 2, filter-rows 36323, filter-yields 19, filter-ms 104, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 35 |
| 103 | /watchlist | 27 | +13 | 13/18 | 73 | 689 |  |
| 104 | /market | 20 | +5 | 12/15 | 93 | 696 |  |
| 105 | /tools | 2729 | +2713 | 19/26 | 300 | 221 | 1 errors |
| 106 | /trends | 18 | +5 | 20/30 | 129 | 249 |  |
| 107 | /search | 25 | +11 | 28/34 | 150 | 618 | boot js-start 2081799, layout-mounted 2081962, hydrated 2082121, splash-hide 2082121, cache-read 2084085, core-ready 2084102, rows-prepared 2084411, search-index-idle 2084411, detail-filters-idle 2084411, last-intent 2084411, manifest 2087383, resolved 2087425, post-refresh-wait 2087908, leading-requested 2108303, last-pricing 2108419, leading-scoped 2110035, leading-page 2110035, pricing-ready 2110607, last-rows 2110607, rates-ready 2110824, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1648, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 75, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 24 |
| 108 | /banks | 20 | +3 | 32/41 | 113 | 662 |  |
| 109 | /bank-behaviour | 17 | +3 | 28/32 | 97 | 676 |  |
| 110 | /bank-rates | 27 | +13 | 16/27 | 69 | 669 |  |
| 111 | /categories | 15 | -3 | 31/46 | 105 | 684 |  |
| 112 | /catalogue | 11260 | +11247 | 28/42 | 85 | 639 |  |
| 113 | /compare | 19 | +3 | 10/15 | 121 | 733 |  |
| 114 | /matches | 19 | +5 | 31/46 | 85 | 766 |  |
| 115 | /calculator | 145 | +131 | 18/25 | 200 | 250 | 1 errors |
| 116 | /projections | 7744 | +7729 | 18/26 | 300 | 287 | 1 errors |
| 117 | /profile | 17 | +3 | 13/22 | 77 | 286 |  |
| 118 | /research | 2290 | +2275 | 18/28 | 85 | 341 |  |
| 119 | /rba | 17 | +2 | 13/21 | 85 | 341 |  |
| 120 | /rba-response | 18 | +3 | 21/31 | 73 | 361 |  |
| 121 | /settings | 16 | +3 | 19/33 | 65 | 373 |  |
| 122 | /about | 16 | +2 | 15/22 | 69 | 359 |  |
| 123 | /terms | 17 | +5 | 14/23 | 69 | 375 |  |
| 124 | /privacy | 17 | +4 |  |  | 356 |  |
| 125 | /third-party-notices | 16 | +3 | 15/24 | 57 | 380 |  |
| 126 | /node | 22472 | +22458 | 23/36 | 121 | 662 | no settle; Crawl destination not verified: Rates |
| 127 | /passthrough | 22 | +10 | 34/46 | 105 | 672 |  |
| 128 | /calculation-receipt | 26 | +13 | 15/24 | 61 | 682 |  |
| 129 | /rate-receipt | 18 | +6 | 4/7 | 97 | 771 |  |
| 130 | warm resume | 800 | -207 | 4/5 | 101 | 692 | start 429ms |
| 131 | cold relaunch | 4436 | +2959 | 36/51 | 200 | 322 | 1 errors; start 1192ms |
| 132 | about | 19 | +5 | 13/21 | 69 | 316 |  |
| 133 | audit screen | 48 | +11 | 106/223 | 57 | 317 |  |
| 134 | audit 0 min | 0 | 0 | 25/27 | 81 | 759 |  |
| 135 | audit 2 min | 0 |  | 1137/1343 | 105 | 871 | 80 errors |
| 136 | audit 4 min | 0 |  | 641/727 | 117 | 1151 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 725/873 | 101 | 1405 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 47/54 | 121 | 1194 | 19 errors |
| 139 | audit 7 min | 0 | 0 | 871/1008 | 117 | 1255 | 80 errors |
| 140 | audit 9 min | 0 |  | 729/844 | 113 | 1309 | 80 errors |
| 141 | audit 11 min | 0 | 0 | 445/538 | 101 | 1449 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 805/934 | 113 | 1392 | 80 errors |
| 143 | audit 14 min | 0 | 0 | 203/245 | 38 | 1429 |  |
| 144 | audit 15 min | 0 | 0 | 38/43 | 81 | 1350 |  |
| 145 | audit finished | 0 | 0 | 101/192 | 61 | 1408 |  |
| 146 | audit result 1 | 0 | 0 | 90/168 | 61 | 1420 |  |
| 147 | audit result 2 | 0 | 0 | 28/56 | 61 | 1412 |  |
| 148 | audit result 3 | 0 | 0 | 30/58 | 65 | 1415 |  |
| 149 | audit result 4 | 0 | 0 | 26/55 | 73 | 1416 |  |
| 150 | audit result 5 | 0 | 0 | 28/55 | 65 | 1414 |  |
| 151 | audit result 6 | 0 | 0 | 19/37 | 65 | 1418 |  |
| 152 | audit result 7 | 0 | 0 | 13/27 | 57 | 1417 |  |
| 153 | audit result 8 | 0 | 0 | 12/26 | 53 | 1416 |  |
| 154 | audit result 9 | 0 | 0 | 11/27 | 57 | 1419 |  |
| 155 | audit result 10 | 0 | 0 | 13/28 | 57 | 1419 |  |
| 156 | audit result 11 | 0 | 0 | 13/28 | 57 | 1421 |  |
| 157 | audit result 12 | 0 | 0 | 12/27 | 65 | 1422 |  |
| 158 | about for debug log | 16 | -1 | 29/55 | 53 | 1448 |  |
| 159 | debug log screen | 19 | +3 | 107/221 | 57 | 1282 |  |
| 160 | debug log uploaded | 0 | 0 | 23/30 | 121 | 1491 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23226): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-25 12:36:04.945 E/australianrates(17367): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 12:44:35.128 E/australianrates(23226): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 12:46:36.749 E/FrameTracker(23226): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	... 19 more
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at B3.h.doFrame(SourceFile:1)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.os.Looper.loop(Looper.java:294)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 12:46:58.935 E/unknown:MountItemDispatcher(23226): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-25 12:48:19.902 E/australianrates(25932): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-25 12:52:27.294 E/FrameTracker(25932): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-25 12:53:27.485 E/australianrates(29761): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-25 12:54:11.297 E/australianrates(30367): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-25 12:56:13.844 E/australianrates(31875): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-25 12:56:31.980 E/australianrates(32141): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-25 12:59:56.264 E/australianrates( 3157): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 2 min
```
12-25 13:01:14.611 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11463.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":306.5,"liveStage:revision:verified:ms":109.2,"liveStage:Core asset:downloaded:ms":229.3,"liveStage:Core asset:hash-verified:ms":6.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":477.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":178.9,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":636.3,"liveStage:Details asset:downloaded:ms":1675.5,"liveStage:Details asset:hash-verified:ms":55.6,"liveStage:Details asset:native-inflated-and-…
12-25 13:01:14.613 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:01:14.613 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:01:14.613 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:01:14.613 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:01:14.613 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:01:14.613 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:01:14.613 E/unknown:ReactNative( 3157): _next@1:598318
```

### 136 audit 4 min
```
12-25 13:03:48.637 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2239.8,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":133.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1445.7,"forwardWorkMs":1445.7,"navigationCommitMs":1079.7,"firstReadyFrameMs":366,"firstReadyFrameObserved":true,"readinessMs":366,"backgroundSettleMs":65…
12-25 13:03:48.645 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:03:48.645 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:03:48.645 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:03:48.645 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:03:48.645 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:03:48.645 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:03:48.645 E/unknown:ReactNative( 3157): _next@1:598318
```

### 137 audit 5 min
```
12-25 13:05:27.781 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-first-pass.route.receipt.receipt.back-to-product","label":"route.receipt: receipt.back-to-product (first-pass)","kind":"journey","status":"fail","durationMs":1249.1,"metrics":{"journeyId":"route.receipt.receipt.back-to-product","journeyLabel":"route.receipt: receipt.back-to-product","iteration":"cold","passId":"first-pass","scenarioId":"route.receipt","semanticActionId":"receipt.back-to-product","depth":1,"plannedExpectedPath":"/product/Great%20Southern%20Bank%20Business%2B%7C69ffa86f-54ef-46d4-8244-57067a461e9e%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTerm%20Deposit%202%20months","expectedPath":"/product/Great%20Southern%20Bank%20Business%2B%7C69ffa86f-54ef-46d4-8244-57067a461e9e%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTerm%20Deposit%202%20months","expectedSurface":"product.details","actionSource":"receipt.evidence","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"acti…
12-25 13:05:27.784 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:05:27.784 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:05:27.784 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:05:27.784 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:05:27.784 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:05:27.784 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:05:27.784 E/unknown:ReactNative( 3157): _next@1:598318
```

### 138 audit 6 min
```
12-25 13:07:00.720 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":4.3,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-25 13:07:00.725 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:07:00.725 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:07:00.725 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:07:00.725 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:07:00.725 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:07:00.725 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:07:00.725 E/unknown:ReactNative( 3157): _next@1:598318
```

### 139 audit 7 min
```
12-25 13:07:08.687 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-25 13:07:08.696 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:07:08.696 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:07:08.696 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:07:08.696 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:07:08.696 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:07:08.696 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:07:08.696 E/unknown:ReactNative( 3157): _next@1:598318
```

### 140 audit 9 min
```
12-25 13:09:03.003 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10008.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":429.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":640.2,"firstReadyFrameObserved":false,"readinessMs":8934.9,"backgroundSettleMs":0…
12-25 13:09:03.005 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:09:03.005 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:09:03.005 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:09:03.005 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:09:03.005 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:09:03.005 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:09:03.005 E/unknown:ReactNative( 3157): _next@1:598318
```

### 141 audit 11 min
```
12-25 13:10:37.281 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":1676,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Traditional%20Credit%20Union%7CTCU002%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS2%20Budget%20Account","expectedPath":"/product/Traditional%20Credit%20Union%7CTCU002%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS2%20Budget%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":544.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedField…
12-25 13:10:37.282 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:10:37.282 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:10:37.282 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:10:37.282 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:10:37.282 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:10:37.282 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:10:37.282 E/unknown:ReactNative( 3157): _next@1:598318
```

### 142 audit 12 min
```
12-25 13:11:42.462 E/ReactNativeJS( 3157): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my30154v-7633b53ce961d2f9","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":7021.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":125.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":126.1,"forwardWorkMs":126.1,"navigationCommitMs":0,"firstReadyFrameMs":126,"firstReadyFrameObserved":true,"readinessMs":126,"backgroundSettleMs":6761,"readinessQuietWin…
12-25 13:11:42.463 E/unknown:ReactNative( 3157): ?anon_0_@1:3964962
12-25 13:11:42.463 E/unknown:ReactNative( 3157): ?anon_0_@1:3970767
12-25 13:11:42.463 E/unknown:ReactNative( 3157): SyntheticError@1:166315
12-25 13:11:42.463 E/unknown:ReactNative( 3157): Wrapper@1:166830
12-25 13:11:42.463 E/unknown:ReactNative( 3157): _callSuper@1:151694
12-25 13:11:42.463 E/unknown:ReactNative( 3157): _construct@1:167178
12-25 13:11:42.463 E/unknown:ReactNative( 3157): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 127 | 10 / 1670 |
| Savings | 6 / 88 | 6 / 630 |
| TD | 8 / 74 | 8 / 568 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 292, bank response unavailable 21
CDR values within rate type and published term: value present 4054, retail scope differs 9, retail scope unverified 15, source payment unverified 663, source payment conflict 11, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

