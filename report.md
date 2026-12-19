# App explorer: 1.0.586 (642)

**Real-use session FAIL vs 1.0.575: 5 broken, 10 friction, 8 slower**

- Broken: 16.6 s loading capture window · loading samples at least 12.3 s apart on "open lenders"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.6 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft"
- Broken: 18.2 s loading capture window · loading samples at least 16.0 s apart on "open mortgage filter draft again"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 13.3 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: Layout moved 2 times after content showed on "restore home loans rates"
- Slower: Dropped frames 57% to 75% on "scroll open eligibility and constraints"
- Slower: "scroll lenders" content 0.9 s to 3.3 s
- Slower: "open savings published catalogue from rates" content 3.3 s to 10.1 s
- Slower: "open term deposits" content 3.0 s to 5.0 s
- Slower: "start filter rollback" content 0.0 s to 4.0 s
- Slower: "verify saved rate after restart" content 3.4 s to 8.8 s
- Slower: "dismiss update before saved product" content 0.0 s to 2.1 s
- Slower: "open a priced matching account" content 2.9 s to 7.4 s

**Initial Rates readiness:** 60.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 31.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #113 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #127 /node: 20.1 s loading capture window · loading samples at least 18.0 s apart

**Crawl destination verification:** 7 verified, 2 unverified

- #113 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 166 steps | crashes 0 | step failures 3 | settle timeouts 7 | steps with JS/native errors 22
Baseline 1.0.575
**Audit live: outcome unverified | runner: result export not found | 1179 s | audit log not uploaded | debug log 6078628 bytes read from host https://paste.c-net.org/5352253e-915d-075f-19fe-196b4fd0b995**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16739 | -2771 | 230/319 | 85 | 495 | 1 errors; start 2674ms |
| 2 | open Rates from Market | 27815 | +21522 | 630/843 | 89 | 538 |  |
| 3 | open product | 54 | +8 | 16/26 | 65 | 571 | boot js-start 909265, layout-mounted 909796, cache-read 910080, hydrated 910265, splash-hide 910265, manifest 911297, resolved 911350, core-fetched 919536, core-saved 920759, browse-ready 920810, market-core 920926, details-start 925807, rows-prepared 935704, search-index-idle 935704, detail-filters-idle 935704, leading-requested 935704, last-intent 935704, last-pricing 936285, leading-scoped 964759, leading-page 964759, pricing-ready 966747, last-rows 966747, rates-ready 969265, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 81, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 28941, filter-runs 2, filter-rows 37409, filter-yields 32, filter-ms 1759, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 591 |
| 4 | scroll product | 833 | +17 | 33/51 | 77 | 568 |  |
| 5 | scroll open fees and features | 785 | +35 | 35/50 | 69 | 600 |  |
| 6 | scroll open eligibility and constraints | 3374 | +2622 | 45/60 | 85 | 660 |  |
| 7 | scroll product sources | 858 | +70 | 26/40 | 89 | 671 |  |
| 8 | scroll past attributes to history | 762 | +24 | 31/42 | 89 | 677 |  |
| 9 | back to rates | 55 | +12 | 15/22 | 77 | 779 |  |
| 10 | scroll rates 1 | 7719 | +6961 | 178/234 | 89 | 842 |  |
| 11 | scroll rates 2 | 831 | +76 | 35/51 | 81 | 935 |  |
| 12 | scroll rates back | 727 | +31 |  |  | 645 |  |
| 13 | restore rates list after scrolls | 20 | 0 | 18/24 | 85 | 709 |  |
| 14 | open lenders | 21819 | +21770 | 26/28 | 250 | 796 | no settle |
| 15 | scroll lenders | 954 | +64 | 22/23 | 150 | 808 |  |
| 16 | back from lenders | 46 | +4 | 6/8 | 133 | 818 |  |
| 17 | switch to savings and see a priced account | 3335 | +3280 | 46/65 | 85 | 794 |  |
| 18 | open savings published catalogue from rates | 6793 | +6731 | 25/34 | 117 | 796 |  |
| 19 | back from savings catalogue | 41 | -7 | 19/27 | 133 | 802 |  |
| 20 | switch to term deposits and see a priced offer | 3924 | +3863 | 101/133 | 81 | 834 |  |
| 21 | open td published catalogue from rates | 92 | +42 | 25/36 | 97 | 825 |  |
| 22 | back from td catalogue | 48 | +3 | 21/28 | 109 | 859 |  |
| 23 | switch to home loans | 46 | -2339 | 5/8 | 150 | 904 |  |
| 24 | open filters | 45 | -5 | 29/31 | 150 | 880 |  |
| 25 | close filters | 43 | -6 | 9/9 | 250 | 855 |  |
| 26 | open market from rates changes | 55 | -9 | 33/48 | 89 | 862 |  |
| 27 | return to rates after changes | 46 | +1 | 19/24 | 109 | 870 |  |
| 28 | open market | 46 | -1 | 25/34 | 89 | 874 |  |
| 29 | open bank behaviour | 46 | -11 | 24/33 | 150 | 882 |  |
| 30 | compare responses to cuts | 60 | +12 | 6/14 | 53 | 879 |  |
| 31 | return from bank behaviour | 45 | -6 | 20/30 | 81 | 878 |  |
| 32 | open bank response fact sheet | 45 | -15 | 44/60 | 73 | 882 |  |
| 33 | verify and dismiss native bank response share | 17 | +1 | 13/21 | 150 | 886 |  |
| 34 | return from bank response fact sheet | 45 | -1 | 13/23 | 69 | 882 |  |
| 35 | open rba | 5368 | +2536 | 120/140 | 65 | 899 |  |
| 36 | scroll rba | 792 | -44 | 31/51 | 69 | 891 |  |
| 37 | back from rba | 53 | +8 | 10/19 | 85 | 894 |  |
| 38 | collapse market movers before sharing | 75 | +1 | 8/14 | 61 | 890 |  |
| 39 | open customer benefit ranks | 86 | +27 | 11/16 | 65 | 893 |  |
| 40 | collapse customer benefit before sharing | 74 | +25 | 10/14 | 65 | 891 |  |
| 41 | verify and dismiss native Market changes share | 17 | -3 | 34/54 | 89 | 894 |  |
| 42 | scroll market | 742 | -63 | 28/44 | 81 | 892 |  |
| 43 | open saved | 53 | +6 | 20/29 | 101 | 894 |  |
| 44 | open saved bonus planner | 59 | -23 | 8/11 | 65 | 893 |  |
| 45 | inspect savings switch costs | 44 | -80 | 10/12 | 65 | 894 |  |
| 46 | collapse savings switch costs | 50 | -62 | 10/13 | 65 | 894 |  |
| 47 | return to rates | 58 | +8 | 21/24 | 150 | 909 |  |
| 48 | verify Income Plus rate history | 75 | -35 | 21/28 | 300 | 407 | 1 errors |
| 49 | start category switch | 79 | -9 | 179/239 | 85 | 410 |  |
| 50 | open term deposits | 8964 | +2693 | 258/340 | 89 | 451 | boot js-start 1447953, layout-mounted 1448560, hydrated 1449862, splash-hide 1449862, cache-read 1451602, core-ready 1451629, manifest 1455304, resolved 1455334, rows-prepared 1460481, search-index-idle 1460481, detail-filters-idle 1460481, leading-requested 1460481, last-intent 1460481, last-pricing 1462265, pricing-ready 1476488, last-rows 1476488, rates-ready 1484697, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6333, filter-yields 8, pricing-scope-ms 13761, filter-ms 3844, sort-runs 1, sort-rows 3186, sort-yields 7, sort-ms 3536 |
| 51 | verify term deposit rates | 804 | +17 | 18/26 | 77 | 455 |  |
| 52 | inspect term deposit quote | 51 | -2331 | 21/28 | 73 | 469 |  |
| 53 | return from term deposit quote | 42 | -9 | 15/20 | 117 | 473 |  |
| 54 | restore home loans | 23185 | +19111 | 530/720 | 85 | 500 | no settle; 1 UI dump failures |
| 55 | start search from rates | 25 | +9 | 22/34 | 85 | 544 |  |
| 56 | open savings search | 4304 | +4253 | 143/186 | 85 | 554 |  |
| 57 | inspect savings quote | 43 | -12 | 18/28 | 73 | 556 |  |
| 58 | return from savings quote | 48 | -6 | 16/22 | 81 | 555 |  |
| 59 | search Macquarie | 157 | +33 | 141/172 | 113 | 571 |  |
| 60 | verify Macquarie result | 19 | -1 | 12/16 | 18 | 565 | 1 errors |
| 61 | clear query and restore results | 2840 | +2791 | 83/107 | 85 | 503 |  |
| 62 | return from savings search | 17681 | +17627 | 97/129 | 81 | 608 |  |
| 63 | start filter rollback | 10079 | +10061 | 29/38 | 53 | 651 | 29 errors |
| 64 | open mortgage filter draft | 22347 | +22288 | 19/21 | 350 | 652 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 20450 |  | 6/6 | 48 | 665 | no settle |
| 66 | close leftover temporary filters | 4951 |  |  |  |  |  |
| 67 | start save from rates | 19 | +1 | 13/17 | 125 | 711 |  |
| 68 | open unsaved rate | 62 | +6 | 18/27 | 85 | 699 |  |
| 69 | save a rate | 56 | +3 | 21/27 | 250 | 693 |  |
| 70 | keep alerts off | 43 | -7 | 5/5 | 150 | 693 |  |
| 71 | leave saved product | 48 | -9 | 13/20 | 105 | 710 |  |
| 72 | restart with a saved rate | 12452 | +1616 | 153/218 | 101 | 299 | 1 errors; start 3002ms |
| 73 | verify saved rate after restart | 4656 | +4606 | 29/42 | 129 | 326 |  |
| 74 | dismiss update before saved product | 42 | +25 | 3/3 | 101 | 318 |  |
| 75 | open product from saved rates | 47 | -10 | 17/27 | 93 | 700 |  |
| 76 | remove saved rate | 50 | +2 | 7/12 | 81 | 688 |  |
| 77 | leave removed product | 42 | -6882 | 17/22 | 81 | 688 |  |
| 78 | follow browse rates recovery | 23091 | +18148 | 538/693 | 89 | 700 | no settle; 1 UI dump failures |
| 79 | start compare from rates | 25 | +5 | 70/103 | 85 | 734 | boot js-start 1759876, layout-mounted 1760634, hydrated 1760917, splash-hide 1760917, cache-read 1766646, core-ready 1766694, market-core 1766871, manifest 1769104, resolved 1769128, post-refresh-wait 1770619, rows-prepared 1824357, search-index-idle 1824357, detail-filters-idle 1824357, leading-requested 1824357, last-intent 1824357, last-pricing 1825646, leading-scoped 1856016, leading-page 1856016, pricing-ready 1858048, last-rows 1858048, rates-ready 1860667, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 86, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 31522, filter-runs 2, filter-rows 37409, filter-yields 33, filter-ms 1917, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 518 |
| 80 | enter selection mode | 47 | +7 | 11/14 | 61 | 736 |  |
| 81 | select first comparison rate | 42 | -2433 | 12/15 | 57 | 741 |  |
| 82 | select second comparison rate | 51 | +8 | 10/14 | 61 | 746 |  |
| 83 | open two-rate comparison | 44 | -2 | 22/33 | 101 | 759 |  |
| 84 | return from two-rate comparison | 40 | -7 | 24/29 | 89 | 760 |  |
| 85 | open savings profile | 26 | +9 | 16/24 | 73 | 766 |  |
| 86 | open savings features | 47 | -30 | 22/26 | 200 | 768 |  |
| 87 | require Card access | 54 | -30 | 12/15 | 101 | 649 |  |
| 88 | require PayID | 78 | -6590 | 12/15 | 97 | 740 |  |
| 89 | require Unlimited transactions | 8851 | -2395 | 11/14 | 85 | 772 |  |
| 90 | require Bill payment | 8924 | -2410 | 12/14 | 81 | 619 |  |
| 91 | save four savings features | 8877 | -2324 | 11/13 | 109 | 635 |  |
| 92 | open savings rate kinds | 55 | +6 | 24/24 | 150 | 613 |  |
| 93 | choose ongoing savings | 48 | -39 | 18/20 | 113 | 616 |  |
| 94 | reconcile saved savings matches | 19 | +3 | 55/75 | 81 | 630 |  |
| 95 | narrow saved accounts to an empty search | 9007 | +2243 | 78/95 | 89 | 714 | 1 errors |
| 96 | reset empty savings view | 47 | -10 | 16/23 | 77 | 736 |  |
| 97 | open a priced matching account | 4650 | +4601 | 26/41 | 73 | 742 |  |
| 98 | restore audit profile | 21 | +5 | 15/25 | 57 | 762 |  |
| 99 | clear audit requirements | 49 | +7 | 34/57 | 69 | 751 |  |
| 100 | leave savings profile | 47 | -11112 | 14/22 | 69 | 764 |  |
| 101 | restore home loans rates | 17235 | +17139 | 301/403 | 89 | 622 | 1 errors; boot js-start 2071158, layout-mounted 2071800, hydrated 2072790, splash-hide 2072790, cache-read 2077298, core-ready 2077662, rows-prepared 2079372, search-index-idle 2079372, detail-filters-idle 2079372, leading-requested 2079372, last-pricing 2079372, manifest 2081965, resolved 2082253, leading-scoped 2084675, leading-page 2084675, pricing-ready 2085518, last-rows 2085518, rates-ready 2090033, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 83, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7594, filter-runs 2, filter-rows 25322, filter-yields 5, filter-cancels 1, filter-ms 952, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 158 |
| 102 | cold start | 4738 | +79 | 38/52 | 200 | 323 | 1 errors; start 1680ms |
| 103 | /browse | 23 | +3 | 17/24 | 150 | 702 | boot js-start 2096679, layout-mounted 2096884, hydrated 2097002, splash-hide 2097002, cache-read 2099255, core-ready 2099272, market-core 2099387, manifest 2101341, resolved 2101381, post-refresh-wait 2103103, rows-prepared 2114833, search-index-idle 2114833, detail-filters-idle 2114833, leading-requested 2114833, last-intent 2114833, last-pricing 2115264, leading-scoped 2116302, leading-page 2116302, pricing-ready 2116883, last-rows 2116883, rates-ready 2117560, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1331, filter-runs 2, filter-rows 37409, filter-yields 34, filter-ms 221, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 58 |
| 104 | /watchlist | 27 | +10 | 13/18 | 73 | 708 |  |
| 105 | /market | 33 | -2180 | 12/14 | 81 | 729 |  |
| 106 | /tools | 2624 | -145 | 19/25 | 400 | 256 | 1 errors |
| 107 | /trends | 16 | +1 | 21/31 | 150 | 261 |  |
| 108 | /search | 34 | +7 | 27/35 | 150 | 676 | boot js-start 2141719, layout-mounted 2141910, hydrated 2142160, splash-hide 2142160, cache-read 2144341, core-ready 2144361, rows-prepared 2144709, search-index-idle 2144709, detail-filters-idle 2144709, last-intent 2144709, manifest 2148004, resolved 2148054, post-refresh-wait 2148773, leading-requested 2169547, last-pricing 2169892, leading-scoped 2171635, leading-page 2171635, pricing-ready 2172416, last-rows 2172416, rates-ready 2172749, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1714, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37409, filter-yields 9, filter-ms 178, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 39 |
| 109 | /banks | 25 | +6 | 32/38 | 113 | 687 |  |
| 110 | /bank-behaviour | 19 | +3 | 26/32 | 113 | 687 |  |
| 111 | /bank-rates | 5333 | +5298 | 23/31 | 61 | 697 |  |
| 112 | /categories | 18 | -2 | 32/42 | 97 | 715 |  |
| 113 | /catalogue | 22357 | +22341 | 33/42 | 97 | 726 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 114 | /compare | 22 | -2299 | 14/18 | 125 | 749 |  |
| 115 | /matches | 2292 | +2274 | 46/60 | 89 | 708 |  |
| 116 | /calculator | 23 | -164 | 8/12 | 65 | 771 |  |
| 117 | /projections | 8355 | +321 | 20/24 | 500 | 251 | 1 errors |
| 118 | /profile | 16 | 0 | 13/22 | 150 | 263 |  |
| 119 | /research | 4528 | +2257 | 20/28 | 81 | 327 |  |
| 120 | /rba | 18 | +4 | 16/23 | 117 | 344 |  |
| 121 | /rba-response | 18 | +3 | 22/35 | 77 | 351 |  |
| 122 | /settings | 17 | 0 | 26/40 | 77 | 365 |  |
| 123 | /about | 16 | -2 | 13/18 | 85 | 371 |  |
| 124 | /terms | 16 | -2 | 17/22 | 69 | 368 |  |
| 125 | /privacy | 19 | +1 |  |  | 375 |  |
| 126 | /third-party-notices | 17 | +1 | 13/21 | 73 | 369 |  |
| 127 | /node | 22348 | +20073 | 18/28 | 150 | 706 | no settle; Crawl destination not verified: Rates |
| 128 | /passthrough | 23 | 0 | 32/42 | 109 | 718 |  |
| 129 | /calculation-receipt | 30 | +11 | 12/23 | 69 | 707 |  |
| 130 | /rate-receipt | 19 | +2 | 8/12 | 65 | 744 |  |
| 131 | warm resume | 373 | +47 | 3/4 | 97 | 716 |  |
| 132 | cold relaunch | 6802 | +2071 | 34/45 | 300 | 277 | 1 errors; start 1618ms |
| 133 | about | 2249 | +2231 | 13/22 | 65 | 328 |  |
| 134 | audit screen | 42 | +3 | 112/206 | 69 | 316 |  |
| 135 | audit 0 min | 0 | 0 | 28/33 | 57 | 810 |  |
| 136 | audit 1 min | 0 |  | 279/301 | 113 | 878 | 80 errors |
| 137 | audit 3 min | 0 |  | 1118/1273 | 113 | 1127 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 345/383 | 121 | 1228 | 80 errors |
| 139 | audit 6 min | 0 |  | 742/848 | 113 | 1239 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 367/432 | 117 | 1336 | 80 errors |
| 141 | audit 9 min | 0 | 0 | 992/1126 | 117 | 1498 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 57/59 | 105 | 1269 | 38 errors |
| 143 | audit 11 min | 0 |  | 852/974 | 113 | 1414 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 91/104 | 89 | 1421 | 38 errors |
| 145 | audit 13 min | 0 | 0 | 338/389 | 109 | 1362 | 80 errors |
| 146 | audit 14 min | 0 |  | 823/939 | 117 | 1491 | 80 errors |
| 147 | audit 15 min | 0 | 0 | 141/178 | 40 | 1513 |  |
| 148 | audit 17 min | 0 |  | 113/141 | 48 | 1338 |  |
| 149 | audit 18 min | 0 |  | 61/88 | 93 | 1511 |  |
| 150 | audit 19 min | 0 |  | 161/293 | 65 | 1522 |  |
| 151 | audit finished | 0 | 0 | 68/132 | 57 | 1525 | no uploaded log URL (result export not found) |
| 152 | audit result 1 | 0 | 0 | 151/243 | 73 | 1530 |  |
| 153 | audit result 2 | 0 | 0 | 13/26 | 65 | 1527 |  |
| 154 | audit result 3 | 0 | 0 | 13/25 | 53 | 1527 |  |
| 155 | audit result 4 | 0 | 0 | 34/52 | 65 | 1526 |  |
| 156 | audit result 5 | 0 | 0 | 32/51 | 77 | 1529 |  |
| 157 | audit result 6 | 0 | 0 | 35/53 | 69 | 1530 |  |
| 158 | audit result 7 | 0 | 0 | 15/25 | 69 | 1527 |  |
| 159 | audit result 8 | 0 | 0 | 14/27 | 61 | 1531 |  |
| 160 | audit result 9 | 0 | 0 | 14/25 | 65 | 1530 |  |
| 161 | audit result 10 | 0 | 0 | 14/23 | 61 | 1532 |  |
| 162 | audit result 11 | 0 | 0 | 15/25 | 65 | 1533 |  |
| 163 | audit result 12 | 0 | 0 | 16/26 | 53 | 1531 |  |
| 164 | about for debug log | 17 | 0 | 35/54 | 73 | 1341 |  |
| 165 | debug log screen | 19 | -4 | 121/216 | 65 | 1340 |  |
| 166 | debug log uploaded | 0 | 0 | 25/31 | 117 | 1585 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21957): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6606 for commandId: blur
```

## Errors

### 1 open app
```
12-19 07:11:54.972 E/australianrates(15942): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 07:20:53.460 E/australianrates(21957): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 07:23:23.662 E/FrameTracker(21957): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	... 19 more
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at B3.h.doFrame(SourceFile:1)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.os.Looper.loop(Looper.java:294)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 07:24:06.598 E/unknown:MountItemDispatcher(21957): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-19 07:26:05.264 E/australianrates(25245): Not starting debugger since process cannot load the jdwp agent.
```

### 95 narrow saved accounts to an empty search
```
12-19 07:30:23.741 E/FrameTracker(25245): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 restore home loans rates
```
12-19 07:31:16.569 E/australianrates(28969): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
12-19 07:31:43.200 E/australianrates(29277): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
12-19 07:32:28.033 E/australianrates(29883): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
12-19 07:34:59.220 E/australianrates(31664): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
12-19 07:38:28.256 E/australianrates( 2705): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
12-19 07:39:54.686 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":16597,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":269.2,"liveStage:revision:verified:ms":67.5,"liveStage:Core asset:downloaded:ms":326,"liveStage:Core asset:hash-verified:ms":5.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":448.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":259.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":693.9,"liveStage:Details asset:downloaded:ms":3495.8,"liveStage:Details asset:hash-verified:ms":48.3,"liveStage:Details asset:native-inflated-and-tex…
12-19 07:39:54.689 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:39:54.689 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:39:54.689 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:39:54.689 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:39:54.689 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:39:54.689 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:39:54.689 E/unknown:ReactNative( 2705): _next@1:598254
```

### 137 audit 3 min
```
12-19 07:41:05.262 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"journey-rates-mortgage-cold","label":"Rates: Home loans (cold)","kind":"journey","status":"fail","durationMs":11008.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":8958.2,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":8958.2,"firstReadyFrameObserved":false,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimitMs":10000,"destinationReadinessMs":8958.2,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeEr…
12-19 07:41:05.263 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:41:05.263 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:41:05.263 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:41:05.263 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:41:05.263 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:41:05.263 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:41:05.263 E/unknown:ReactNative( 2705): _next@1:598254
```

### 138 audit 4 min
```
12-19 07:43:21.957 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-first-pass.route.rates.search.compare.page.1","label":"route.rates: search.compare.page.1 (first-pass)","kind":"journey","status":"fail","durationMs":1583.6,"metrics":{"journeyId":"route.rates.search.compare.page.1","journeyLabel":"route.rates: search.compare.page.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.1","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-47","renderRevisionAfter":"state-50","actionResultEvidence":"{\"selectionToken\":\"5#SWSbank|I3_TD_9Months|TERM_DEPOSITS|9 Month Term Deposit\",\"resultIndex\":4898,\"pageSize\":20,\"pageBefore\":254,\"requestedPage\":245,\…
12-19 07:43:21.958 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:43:21.958 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:43:21.958 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:43:21.958 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:43:21.958 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:43:21.958 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:43:21.958 E/unknown:ReactNative( 2705): _next@1:598254
```

### 139 audit 6 min
```
12-19 07:44:29.873 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-first-pass.route.market.market.rba.open","label":"route.market: market.rba.open (first-pass)","kind":"journey","status":"fail","durationMs":2465.4,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-1","actionMs":829.7,"preActionWaitMs":480,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalIn…
12-19 07:44:29.874 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:44:29.874 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:44:29.874 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:44:29.874 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:44:29.874 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:44:29.874 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:44:29.874 E/unknown:ReactNative( 2705): _next@1:598254
```

### 140 audit 7 min
```
12-19 07:45:47.474 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1450.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore…
12-19 07:45:47.476 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:45:47.476 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:45:47.476 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:45:47.476 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:45:47.476 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:45:47.476 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:45:47.476 E/unknown:ReactNative( 2705): _next@1:598254
```

### 141 audit 9 min
```
12-19 07:46:49.457 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1533.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/product/The%20Mac%7…
12-19 07:46:49.458 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:46:49.458 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:46:49.458 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:46:49.458 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:46:49.458 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:46:49.458 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:46:49.458 E/unknown:ReactNative( 2705): _next@1:598254
```

### 142 audit 10 min
```
12-19 07:49:01.822 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10091.7,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":258.2,"preActionWaitMs":7.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-19 07:49:01.823 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:49:01.823 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:49:01.823 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:49:01.823 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:49:01.823 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:49:01.823 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:49:01.823 E/unknown:ReactNative( 2705): _next@1:598254
```

### 143 audit 11 min
```
12-19 07:49:22.861 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10010.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-4","renderRevisionAfter":"state-6","actionMs":96.7,"preActionWaitMs":667,"preActionQuietWindowReused":false,"preActionQ…
12-19 07:49:22.863 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:49:22.863 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:49:22.863 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:49:22.863 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:49:22.863 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:49:22.863 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:49:22.863 E/unknown:ReactNative( 2705): _next@1:598254
```

### 144 audit 12 min
```
12-19 07:50:58.069 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-repeat.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2295.7,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Great%20Southern%20Bank","expectedPath":"/bank/Great%20Southern%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"Great Southern Bank|2000-2600|TRANS_AND_SAVINGS_ACCOUNTS|Everyday 50+ Account:1:settled:history-deferred","renderRevisionAfter":"Great Southern Bank|2000-2600|TRANS_AND_…
12-19 07:50:58.071 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:50:58.071 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:50:58.071 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:50:58.071 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:50:58.071 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:50:58.071 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:50:58.071 E/unknown:ReactNative( 2705): _next@1:598254
```

### 145 audit 13 min
```
12-19 07:51:17.840 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1377.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12…
12-19 07:51:17.842 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:51:17.842 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:51:17.842 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:51:17.842 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:51:17.842 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:51:17.842 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:51:17.842 E/unknown:ReactNative( 2705): _next@1:598254
```

### 146 audit 14 min
```
12-19 07:52:19.256 E/ReactNativeJS( 2705): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu3wocz-9f63916ce7b60a3c","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1583.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedPath":"/product/The%20Mac%7CI16_MINIMAC%7CTERM_DEPOSITS%7CMINI%20MAC%20TERM%20DEPOSIT","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/product/The%20Mac%7CI16_MINIMAC…
12-19 07:52:19.257 E/unknown:ReactNative( 2705): ?anon_0_@1:3956718
12-19 07:52:19.257 E/unknown:ReactNative( 2705): ?anon_0_@1:3962523
12-19 07:52:19.257 E/unknown:ReactNative( 2705): SyntheticError@1:166251
12-19 07:52:19.257 E/unknown:ReactNative( 2705): Wrapper@1:166766
12-19 07:52:19.257 E/unknown:ReactNative( 2705): _callSuper@1:151630
12-19 07:52:19.257 E/unknown:ReactNative( 2705): _construct@1:167114
12-19 07:52:19.257 E/unknown:ReactNative( 2705): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 6 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: date only match 62, ambiguous identity 2
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 335, bank response unavailable 4
CDR values within rate type and published term: value present 5138, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 331, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

