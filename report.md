# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.575: 1 broken, 10 friction, 10 slower**

- Broken: 16.0 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 6.8 s after "open savings features"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.1 s after "leave savings profile"
- Slower: Dropped frames 57% to 75% on "scroll open eligibility and constraints"
- Slower: "back to rates" content 2.5 s to 5.0 s
- Slower: Dropped frames 67% to 82% on "restore rates list after scrolls"
- Slower: "open bank response fact sheet" content 3.7 s to 5.6 s
- Slower: Dropped frames 64% to 81% on "leave saved product"
- Slower: Dropped frames 62% to 82% on "start compare from rates"
- Slower: "open savings features" content 2.6 s to 11.2 s
- Slower: "open savings features" reaction from 2.6 s to at least 6.8 s
- Slower: "choose ongoing savings" content 2.9 s to 8.2 s
- Slower: Dropped frames 54% to 70% on "restore audit profile"

**Initial Rates readiness:** 55.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 27.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #130 /node: 15.7 s loading capture window · loading samples at least 13.6 s apart · 20.3 s without confirming that loading cleared
- #116 /catalogue: 15.8 s loading capture window · loading samples at least 13.7 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 167 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 22
Baseline 1.0.575
**Audit live: outcome failed | 1029 s | audit log 890954 bytes (audit-log.txt) https://paste.c-net.org/0715d6a6-5e98-8d7b-179b-2a9fe8807f73 | debug log 5993150 bytes read from host https://paste.c-net.org/7ee0b300-6176-4739-dadf-04542b82361f**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16883 | -2627 | 245/310 | 101 | 651 | 1 errors; start 2699ms |
| 2 | open Rates from Market | 24066 | +17773 | 540/672 | 93 | 706 |  |
| 3 | open product | 46 | 0 | 18/26 | 101 | 736 | boot js-start 910218, layout-mounted 910825, cache-read 911083, hydrated 911290, splash-hide 911290, manifest 912842, resolved 912914, core-fetched 920431, core-saved 922251, browse-ready 922344, market-core 922484, details-start 926808, rows-prepared 937172, search-index-idle 937172, detail-filters-idle 937172, leading-requested 937172, last-intent 937172, last-pricing 937396, leading-scoped 962497, leading-page 962497, pricing-ready 964178, last-rows 964178, rates-ready 966029, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 70, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 25617, filter-runs 2, filter-rows 37409, filter-yields 28, filter-ms 1344, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 349 |
| 4 | scroll product | 739 | -77 | 15/23 | 65 | 729 |  |
| 5 | scroll open fees and features | 793 | +43 | 32/48 | 81 | 770 |  |
| 6 | scroll open eligibility and constraints | 974 | +222 | 49/65 | 101 | 837 |  |
| 7 | scroll product sources | 835 | +47 | 38/50 | 85 | 855 |  |
| 8 | scroll past attributes to history | 3367 | +2629 | 27/37 | 105 | 905 |  |
| 9 | back to rates | 2474 | +2431 | 55/70 | 93 | 687 |  |
| 10 | scroll rates 1 | 809 | +51 | 40/50 | 89 | 671 |  |
| 11 | scroll rates 2 | 809 | +54 | 29/33 | 97 | 692 |  |
| 12 | scroll rates back | 713 | +17 |  |  | 802 |  |
| 13 | restore rates list after scrolls | 20 | 0 | 18/22 | 73 | 796 |  |
| 14 | open lenders | 65 | +16 | 19/21 | 200 | 823 |  |
| 15 | scroll lenders | 855 | -35 | 17/19 | 150 | 787 |  |
| 16 | back from lenders | 46 | +4 | 5/6 | 200 | 803 |  |
| 17 | switch to savings and see a priced account | 3075 | +3020 | 49/62 | 81 | 816 |  |
| 18 | open savings published catalogue from rates | 49 | -13 | 24/34 | 117 | 815 |  |
| 19 | back from savings catalogue | 55 | +7 | 16/21 | 113 | 832 |  |
| 20 | switch to term deposits and see a priced offer | 3622 | +3561 | 82/107 | 89 | 876 |  |
| 21 | open td published catalogue from rates | 51 | +1 | 23/34 | 125 | 859 |  |
| 22 | back from td catalogue | 53 | +8 | 20/26 | 117 | 893 |  |
| 23 | switch to home loans | 64 | -2321 | 6/9 | 150 | 906 |  |
| 24 | open filters | 51 | +1 | 23/28 | 250 | 886 |  |
| 25 | close filters | 50 | +1 | 6/8 | 200 | 892 |  |
| 26 | open market from rates changes | 80 | +16 | 39/50 | 89 | 900 |  |
| 27 | return to rates after changes | 63 | +18 | 19/21 | 133 | 866 |  |
| 28 | open market | 130 | +83 | 25/32 | 117 | 864 |  |
| 29 | open bank behaviour | 55 | -2 | 22/29 | 150 | 872 |  |
| 30 | compare responses to cuts | 54 | +6 | 7/13 | 53 | 867 |  |
| 31 | return from bank behaviour | 55 | +4 | 21/28 | 97 | 883 |  |
| 32 | open bank response fact sheet | 2475 | +2415 | 46/68 | 93 | 886 |  |
| 33 | verify and dismiss native bank response share | 19 | +3 | 13/19 | 109 | 871 |  |
| 34 | return from bank response fact sheet | 49 | +3 | 13/20 | 113 | 872 |  |
| 35 | open rba | 2688 | -144 | 46/55 | 77 | 886 |  |
| 36 | scroll rba | 790 | -46 | 37/49 | 73 | 879 |  |
| 37 | back from rba | 49 | +4 | 11/18 | 101 | 882 |  |
| 38 | collapse market movers before sharing | 57 | -17 | 8/13 | 53 | 878 |  |
| 39 | open customer benefit ranks | 51 | -8 | 8/12 | 53 | 880 |  |
| 40 | collapse customer benefit before sharing | 65 | +16 | 9/12 | 57 | 879 |  |
| 41 | verify and dismiss native Market changes share | 18 | -2 | 35/52 | 101 | 881 |  |
| 42 | scroll market | 820 | +15 | 33/40 | 93 | 879 |  |
| 43 | open saved | 60 | +13 | 32/44 | 89 | 882 |  |
| 44 | open saved bonus planner | 50 | -32 | 10/13 | 73 | 880 |  |
| 45 | inspect savings switch costs | 48 | -76 | 11/12 | 77 | 881 |  |
| 46 | collapse savings switch costs | 66 | -46 | 8/12 | 69 | 881 |  |
| 47 | return to rates | 59 | +9 | 18/19 | 109 | 898 |  |
| 48 | verify Income Plus rate history | 62 | -48 | 20/26 | 300 | 428 | 1 errors |
| 49 | start category switch | 72 | -16 | 248/314 | 93 | 421 |  |
| 50 | open term deposits | 7052 | +781 | 146/189 | 93 | 477 | boot js-start 1436134, layout-mounted 1436638, hydrated 1437515, splash-hide 1437515, cache-read 1439343, core-ready 1439369, manifest 1443053, resolved 1443080, rows-prepared 1448132, search-index-idle 1448132, detail-filters-idle 1448132, leading-requested 1448132, last-intent 1448132, last-pricing 1450143, leading-scoped 1463893, leading-page 1463893, pricing-ready 1465028, last-rows 1465028, rates-ready 1471942, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14106, filter-runs 2, filter-rows 18994, filter-yields 6, filter-cancels 1, filter-ms 2332, sort-runs 1, sort-rows 3186, sort-yields 7, sort-ms 3306 |
| 51 | verify term deposit rates | 887 | +100 | 32/43 | 85 | 483 |  |
| 52 | inspect term deposit quote | 50 | -2332 | 24/32 | 105 | 495 |  |
| 53 | return from term deposit quote | 50 | -1 | 16/19 | 89 | 501 |  |
| 54 | restore home loans | 20159 | +16085 | 391/506 | 89 | 613 | 1 UI dump failures |
| 55 | start search from rates | 19 | +3 | 22/36 | 81 | 547 |  |
| 56 | open savings search | 3355 | +3304 | 105/131 | 89 | 567 |  |
| 57 | inspect savings quote | 65 | +10 | 21/31 | 65 | 564 |  |
| 58 | return from savings quote | 54 | 0 | 17/22 | 81 | 564 |  |
| 59 | search Macquarie | 64 | -60 | 96/120 | 150 | 517 |  |
| 60 | verify Macquarie result | 23 | +3 | 14/16 | 19 | 558 | 2 errors |
| 61 | clear query and restore results | 52 | +3 | 24/31 | 81 | 570 |  |
| 62 | return from savings search | 4283 | +4229 | 92/117 | 85 | 652 |  |
| 63 | start filter rollback | 30 | +12 | 19/28 | 81 | 685 | 29 errors |
| 64 | open mortgage filter draft | 22407 | +22348 | 20/21 | 200 | 665 | no settle; 1 UI dump failures; 1 errors |
| 65 | open mortgage filter draft again | 6017 |  | 4/6 | 32 | 679 |  |
| 66 | select fixed in draft | 46 | +4 | 10/12 | 150 | 685 |  |
| 67 | discard unsaved filter draft | 48 | +3 | 8/9 | 150 | 692 |  |
| 68 | verify fixed was not applied | 53 | +3 | 21/26 | 150 | 700 |  |
| 69 | close verified filter draft | 47 | -5 | 8/10 | 150 | 673 |  |
| 70 | start save from rates | 21 | +3 | 1/1 | 17 | 680 |  |
| 71 | open unsaved rate | 86 | +30 | 20/27 | 77 | 696 |  |
| 72 | save a rate | 51 | -2 | 23/27 | 200 | 687 |  |
| 73 | keep alerts off | 46 | -4 | 5/5 | 150 | 687 |  |
| 74 | leave saved product | 53 | -4 | 17/21 | 81 | 703 |  |
| 75 | restart with a saved rate | 12651 | +1815 | 153/201 | 105 | 331 | 1 errors; start 2773ms |
| 76 | verify saved rate after restart | 51 | +1 | 35/53 | 105 | 331 |  |
| 77 | dismiss update before saved product | 18 | +1 |  |  | 334 |  |
| 78 | open product from saved rates | 85 | +28 | 19/25 | 101 | 676 |  |
| 79 | remove saved rate | 52 | +4 | 9/14 | 61 | 680 |  |
| 80 | leave removed product | 54 | -6870 | 16/22 | 73 | 680 |  |
| 81 | follow browse rates recovery | 20151 | +15208 | 410/513 | 93 | 713 | 1 UI dump failures |
| 82 | start compare from rates | 20 | 0 | 27/33 | 93 | 727 | boot js-start 1725900, layout-mounted 1726582, hydrated 1727011, splash-hide 1727011, cache-read 1733181, core-ready 1733364, market-core 1733663, manifest 1735666, resolved 1735721, post-refresh-wait 1736335, rows-prepared 1795022, search-index-idle 1795022, detail-filters-idle 1795022, leading-requested 1795022, last-intent 1795022, last-pricing 1796344, leading-scoped 1814259, leading-page 1814259, pricing-ready 1815913, last-rows 1815913, rates-ready 1817866, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 67, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18678, filter-runs 2, filter-rows 37409, filter-yields 29, filter-ms 1296, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 503 |
| 83 | enter selection mode | 48 | +8 | 11/14 | 57 | 731 |  |
| 84 | select first comparison rate | 54 | -2421 | 13/17 | 73 | 736 |  |
| 85 | select second comparison rate | 49 | +6 | 11/15 | 48 | 742 |  |
| 86 | open two-rate comparison | 52 | +6 | 21/29 | 125 | 761 |  |
| 87 | return from two-rate comparison | 62 | +15 | 23/24 | 117 | 767 |  |
| 88 | open savings profile | 19 | +2 | 16/25 | 81 | 705 |  |
| 89 | open savings features | 9143 | +9066 | 21/23 | 150 | 744 |  |
| 90 | require Card access | 52 | -32 | 12/15 | 121 | 799 |  |
| 91 | require PayID | 6909 | +241 | 11/14 | 93 | 662 |  |
| 92 | require Unlimited transactions | 6848 | -4398 | 13/14 | 81 | 673 |  |
| 93 | require Bill payment | 6907 | -4427 | 10/13 | 73 | 691 |  |
| 94 | save four savings features | 6849 | -4352 | 12/14 | 150 | 793 |  |
| 95 | open savings rate kinds | 51 | +2 | 21/23 | 200 | 774 |  |
| 96 | choose ongoing savings | 4599 | +4512 | 17/18 | 113 | 762 |  |
| 97 | reconcile saved savings matches | 29 | +13 | 47/59 | 89 | 769 |  |
| 98 | narrow saved accounts to an empty search | 4665 | -2099 | 66/74 | 129 | 781 |  |
| 99 | reset empty savings view | 50 | -7 | 22/29 | 89 | 788 | 1 errors |
| 100 | open a priced matching account | 45 | -4 | 21/31 | 73 | 787 |  |
| 101 | restore audit profile | 18 | +2 | 14/20 | 77 | 785 |  |
| 102 | clear audit requirements | 47 | +5 | 29/50 | 93 | 785 |  |
| 103 | leave savings profile | 11423 | +264 | 13/22 | 81 | 810 |  |
| 104 | restore home loans rates | 90 | -6 | 108/128 | 93 | 812 |  |
| 105 | cold start | 5026 | +367 | 30/39 | 300 | 328 | 1 errors; start 1756ms |
| 106 | /browse | 27 | +7 | 16/21 | 105 | 715 | boot js-start 2058504, layout-mounted 2058721, hydrated 2058827, splash-hide 2058827, cache-read 2061381, core-ready 2061397, market-core 2061464, manifest 2063181, resolved 2063261, post-refresh-wait 2063838, rows-prepared 2074456, search-index-idle 2074456, detail-filters-idle 2074456, leading-requested 2074456, last-intent 2074456, last-pricing 2074830, leading-scoped 2075713, leading-page 2075713, pricing-ready 2076210, last-rows 2076210, rates-ready 2076571, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 914, filter-runs 2, filter-rows 37409, filter-yields 25, filter-ms 142, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 69 |
| 107 | /watchlist | 25 | +8 | 14/17 | 97 | 722 |  |
| 108 | /market | 22 | -2191 | 12/16 | 81 | 726 |  |
| 109 | /tools | 2730 | -39 | 21/25 | 350 | 278 | 1 errors |
| 110 | /trends | 18 | +3 | 23/30 | 150 | 259 |  |
| 111 | /search | 23 | -4 | 32/40 | 200 | 650 | boot js-start 2103010, layout-mounted 2103207, hydrated 2103391, splash-hide 2103391, cache-read 2105675, core-ready 2105693, rows-prepared 2106009, search-index-idle 2106009, detail-filters-idle 2106009, last-intent 2106009, manifest 2109436, resolved 2109458, post-refresh-wait 2109867, leading-requested 2130879, last-pricing 2131081, leading-scoped 2132484, leading-page 2132484, pricing-ready 2133359, last-rows 2133359, rates-ready 2133651, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1698, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 147, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 41 |
| 112 | /banks | 24 | +5 | 30/36 | 150 | 672 |  |
| 113 | /bank-behaviour | 20 | +4 | 25/29 | 121 | 681 |  |
| 114 | /bank-rates | 2265 | +2230 | 20/30 | 101 | 703 |  |
| 115 | /categories | 19 | -1 | 26/35 | 117 | 736 |  |
| 116 | /catalogue | 22382 | +22366 | 34/41 | 129 | 669 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 19 | -2302 | 11/14 | 125 | 761 |  |
| 118 | /matches | 2440 | +2422 | 27/36 | 97 | 768 |  |
| 119 | /calculator | 6253 | +6066 | 19/25 | 250 | 280 | 1 errors |
| 120 | /projections | 8078 | +44 | 19/23 | 400 | 276 | 1 errors |
| 121 | /profile | 17 | +1 | 16/20 | 150 | 287 |  |
| 122 | /research | 2281 | +10 | 18/27 | 93 | 331 |  |
| 123 | /rba | 17 | +3 | 14/21 | 109 | 346 |  |
| 124 | /rba-response | 18 | +3 | 19/27 | 101 | 352 |  |
| 125 | /settings | 20 | +3 | 20/25 | 81 | 363 |  |
| 126 | /about | 18 | 0 | 12/22 | 77 | 359 |  |
| 127 | /terms | 19 | +1 | 13/22 | 69 | 360 |  |
| 128 | /privacy | 19 | +1 |  |  | 359 |  |
| 129 | /third-party-notices | 19 | +3 | 16/23 | 77 | 363 |  |
| 130 | /node | 22404 | +20129 | 24/35 | 133 | 708 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 21 | -2 | 35/42 | 113 | 711 |  |
| 132 | /calculation-receipt | 19 | 0 | 14/22 | 81 | 711 |  |
| 133 | /rate-receipt | 21 | +4 | 7/10 | 97 | 714 |  |
| 134 | warm resume | 881 | +555 | 3/5 | 117 | 789 |  |
| 135 | cold relaunch | 4572 | -159 | 28/33 | 350 | 332 | 1 errors; start 1438ms |
| 136 | about | 21 | +3 | 16/19 | 200 | 318 |  |
| 137 | audit screen | 48 | +9 | 122/205 | 69 | 321 |  |
| 138 | audit 0 min | 0 | 0 | 27/29 | 93 | 791 |  |
| 139 | audit 2 min | 0 | 0 | 882/976 | 125 | 825 | 80 errors |
| 140 | audit 3 min | 0 |  | 639/700 | 121 | 1096 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 847/941 | 125 | 1243 | 80 errors |
| 142 | audit 6 min | 0 |  | 430/485 | 117 | 1343 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 42/45 | 121 | 1331 | 38 errors |
| 144 | audit 8 min | 0 | 0 | 890/980 | 133 | 1375 | 80 errors |
| 145 | audit 9 min | 0 | 0 | 340/383 | 133 | 1226 | 80 errors |
| 146 | audit 11 min | 0 |  | 606/680 | 117 | 1400 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 382/434 | 117 | 1348 | 80 errors |
| 148 | audit 13 min | 0 | 0 | 797/890 | 133 | 1456 | 80 errors |
| 149 | audit 15 min | 0 | 0 | 216/252 | 44 | 1311 |  |
| 150 | audit 16 min | 0 | 0 | 61/77 | 85 | 1322 |  |
| 151 | audit 17 min | 0 |  | 72/112 | 77 | 1476 |  |
| 152 | audit finished | 0 | 0 | 35/49 | 77 | 1489 |  |
| 153 | audit result 1 | 0 | 0 | 76/125 | 73 | 1479 |  |
| 154 | audit result 2 | 0 | 0 | 33/52 | 77 | 1474 |  |
| 155 | audit result 3 | 0 | 0 | 34/50 | 73 | 1473 |  |
| 156 | audit result 4 | 0 | 0 | 34/50 | 77 | 1477 |  |
| 157 | audit result 5 | 0 | 0 | 34/47 | 85 | 1476 |  |
| 158 | audit result 6 | 0 | 0 | 23/33 | 73 | 1477 |  |
| 159 | audit result 7 | 0 | 0 | 15/24 | 77 | 1480 |  |
| 160 | audit result 8 | 0 | 0 | 16/26 | 77 | 1478 |  |
| 161 | audit result 9 | 0 | 0 | 14/23 | 89 | 1480 |  |
| 162 | audit result 10 | 0 | 0 | 17/27 | 69 | 1482 |  |
| 163 | audit result 11 | 0 | 0 | 16/25 | 69 | 1482 |  |
| 164 | audit result 12 | 0 | 0 | 15/26 | 73 | 1481 |  |
| 165 | about for debug log | 20 | +3 | 31/50 | 69 | 1309 |  |
| 166 | debug log screen | 26 | +3 | 120/208 | 65 | 1320 |  |
| 167 | debug log uploaded | 0 | 0 | 23/30 | 129 | 1532 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22290): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7830 for commandId: blur
```

## Errors

### 1 open app
```
12-18 18:39:17.240 E/australianrates(16293): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-18 18:48:02.636 E/australianrates(22290): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-18 18:50:24.144 E/FrameTracker(22290): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-18 18:50:26.621 E/FrameTracker(22290): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	... 19 more
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at B3.h.doFrame(SourceFile:1)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.os.Handler.handleCallback(Handler.java:958)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.os.Looper.loop(Looper.java:294)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.os.Looper.loopOnce(Looper.java:205)
12-18 18:50:51.187 E/unknown:MountItemDispatcher(22290): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 64 open mortgage filter draft
```
12-18 18:51:19.319 E/IPCThreadState(22290): Binder transaction failure: 1478773/29189/-3
```

### 75 restart with a saved rate
```
12-18 18:52:52.988 E/australianrates(25610): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-18 18:57:22.321 E/FrameTracker(25610): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-18 18:58:25.944 E/australianrates(29549): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-18 18:59:10.782 E/australianrates(30160): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-18 19:01:30.324 E/australianrates(31777): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-18 19:01:51.464 E/australianrates(32085): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-18 19:05:20.488 E/australianrates( 3090): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-18 19:06:42.252 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13609.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":260.1,"liveStage:revision:verified:ms":50.5,"liveStage:Core asset:downloaded:ms":239.6,"liveStage:Core asset:hash-verified:ms":9.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":462.6,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":252.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":697.4,"liveStage:Details asset:downloaded:ms":1923.4,"liveStage:Details asset:hash-verified:ms":51.5,"liveStage:Details asset:native-inflated-and…
12-18 19:06:42.254 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:06:42.254 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:06:42.254 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:06:42.254 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:06:42.254 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:06:42.254 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:06:42.254 E/unknown:ReactNative( 3090): _next@1:598254
```

### 140 audit 3 min
```
12-18 19:09:03.884 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"journey-rates-savings-warm","label":"Rates: Savings accounts (warm)","kind":"journey","status":"fail","durationMs":3551.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2123.4,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2123.4,"firstReadyFrameObserved":true,"firstReadyFrameMs":1184.9778440003283,"backgroundSettleMs":867.4,"destinationReadinessMs":1185,"backgroundTasks":"Product details, Search index availability","backMs":395.7,"firstBackMs":2…
12-18 19:09:03.891 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:09:03.891 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:09:03.891 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:09:03.891 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:09:03.891 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:09:03.891 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:09:03.891 E/unknown:ReactNative( 3090): _next@1:598254
```

### 141 audit 5 min
```
12-18 19:10:27.158 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10014.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":122.8,"preActionWaitMs":697,"preActionQuietWindowReused":fals…
12-18 19:10:27.160 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:10:27.160 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:10:27.160 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:10:27.160 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:10:27.160 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:10:27.160 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:10:27.160 E/unknown:ReactNative( 3090): _next@1:598254
```

### 142 audit 6 min
```
12-18 19:12:03.166 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-first-pass.sample.catalogue.5.product.open","label":"sample.catalogue.5: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1556.1,"metrics":{"journeyId":"sample.catalogue.5.product.open","journeyLabel":"sample.catalogue.5: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.5","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Maitland%20Mutual%20Limited%7CTerm_Deposit%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Maitland%20Mutual%20Limited%7CTerm_Deposit%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":488.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDeto…
12-18 19:12:03.168 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:12:03.168 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:12:03.168 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:12:03.168 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:12:03.168 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:12:03.168 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:12:03.168 E/unknown:ReactNative( 3090): _next@1:598254
```

### 143 audit 7 min
```
12-18 19:13:08.938 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":9862.7,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":305.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":53,"forwardWorkMs":53,"navigationCommitMs":0,"firstReadyFrameMs":52.9,"firstReadyFrameObserved":true,"readinessMs":52.9,"backgroundSettleMs":9503.6,"readine…
12-18 19:13:08.940 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:13:08.940 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:13:08.940 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:13:08.940 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:13:08.940 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:13:08.940 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:13:08.940 E/unknown:ReactNative( 3090): _next@1:598254
```

### 144 audit 8 min
```
12-18 19:13:28.753 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-18 19:13:28.755 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:13:28.755 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:13:28.755 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:13:28.755 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:13:28.755 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:13:28.755 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:13:28.755 E/unknown:ReactNative( 3090): _next@1:598254
```

### 145 audit 9 min
```
12-18 19:15:14.467 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":2181.3,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-31","actionMs":184.9,"preActionWaitMs":1.2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"val…
12-18 19:15:14.469 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:15:14.469 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:15:14.469 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:15:14.469 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:15:14.469 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:15:14.469 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:15:14.469 E/unknown:ReactNative( 3090): _next@1:598254
```

### 146 audit 11 min
```
12-18 19:16:22.250 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-repeat.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":2483.6,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"2026-12-19:3#Teachers Mutual Bank|a56e102d-bffe-45c5-a31e-f389cb47d985|TRANS_AND_SAVINGS_ACCOUNTS|Edvest Cash Management account|1#People First and Heritage Bank|02901be8-7e53-49c8-ae99-097c55c11074|TRANS_AND_SAVINGS_ACCOUNTS|Online Saver Account","actionMs":282.…
12-18 19:16:22.252 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:16:22.252 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:16:22.252 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:16:22.252 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:16:22.252 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:16:22.252 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:16:22.252 E/unknown:ReactNative( 3090): _next@1:598254
```

### 147 audit 12 min
```
12-18 19:17:32.020 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1615.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7Ca56e102d-bffe-45c5-a31e-f389cb47d985%7CTRANS_AND_SAVINGS_ACCOUNTS%7CEdvest%20Cash%20Management%20account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefor…
12-18 19:17:32.027 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:17:32.027 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:17:32.027 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:17:32.027 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:17:32.027 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:17:32.027 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:17:32.027 E/unknown:ReactNative( 3090): _next@1:598254
```

### 148 audit 13 min
```
12-18 19:18:30.391 E/ReactNativeJS( 3090): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtd03yw-cc5d7bda4c6ac6e9","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":18296.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":260.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":38.2,"forwardWorkMs":38.2,"navigationCommitMs":0,"firstReadyFrameMs":38.2,"firstReadyFrameObserved":true,"readinessMs":38.2,"backgroundSettleMs":17997,"readinessQuietW…
12-18 19:18:30.393 E/unknown:ReactNative( 3090): ?anon_0_@1:3956718
12-18 19:18:30.393 E/unknown:ReactNative( 3090): ?anon_0_@1:3962523
12-18 19:18:30.393 E/unknown:ReactNative( 3090): SyntheticError@1:166251
12-18 19:18:30.393 E/unknown:ReactNative( 3090): Wrapper@1:166766
12-18 19:18:30.393 E/unknown:ReactNative( 3090): _callSuper@1:151630
12-18 19:18:30.393 E/unknown:ReactNative( 3090): _construct@1:167114
12-18 19:18:30.393 E/unknown:ReactNative( 3090): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 62, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9, movement differs 1
Direct bank CDR product checks: read 345
CDR values within rate type and published term: value present 5198, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

