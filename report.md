# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.575: 2 broken, 11 friction, 11 slower**

- Broken: 15.8 s loading capture window · loading samples at least 13.7 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.6 s after "choose ongoing savings"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.1 s after "leave savings profile"
- Slower: Dropped frames 61% to 77% on "scroll product"
- Slower: Dropped frames 57% to 73% on "scroll open eligibility and constraints"
- Slower: "back to rates" content 2.5 s to 5.6 s
- Slower: Dropped frames 55% to 70% on "return from bank response fact sheet"
- Slower: Dropped frames 75% to 90% on "return to rates"
- Slower: "clear query and restore results" content 3.6 s to 8.9 s
- Slower: Dropped frames 77% to 92% on "verify fixed was not applied"
- Slower: "open savings features" content 2.6 s to 5.2 s
- Slower: "choose ongoing savings" content 2.9 s to 9.1 s
- Slower: "choose ongoing savings" reaction from 2.9 s to at least 4.6 s
- Slower: Dropped frames 53% to 77% on "open a priced matching account"

**Initial Rates readiness:** 54.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 26.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #116 /catalogue: 15.8 s loading capture window · loading samples at least 13.7 s apart · 20.3 s without confirming that loading cleared
- #130 /node: 15.7 s loading capture window · loading samples at least 13.6 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 172 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 27
Baseline 1.0.575
**Audit live: outcome failed | 1428 s | audit log 899574 bytes (audit-log.txt) https://paste.c-net.org/14829f0c-2075-226e-bdab-876d6e7a3ed5 | debug log 6087376 bytes read from host https://paste.c-net.org/16ac3342-21d5-aca0-72f5-d7b5eb5fe732**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16142 | -3368 | 228/293 | 93 | 498 | 1 errors; start 2817ms |
| 2 | open Rates from Market | 23832 | +17539 | 506/634 | 93 | 554 |  |
| 3 | open product | 88 | +42 | 17/23 | 101 | 581 | boot js-start 899787, layout-mounted 900503, cache-read 900743, hydrated 900909, splash-hide 900909, manifest 902024, resolved 902193, core-fetched 909592, core-saved 910892, browse-ready 911005, market-core 911196, details-start 915613, rows-prepared 926001, search-index-idle 926001, detail-filters-idle 926001, leading-requested 926001, last-intent 926001, last-pricing 926665, leading-scoped 949894, leading-page 949894, pricing-ready 951797, last-rows 951797, rates-ready 953818, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 74, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 24424, filter-runs 2, filter-rows 37409, filter-yields 31, filter-ms 1423, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 437 |
| 4 | scroll product | 877 | +61 | 34/44 | 77 | 575 |  |
| 5 | scroll open fees and features | 733 | -17 | 32/48 | 73 | 614 |  |
| 6 | scroll open eligibility and constraints | 817 | +65 | 24/33 | 101 | 666 |  |
| 7 | scroll product sources | 792 | +4 | 37/50 | 93 | 695 |  |
| 8 | scroll past attributes to history | 5741 | +5003 | 31/40 | 85 | 909 |  |
| 9 | back to rates | 2525 | +2482 | 58/77 | 105 | 631 |  |
| 10 | scroll rates 1 | 744 | -14 | 19/24 | 73 | 630 |  |
| 11 | scroll rates 2 | 759 | +4 | 21/28 | 97 | 726 |  |
| 12 | scroll rates back | 707 | +11 |  |  | 751 |  |
| 13 | restore rates list after scrolls | 19 | -1 | 28/37 | 85 | 778 |  |
| 14 | open lenders | 45 | -4 | 22/23 | 150 | 776 |  |
| 15 | scroll lenders | 828 | -62 | 19/19 | 150 | 787 |  |
| 16 | back from lenders | 47 | +5 | 7/8 | 350 | 777 |  |
| 17 | switch to savings and see a priced account | 2914 | +2859 | 48/58 | 93 | 789 |  |
| 18 | open savings published catalogue from rates | 50 | -12 | 24/33 | 113 | 787 |  |
| 19 | back from savings catalogue | 48 | 0 | 20/24 | 150 | 800 |  |
| 20 | switch to term deposits and see a priced offer | 3369 | +3308 | 70/92 | 89 | 845 |  |
| 21 | open td published catalogue from rates | 46 | -4 | 28/37 | 97 | 827 |  |
| 22 | back from td catalogue | 47 | +2 | 23/29 | 117 | 859 |  |
| 23 | switch to home loans | 66 | -2319 | 5/10 | 133 | 885 |  |
| 24 | open filters | 3801 | +3751 | 19/21 | 200 | 858 |  |
| 25 | close filters | 56 | +7 | 9/9 | 150 | 863 |  |
| 26 | open market from rates changes | 51 | -13 | 29/45 | 97 | 870 |  |
| 27 | return to rates after changes | 47 | +2 | 18/21 | 125 | 842 |  |
| 28 | open market | 68 | +21 | 24/32 | 109 | 840 |  |
| 29 | open bank behaviour | 57 | 0 | 23/31 | 113 | 847 |  |
| 30 | compare responses to cuts | 53 | +5 | 8/12 | 73 | 843 |  |
| 31 | return from bank behaviour | 58 | +7 | 22/27 | 101 | 863 |  |
| 32 | open bank response fact sheet | 3155 | +3095 | 31/43 | 77 | 856 |  |
| 33 | verify and dismiss native bank response share | 19 | +3 | 13/18 | 150 | 844 |  |
| 34 | return from bank response fact sheet | 49 | +3 | 14/20 | 85 | 845 |  |
| 35 | open rba | 2842 | +10 | 49/55 | 97 | 859 |  |
| 36 | scroll rba | 767 | -69 | 18/24 | 73 | 852 |  |
| 37 | back from rba | 55 | +10 | 12/16 | 93 | 854 |  |
| 38 | collapse market movers before sharing | 52 | -22 | 8/11 | 85 | 851 |  |
| 39 | open customer benefit ranks | 57 | -2 | 9/14 | 69 | 853 |  |
| 40 | collapse customer benefit before sharing | 57 | +8 | 7/13 | 77 | 852 |  |
| 41 | verify and dismiss native Market changes share | 18 | -2 | 25/34 | 105 | 854 |  |
| 42 | scroll market | 809 | +4 | 31/49 | 97 | 852 |  |
| 43 | open saved | 47 | 0 | 26/35 | 85 | 854 |  |
| 44 | open saved bonus planner | 54 | -28 | 9/12 | 65 | 854 |  |
| 45 | inspect savings switch costs | 49 | -75 | 7/10 | 77 | 854 |  |
| 46 | collapse savings switch costs | 50 | -62 | 7/11 | 85 | 854 |  |
| 47 | return to rates | 46 | -4 | 18/20 | 150 | 871 |  |
| 48 | verify Income Plus rate history | 191 | +81 | 21/27 | 350 | 554 | 1 errors |
| 49 | start category switch | 58 | -30 | 204/260 | 97 | 594 |  |
| 50 | open term deposits | 14686 | +8415 | 310/397 | 89 | 645 | boot js-start 1438899, layout-mounted 1439560, hydrated 1440891, splash-hide 1440891, cache-read 1442870, core-ready 1442895, manifest 1446563, resolved 1446589, rows-prepared 1451696, search-index-idle 1451696, detail-filters-idle 1451696, leading-requested 1451696, last-intent 1451696, last-pricing 1453692, leading-scoped 1461443, leading-page 1461443, pricing-ready 1462393, last-rows 1462393, rates-ready 1463904, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7765, filter-runs 2, filter-rows 37409, filter-yields 6, filter-ms 397, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 99 |
| 51 | verify term deposit rates | 738 | -49 | 17/21 | 97 | 642 |  |
| 52 | inspect term deposit quote | 53 | -2329 | 23/27 | 117 | 654 |  |
| 53 | return from term deposit quote | 54 | +3 | 14/18 | 93 | 659 |  |
| 54 | restore home loans | 47 | -4027 | 20/25 | 89 | 707 |  |
| 55 | start search from rates | 26 | +10 | 15/23 | 97 | 717 |  |
| 56 | open savings search | 7701 | +7650 | 161/205 | 97 | 560 |  |
| 57 | inspect savings quote | 56 | +1 | 22/29 | 109 | 568 |  |
| 58 | return from savings quote | 48 | -6 | 16/21 | 97 | 568 |  |
| 59 | search Macquarie | 67 | -57 | 87/103 | 150 | 699 |  |
| 60 | verify Macquarie result | 21 | +1 | 40/55 | 97 | 517 | 1 errors |
| 61 | clear query and restore results | 4705 | +4656 | 44/59 | 85 | 520 |  |
| 62 | return from savings search | 3226 | +3172 | 87/108 | 93 | 594 |  |
| 63 | start filter rollback | 20 | +2 | 18/25 | 77 | 679 | 29 errors |
| 64 | open mortgage filter draft | 22474 | +22415 | 17/19 | 350 | 721 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 9232 |  | 5/5 | 61 | 721 |  |
| 66 | select fixed in draft | 59 | +17 | 10/11 | 73 | 690 |  |
| 67 | discard unsaved filter draft | 49 | +4 | 4/5 | 200 | 694 |  |
| 68 | verify fixed was not applied | 50 | 0 | 23/25 | 150 | 700 |  |
| 69 | close verified filter draft | 46 | -6 | 9/10 | 200 | 705 |  |
| 70 | start save from rates | 25 | +7 | 1/1 | 16 | 717 |  |
| 71 | open unsaved rate | 71 | +15 | 18/26 | 85 | 694 |  |
| 72 | save a rate | 49 | -4 | 22/25 | 200 | 684 |  |
| 73 | keep alerts off | 53 | +3 | 6/6 | 150 | 684 |  |
| 74 | leave saved product | 57 | 0 | 14/20 | 101 | 699 |  |
| 75 | restart with a saved rate | 11007 | +171 | 138/183 | 101 | 338 | 1 errors; start 3760ms |
| 76 | verify saved rate after restart | 62 | +12 | 33/50 | 150 | 334 |  |
| 77 | dismiss update before saved product | 19 | +2 |  |  | 338 |  |
| 78 | open product from saved rates | 49 | -8 | 17/25 | 93 | 682 |  |
| 79 | remove saved rate | 56 | +8 | 9/16 | 73 | 686 |  |
| 80 | leave removed product | 50 | -6874 | 16/20 | 89 | 686 |  |
| 81 | follow browse rates recovery | 23809 | +18866 | 473/592 | 93 | 709 | no settle; 1 UI dump failures; 1 errors |
| 82 | start compare from rates | 26 | +6 | 27/37 | 81 | 738 | boot js-start 1724649, layout-mounted 1725170, hydrated 1726495, splash-hide 1726495, cache-read 1731577, core-ready 1731617, market-core 1731871, manifest 1734123, resolved 1734145, post-refresh-wait 1735174, rows-prepared 1794191, search-index-idle 1794191, detail-filters-idle 1794191, leading-requested 1794191, last-intent 1794191, last-pricing 1795423, leading-scoped 1816466, leading-page 1816466, pricing-ready 1818480, last-rows 1818480, rates-ready 1820392, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 78, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 22284, filter-runs 2, filter-rows 37409, filter-yields 29, filter-ms 1285, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 453 |
| 83 | enter selection mode | 51 | +11 | 15/16 | 89 | 738 |  |
| 84 | select first comparison rate | 50 | -2425 | 10/14 | 77 | 742 |  |
| 85 | select second comparison rate | 58 | +15 | 11/15 | 69 | 748 |  |
| 86 | open two-rate comparison | 58 | +12 | 22/28 | 133 | 760 |  |
| 87 | return from two-rate comparison | 56 | +9 | 21/24 | 109 | 765 |  |
| 88 | open savings profile | 20 | +3 | 15/20 | 97 | 755 |  |
| 89 | open savings features | 2307 | +2230 | 22/23 | 150 | 755 |  |
| 90 | require Card access | 50 | -34 | 11/14 | 109 | 783 |  |
| 91 | require PayID | 6778 | +110 | 11/15 | 89 | 609 |  |
| 92 | require Unlimited transactions | 6739 | -4507 | 13/14 | 93 | 636 |  |
| 93 | require Bill payment | 9077 | -2257 | 12/13 | 77 | 728 |  |
| 94 | save four savings features | 6767 | -4434 | 11/14 | 150 | 766 |  |
| 95 | open savings rate kinds | 44 | -5 | 19/22 | 150 | 747 |  |
| 96 | choose ongoing savings | 6977 | +6890 | 17/19 | 117 | 753 |  |
| 97 | reconcile saved savings matches | 19 | +3 | 48/62 | 93 | 758 |  |
| 98 | narrow saved accounts to an empty search | 6945 | +181 | 70/77 | 150 | 764 |  |
| 99 | reset empty savings view | 54 | -3 | 20/26 | 89 | 767 | 1 errors |
| 100 | open a priced matching account | 53 | +4 | 24/31 | 81 | 775 |  |
| 101 | restore audit profile | 18 | +2 | 14/22 | 85 | 774 |  |
| 102 | clear audit requirements | 52 | +10 | 36/53 | 77 | 774 |  |
| 103 | leave savings profile | 11385 | +226 | 14/22 | 85 | 775 |  |
| 104 | restore home loans rates | 73 | -23 | 128/161 | 89 | 785 |  |
| 105 | cold start | 4569 | -90 | 32/44 | 300 | 338 | 1 errors; start 1406ms |
| 106 | /browse | 27 | +7 | 19/26 | 133 | 710 | boot js-start 2061635, layout-mounted 2061843, hydrated 2061951, splash-hide 2061951, cache-read 2064258, core-ready 2064275, market-core 2064340, manifest 2066034, resolved 2066102, post-refresh-wait 2066879, rows-prepared 2077525, search-index-idle 2077525, detail-filters-idle 2077525, leading-requested 2077525, last-intent 2077525, last-pricing 2077912, leading-scoped 2078818, leading-page 2078818, pricing-ready 2079396, last-rows 2079396, rates-ready 2080062, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 997, filter-runs 2, filter-rows 37409, filter-yields 41, filter-ms 524, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 55 |
| 107 | /watchlist | 20 | +3 | 11/16 | 85 | 716 |  |
| 108 | /market | 24 | -2189 | 10/16 | 69 | 719 |  |
| 109 | /tools | 2837 | +68 | 20/29 | 350 | 292 | 1 errors |
| 110 | /trends | 19 | +4 | 22/28 | 133 | 255 |  |
| 111 | /search | 20 | -7 | 33/42 | 150 | 653 | boot js-start 2106881, layout-mounted 2107060, hydrated 2107233, splash-hide 2107233, cache-read 2109613, core-ready 2109631, rows-prepared 2109934, search-index-idle 2109934, detail-filters-idle 2109934, last-intent 2109934, manifest 2113063, resolved 2113091, post-refresh-wait 2113832, leading-requested 2134792, last-pricing 2135263, leading-scoped 2136623, leading-page 2136623, pricing-ready 2137386, last-rows 2137386, rates-ready 2137669, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1317, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 150, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 44 |
| 112 | /banks | 21 | +2 | 35/42 | 105 | 670 |  |
| 113 | /bank-behaviour | 20 | +4 | 24/31 | 113 | 679 |  |
| 114 | /bank-rates | 2315 | +2280 | 22/29 | 101 | 701 |  |
| 115 | /categories | 17 | -3 | 34/42 | 150 | 735 |  |
| 116 | /catalogue | 22398 | +22382 | 33/40 | 129 | 665 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 20 | -2301 | 11/13 | 117 | 754 |  |
| 118 | /matches | 2312 | +2294 | 36/43 | 85 | 763 |  |
| 119 | /calculator | 2756 | +2569 | 18/25 | 350 | 251 | 1 errors |
| 120 | /projections | 8223 | +189 | 20/25 | 400 | 255 | 1 errors |
| 121 | /profile | 19 | +3 | 15/19 | 117 | 280 |  |
| 122 | /research | 2288 | +17 | 16/27 | 89 | 326 |  |
| 123 | /rba | 18 | +4 | 15/21 | 125 | 339 |  |
| 124 | /rba-response | 19 | +4 | 21/30 | 109 | 346 |  |
| 125 | /settings | 17 | 0 | 18/24 | 73 | 357 |  |
| 126 | /about | 20 | +2 | 13/22 | 61 | 354 |  |
| 127 | /terms | 18 | 0 | 16/22 | 69 | 353 |  |
| 128 | /privacy | 19 | +1 |  |  | 352 |  |
| 129 | /third-party-notices | 18 | +2 | 13/22 | 69 | 356 |  |
| 130 | /node | 22412 | +20137 | 25/35 | 150 | 697 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 24 | +1 | 35/50 | 113 | 703 |  |
| 132 | /calculation-receipt | 20 | +1 | 12/18 | 85 | 708 |  |
| 133 | /rate-receipt | 19 | +2 | 7/10 | 85 | 711 |  |
| 134 | warm resume | 928 | +602 | 5/5 | 150 | 714 | start 285ms |
| 135 | cold relaunch | 4930 | +199 | 31/39 | 350 | 325 | 1 errors; start 1642ms |
| 136 | about | 18 | 0 | 13/19 | 150 | 317 |  |
| 137 | audit screen | 56 | +17 | 115/200 | 77 | 318 |  |
| 138 | audit 0 min | 0 | 0 | 26/27 | 85 | 795 |  |
| 139 | audit 1 min | 0 |  | 433/471 | 117 | 1107 | 80 errors |
| 140 | audit 3 min | 0 |  | 879/984 | 121 | 1109 | 80 errors |
| 141 | audit 4 min | 0 | 0 | 66/69 | 97 | 1102 | 57 errors |
| 142 | audit 5 min | 0 | 0 | 164/173 | 117 | 1156 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 889/970 | 121 | 1255 | 80 errors |
| 144 | audit 8 min | 0 | 0 | 150/166 | 117 | 1273 | 80 errors |
| 145 | audit 9 min | 0 | 0 | 363/403 | 117 | 1210 | 80 errors |
| 146 | audit 10 min | 0 | 0 | 660/719 | 129 | 1287 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 291/320 | 125 | 1194 | 80 errors |
| 148 | audit 13 min | 0 | 0 | 156/160 | 117 | 1259 | 80 errors |
| 149 | audit 15 min | 0 | 0 | 404/438 | 125 | 1243 | 80 errors |
| 150 | audit 16 min | 0 | 0 | 691/754 | 121 | 1287 | 80 errors |
| 151 | audit 17 min | 0 |  | 368/414 | 113 | 1366 | 80 errors |
| 152 | audit 19 min | 0 |  | 540/588 | 125 | 1374 | 80 errors |
| 153 | audit 21 min | 0 |  | 441/481 | 125 | 1321 | 80 errors |
| 154 | audit 22 min | 0 |  | 210/248 | 48 | 1360 |  |
| 155 | audit 23 min | 0 |  | 22/29 | 97 | 1327 |  |
| 156 | audit 24 min | 0 |  | 118/181 | 81 | 1343 |  |
| 157 | audit finished | 0 | 0 |  |  | 1341 |  |
| 158 | audit result 1 | 0 | 0 | 110/169 | 77 | 1349 |  |
| 159 | audit result 2 | 0 | 0 | 33/49 | 77 | 1346 |  |
| 160 | audit result 3 | 0 | 0 | 34/49 | 77 | 1344 |  |
| 161 | audit result 4 | 0 | 0 | 33/49 | 81 | 1346 |  |
| 162 | audit result 5 | 0 | 0 | 37/49 | 65 | 1348 |  |
| 163 | audit result 6 | 0 | 0 | 23/38 | 73 | 1346 |  |
| 164 | audit result 7 | 0 | 0 | 18/24 | 69 | 1349 |  |
| 165 | audit result 8 | 0 | 0 | 12/23 | 73 | 1350 |  |
| 166 | audit result 9 | 0 | 0 | 17/25 | 69 | 1348 |  |
| 167 | audit result 10 | 0 | 0 | 15/23 | 73 | 1350 |  |
| 168 | audit result 11 | 0 | 0 | 15/23 | 77 | 1351 |  |
| 169 | audit result 12 | 0 | 0 | 12/25 | 73 | 1350 |  |
| 170 | about for debug log | 19 | +2 | 37/51 | 73 | 1360 |  |
| 171 | debug log screen | 24 | +1 | 120/205 | 69 | 1366 |  |
| 172 | debug log uploaded | 0 | 0 | 25/31 | 133 | 1404 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21954): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8420 for commandId: blur
```

## Errors

### 1 open app
```
12-19 08:04:23.509 E/australianrates(15872): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 08:13:22.536 E/australianrates(21954): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 08:15:31.740 E/FrameTracker(21954): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	... 19 more
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at B3.h.doFrame(SourceFile:1)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.os.Looper.loop(Looper.java:294)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 08:16:03.021 E/unknown:MountItemDispatcher(21954): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 08:18:08.108 E/australianrates(25274): Not starting debugger since process cannot load the jdwp agent.
```

### 81 follow browse rates recovery
```
12-19 08:19:38.994 E/IPCThreadState(25274): Binder transaction failure: 1466396/29189/-22
```

### 99 reset empty savings view
```
12-19 08:22:40.124 E/FrameTracker(25274): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-19 08:23:46.126 E/australianrates(29291): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-19 08:24:31.098 E/australianrates(29903): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-19 08:26:51.189 E/australianrates(31509): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-19 08:27:10.001 E/australianrates(31811): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-19 08:30:39.264 E/australianrates( 2837): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-19 08:32:01.657 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14061.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":237.5,"liveStage:revision:verified:ms":66,"liveStage:Core asset:downloaded:ms":299.7,"liveStage:Core asset:hash-verified:ms":16.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":513,"liveStage:Core asset:inflated:ms":1.1,"liveStage:Core asset:text-decoded:ms":0.6,"liveStage:Core asset:decoded:ms":225.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":744.9,"liveStage:Details asset:downloaded:ms":2023.8,"liveStage:Details asset:hash-verified:ms":82.9,"liveStage:Details asset:native-inflated-an…
12-19 08:32:01.659 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:32:01.659 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:32:01.659 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:32:01.659 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:32:01.659 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:32:01.659 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:32:01.659 E/unknown:ReactNative( 2837): _next@1:598254
```

### 140 audit 3 min
```
12-19 08:33:37.121 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"journey-rates-td-cold","label":"Rates: Term deposits (cold)","kind":"journey","status":"fail","durationMs":8543.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":4480.6,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-td","journeyLabel":"Rates: Term deposits","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":4480.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":3582.5458920001984,"backgroundSettleMs":2516.4,"destinationReadinessMs":3582.5,"backgroundTasks":"Product details, Search index availability","backMs":376.1,"firstBackMs":219.9,"firstBa…
12-19 08:33:37.123 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:33:37.123 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:33:37.123 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:33:37.123 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:33:37.123 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:33:37.123 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:33:37.123 E/unknown:ReactNative( 2837): _next@1:598254
```

### 141 audit 4 min
```
12-19 08:35:20.687 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.route.rates.search.query.product","label":"route.rates: search.query.product (first-pass)","kind":"journey","status":"fail","durationMs":10021.9,"metrics":{"journeyId":"route.rates.search.query.product","journeyLabel":"route.rates: search.query.product","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.product","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":51.7,"preActionWaitMs":655.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"b…
12-19 08:35:20.689 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:35:20.689 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:35:20.689 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:35:20.689 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:35:20.689 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:35:20.689 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:35:20.689 E/unknown:ReactNative( 2837): _next@1:598254
```

### 142 audit 5 min
```
12-19 08:35:53.093 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10025.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":663,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-19 08:35:53.094 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:35:53.094 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:35:53.094 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:35:53.094 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:35:53.094 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:35:53.094 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:35:53.094 E/unknown:ReactNative( 2837): _next@1:598254
```

### 143 audit 7 min
```
12-19 08:37:01.618 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (first-pass)","kind":"journey","status":"fail","durationMs":10013.3,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.2,"preActionWaitMs":672.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJ…
12-19 08:37:01.620 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:37:01.620 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:37:01.620 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:37:01.620 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:37:01.620 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:37:01.620 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:37:01.620 E/unknown:ReactNative( 2837): _next@1:598254
```

### 144 audit 8 min
```
12-19 08:39:16.640 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.sample.catalogue.3.product.lender.open","label":"sample.catalogue.3: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2092.7,"metrics":{"journeyId":"sample.catalogue.3.product.lender.open","journeyLabel":"sample.catalogue.3: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.3","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Australian%20Military%20Bank","expectedPath":"/bank/Australian%20Military%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"Australian Military Bank|4f86dc3e-4af2-40a4-adcf-210d341f538f|TERM_DEPOSITS|Teen Plus:19:settled:history-deferred","renderRevisionAfter":"Australian…
12-19 08:39:16.642 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:39:16.642 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:39:16.642 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:39:16.642 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:39:16.642 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:39:16.642 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:39:16.642 E/unknown:ReactNative( 2837): _next@1:598254
```

### 145 audit 9 min
```
12-19 08:39:40.380 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1430.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bank%20of%20Melbourne%7CBOMHLStandardVariable%7CRESIDENTIAL_MORTGAGES%7CVariable%20Home%20Loan%20with%20Offset","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"act…
12-19 08:39:40.382 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:39:40.382 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:39:40.382 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:39:40.382 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:39:40.382 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:39:40.382 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:39:40.382 E/unknown:ReactNative( 2837): _next@1:598254
```

### 146 audit 10 min
```
12-19 08:40:47.381 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1726.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bank%20of%20Melbourne%7CBOMHLStandardVariable%7CRESIDENTIAL_MORTGAGES%7CVariable%20Home%20Loan%20with%20Offset","expectedPath":"/product/Bank%20of%20Melbourne%7CBOMHLStandardVariable%7CRESIDENTIAL_MORTGAGES%7CVariable%20Home%20Loan%20with%20Offset","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisio…
12-19 08:40:47.383 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:40:47.383 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:40:47.383 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:40:47.383 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:40:47.383 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:40:47.383 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:40:47.383 E/unknown:ReactNative( 2837): _next@1:598254
```

### 147 audit 12 min
```
12-19 08:42:49.164 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-first-pass.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (first-pass)","kind":"journey","status":"fail","durationMs":1935.6,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":525.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":317.9,"forwardWo…
12-19 08:42:49.166 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:42:49.166 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:42:49.166 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:42:49.166 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:42:49.166 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:42:49.166 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:42:49.166 E/unknown:ReactNative( 2837): _next@1:598254
```

### 148 audit 13 min
```
12-19 08:43:55.208 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10020.9,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.3,"preActionWaitMs":668.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-19 08:43:55.210 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:43:55.210 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:43:55.210 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:43:55.210 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:43:55.210 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:43:55.210 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:43:55.210 E/unknown:ReactNative( 2837): _next@1:598254
```

### 149 audit 15 min
```
12-19 08:45:07.101 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10016.1,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":667.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-19 08:45:07.105 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:45:07.105 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:45:07.105 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:45:07.105 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:45:07.105 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:45:07.105 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:45:07.105 E/unknown:ReactNative( 2837): _next@1:598254
```

### 150 audit 16 min
```
12-19 08:47:03.323 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":10025.6,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":114.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":833.5,"firstReadyFrameObserved":false,"readinessMs":9068.8,"backgroundSettleMs":0,"backgroundUnsettle…
12-19 08:47:03.324 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:47:03.324 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:47:03.324 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:47:03.324 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:47:03.324 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:47:03.324 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:47:03.324 E/unknown:ReactNative( 2837): _next@1:598254
```

### 151 audit 17 min
```
12-19 08:48:13.432 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3170.4,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":330,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":26.7,"forwardWorkMs":26.7,"navigationCommitMs":0,"firstReadyFrameMs":26.7,"firstReadyFrameObserved":true,"read…
12-19 08:48:13.433 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:48:13.433 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:48:13.433 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:48:13.433 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:48:13.433 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:48:13.433 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:48:13.433 E/unknown:ReactNative( 2837): _next@1:598254
```

### 152 audit 19 min
```
12-19 08:49:15.944 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":10021.7,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":287.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":145.6,"forwardWorkMs":145.6,"navigationCommitMs":0,"firstReadyFrameMs":145.6,"firstReadyFrameObserved":true,"readinessMs":145.6,"backgroundSettleMs":9588,"readinessQui…
12-19 08:49:15.947 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:49:15.947 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:49:15.947 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:49:15.947 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:49:15.947 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:49:15.947 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:49:15.947 E/unknown:ReactNative( 2837): _next@1:598254
```

### 153 audit 21 min
```
12-19 08:51:17.985 E/ReactNativeJS( 2837): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu5rr2w-6b92600b62fc2795","check":{"id":"deep-repeat.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (repeat)","kind":"journey","status":"fail","durationMs":10013.2,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":120.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":883.9,"firstReadyFrameObserved":false,"readinessMs":9000.9,"backgroundS…
12-19 08:51:17.987 E/unknown:ReactNative( 2837): ?anon_0_@1:3956718
12-19 08:51:17.987 E/unknown:ReactNative( 2837): ?anon_0_@1:3962523
12-19 08:51:17.987 E/unknown:ReactNative( 2837): SyntheticError@1:166251
12-19 08:51:17.987 E/unknown:ReactNative( 2837): Wrapper@1:166766
12-19 08:51:17.987 E/unknown:ReactNative( 2837): _callSuper@1:151630
12-19 08:51:17.987 E/unknown:ReactNative( 2837): _construct@1:167114
12-19 08:51:17.987 E/unknown:ReactNative( 2837): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 13 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 343, bank response unavailable 3
CDR values within rate type and published term: value present 5011, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 333, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

