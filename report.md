# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 11 friction, 4 slower**

- Broken: 15.5 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "clear query and restore results"
- Friction: No reaction for at least 6.7 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 8.9 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: "open bank response fact sheet" content 3.2 s to 4.9 s
- Slower: Dropped frames 50% to 75% on "scroll rba"
- Slower: "start category switch" content 0.1 s to 2.7 s
- Slower: "reset empty savings view" content 3.0 s to 7.6 s

**Initial Rates readiness:** 40.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #116 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #130 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 166 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.598
**Audit live: outcome failed | 1009 s | audit log 854514 bytes (audit-log.txt) https://paste.c-net.org/b8e2d2e3-dd77-dfe6-ad9d-9ca01a5c5d04 | debug log 5827733 bytes read from host https://paste.c-net.org/49fba208-b18f-6846-3311-48372a59abcc**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15748 | +849 | 256/345 | 89 | 478 | 1 errors; start 2726ms |
| 2 | open Rates from Market | 6830 | -25453 | 157/222 | 85 | 517 |  |
| 3 | open product | 40 | -14 | 16/28 | 101 | 549 | boot js-start 1066709, layout-mounted 1067214, cache-read 1067285, hydrated 1067380, splash-hide 1067380, manifest 1068644, resolved 1068685, core-fetched 1077168, core-saved 1078148, browse-ready 1078249, market-core 1078475, details-start 1083286, rows-prepared 1093266, search-index-idle 1093266, detail-filters-idle 1093266, leading-requested 1093266, last-intent 1093266, last-pricing 1093633, leading-scoped 1100934, leading-page 1100934, pricing-ready 1105033, last-rows 1105033, rates-ready 1107102, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10312, filter-runs 2, filter-rows 36294, filter-yields 27, filter-ms 1496, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 408 |
| 4 | scroll product | 737 | -49 | 11/24 | 53 | 546 |  |
| 5 | scroll open fees and features | 759 | -9 | 33/52 | 73 | 578 |  |
| 6 | scroll open eligibility and constraints | 5672 | +2371 | 46/77 | 69 | 642 |  |
| 7 | scroll product sources | 714 | +6 | 34/50 | 81 | 656 |  |
| 8 | scroll past attributes to history | 724 | -100 | 21/32 | 133 | 658 |  |
| 9 | back to rates | 52 | +7 | 18/22 | 81 | 742 |  |
| 10 | scroll rates 1 | 801 | +46 | 81/107 | 81 | 810 |  |
| 11 | scroll rates 2 | 830 | +48 | 25/38 | 85 | 592 |  |
| 12 | scroll rates back | 708 | -1 |  |  | 602 |  |
| 13 | restore rates list after scrolls | 22 | -5 | 14/23 | 73 | 727 |  |
| 14 | open lenders | 12786 | +2949 | 28/30 | 250 | 760 |  |
| 15 | scroll lenders | 713 | -147 | 15/19 | 150 | 771 |  |
| 16 | back from lenders | 45 | -2 | 3/4 | 150 | 776 |  |
| 17 | switch to savings and see a priced account | 82 | +10 | 55/79 | 77 | 740 |  |
| 18 | open savings published catalogue from rates | 6812 | +70 | 22/34 | 117 | 746 |  |
| 19 | back from savings catalogue | 45 | +5 | 24/31 | 101 | 765 |  |
| 20 | switch to term deposits and see a priced offer | 3911 | +614 | 84/118 | 81 | 809 |  |
| 21 | open td published catalogue from rates | 46 | +2 | 25/37 | 97 | 790 |  |
| 22 | back from td catalogue | 52 | +12 | 24/30 | 109 | 825 |  |
| 23 | switch to home loans | 42 | -19 | 7/10 | 150 | 880 |  |
| 24 | open filters | 43 | -25 | 22/27 | 125 | 842 |  |
| 25 | close filters | 42 | -24 | 7/8 | 250 | 849 |  |
| 26 | open market from rates changes | 48 | -11 | 33/53 | 77 | 854 |  |
| 27 | return to rates after changes | 45 | +6 | 21/28 | 85 | 866 |  |
| 28 | open market | 57 | +9 | 23/32 | 89 | 869 |  |
| 29 | open bank behaviour | 57 | -2 | 22/31 | 109 | 826 |  |
| 30 | compare responses to cuts | 63 | +5 | 9/15 | 69 | 822 |  |
| 31 | return from bank behaviour | 42 | -5 | 22/30 | 97 | 822 |  |
| 32 | open bank response fact sheet | 2718 | +2602 | 58/79 | 77 | 825 |  |
| 33 | verify and dismiss native bank response share | 15 | -2 | 11/13 | 200 | 826 |  |
| 34 | return from bank response fact sheet | 41 | +1 | 11/23 | 81 | 826 |  |
| 35 | open rba | 2658 | +64 | 86/106 | 57 | 838 |  |
| 36 | scroll rba | 747 | +22 | 38/51 | 69 | 831 |  |
| 37 | back from rba | 42 | -5 | 11/18 | 77 | 834 |  |
| 38 | collapse market movers before sharing | 52 | -13 | 9/14 | 65 | 831 |  |
| 39 | open customer benefit ranks | 40 | -32 | 10/12 | 117 | 833 |  |
| 40 | collapse customer benefit before sharing | 49 | 0 | 9/12 | 69 | 831 |  |
| 41 | verify and dismiss native Market changes share | 17 | +1 | 24/37 | 133 | 834 |  |
| 42 | scroll market | 704 | -75 | 12/24 | 77 | 832 |  |
| 43 | open saved | 45 | +4 | 24/37 | 85 | 834 |  |
| 44 | open saved bonus planner | 42 | -5 | 7/13 | 73 | 833 |  |
| 45 | inspect savings switch costs | 42 | -11 | 8/11 | 65 | 834 |  |
| 46 | collapse savings switch costs | 43 | 0 | 7/14 | 53 | 834 |  |
| 47 | return to rates | 45 | -7 | 21/25 | 109 | 849 |  |
| 48 | verify Income Plus rate history | 38 | -2783 | 21/31 | 300 | 532 | 1 errors |
| 49 | start category switch | 79 | -44 | 110/151 | 85 | 561 |  |
| 50 | open term deposits | 15508 | +11242 | 361/481 | 85 | 610 | boot js-start 1570040, layout-mounted 1570643, hydrated 1571967, splash-hide 1571967, cache-read 1573990, core-ready 1574015, manifest 1577686, resolved 1577714, rows-prepared 1582874, search-index-idle 1582874, detail-filters-idle 1582874, leading-requested 1582874, last-intent 1582874, last-pricing 1583853, leading-scoped 1588041, leading-page 1588041, pricing-ready 1589590, last-rows 1589590, rates-ready 1590374, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4438, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 500, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 118 |
| 51 | verify term deposit rates | 843 | -4 | 19/21 | 125 | 607 |  |
| 52 | inspect term deposit quote | 53 | +1 | 21/30 | 85 | 618 |  |
| 53 | return from term deposit quote | 46 | +4 | 16/19 | 85 | 623 |  |
| 54 | restore home loans | 41 | -23057 | 21/26 | 89 | 666 |  |
| 55 | start search from rates | 18 | 0 | 20/29 | 69 | 578 |  |
| 56 | open savings search | 3860 | -2648 | 87/116 | 81 | 543 |  |
| 57 | inspect savings quote | 50 | 0 | 22/30 | 81 | 542 |  |
| 58 | return from savings quote | 44 | -5 | 16/22 | 77 | 543 |  |
| 59 | search Macquarie | 127 | +89 | 155/193 | 113 | 559 |  |
| 60 | verify Macquarie result | 4552 | -11 | 45/56 | 85 | 473 | 1 errors |
| 61 | clear query and restore results | 6796 | -8017 | 52/69 | 69 | 532 |  |
| 62 | return from savings search | 3540 | +182 | 60/81 | 81 | 606 |  |
| 63 | start filter rollback | 18 | +1 | 16/28 | 69 | 656 | 29 errors |
| 64 | open mortgage filter draft | 22368 | +12 | 20/24 | 350 | 635 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 11430 | -9300 | 5/6 | 48 | 656 |  |
| 66 | select fixed in draft | 48 |  | 9/9 | 200 | 661 |  |
| 67 | discard unsaved filter draft | 51 |  | 7/9 | 150 | 670 |  |
| 68 | verify fixed was not applied | 44 |  | 21/24 | 200 | 677 |  |
| 69 | close verified filter draft | 40 |  | 7/9 | 300 | 643 |  |
| 70 | start save from rates | 21 | +2 | 1/1 | 16 | 648 |  |
| 71 | open unsaved rate | 59 | -2 | 20/28 | 101 | 663 |  |
| 72 | save a rate | 44 | -18 | 27/32 | 250 | 655 |  |
| 73 | keep alerts off | 46 | -3 | 6/6 | 150 | 655 |  |
| 74 | leave saved product | 50 | +9 | 14/19 | 97 | 672 |  |
| 75 | restart with a saved rate | 12489 | +2198 | 157/217 | 93 | 344 | 1 errors; start 3116ms |
| 76 | verify saved rate after restart | 4543 | +41 | 29/40 | 150 | 328 |  |
| 77 | dismiss update before saved product | 15 | -2 |  |  | 322 |  |
| 78 | open product from saved rates | 48 | +5 | 15/25 | 97 | 646 |  |
| 79 | remove saved rate | 56 | +6 | 7/12 | 65 | 649 |  |
| 80 | leave removed product | 41 | -3 | 12/18 | 93 | 648 |  |
| 81 | follow browse rates recovery | 8206 | -15187 | 205/272 | 85 | 669 |  |
| 82 | start compare from rates | 23 | -7008 | 18/26 | 93 | 699 | boot js-start 1856866, layout-mounted 1857687, hydrated 1858000, splash-hide 1858000, cache-read 1863742, core-ready 1863776, market-core 1863989, manifest 1866308, resolved 1866350, post-refresh-wait 1867200, rows-prepared 1928760, search-index-idle 1928760, detail-filters-idle 1928760, leading-requested 1928760, last-intent 1928760, last-pricing 1930447, leading-scoped 1937930, leading-page 1937930, pricing-ready 1941728, last-rows 1941728, rates-ready 1943879, pricing-starts 1, pricing-cand-ms 3, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9924, filter-runs 2, filter-rows 36294, filter-yields 27, filter-ms 1556, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 407 |
| 83 | enter selection mode | 43 | -2 | 7/14 | 38 | 695 |  |
| 84 | select first comparison rate | 40 | -1 | 12/16 | 65 | 699 |  |
| 85 | select second comparison rate | 50 | -11 | 13/16 | 57 | 705 |  |
| 86 | open two-rate comparison | 53 | +9 | 20/29 | 200 | 716 |  |
| 87 | return from two-rate comparison | 46 | +6 | 21/28 | 89 | 719 |  |
| 88 | open savings profile | 16 | -6 | 16/23 | 77 | 727 |  |
| 89 | open savings features | 39 | -8821 | 23/24 | 150 | 639 |  |
| 90 | require Card access | 48 | -6 | 12/15 | 97 | 662 |  |
| 91 | require PayID | 11183 | +2167 | 14/15 | 101 | 743 |  |
| 92 | require Unlimited transactions | 9040 | +127 | 13/15 | 105 | 603 |  |
| 93 | require Bill payment | 8845 | -28 | 10/14 | 97 | 601 |  |
| 94 | save four savings features | 8796 | -154 | 12/14 | 109 | 706 |  |
| 95 | open savings rate kinds | 44 | +4 | 19/21 | 200 | 686 |  |
| 96 | choose ongoing savings | 45 | +3 | 26/27 | 109 | 697 |  |
| 97 | reconcile saved savings matches | 15 | -6676 | 51/72 | 81 | 727 |  |
| 98 | narrow saved accounts to an empty search | 9142 | +4533 | 71/86 | 150 | 727 | 1 errors |
| 99 | reset empty savings view | 4563 | +4515 | 24/30 | 73 | 715 |  |
| 100 | open a priced matching account | 42 | -9 | 23/33 | 77 | 730 |  |
| 101 | restore audit profile | 15 | 0 | 14/25 | 69 | 726 |  |
| 102 | clear audit requirements | 44 | -1 | 31/56 | 65 | 727 |  |
| 103 | leave savings profile | 11065 | -78 | 14/23 | 65 | 744 |  |
| 104 | restore home loans rates | 89 | -3699 | 89/122 | 81 | 752 |  |
| 105 | cold start | 6811 | +1726 | 35/48 | 250 | 332 | 1 errors; start 1502ms |
| 106 | /browse | 36 | -3288 | 20/25 | 77 | 666 | boot js-start 2177417, layout-mounted 2177657, hydrated 2177702, splash-hide 2177702, cache-read 2180073, core-ready 2180090, market-core 2180140, manifest 2182245, resolved 2182269, post-refresh-wait 2182852, rows-prepared 2195187, search-index-idle 2195187, detail-filters-idle 2195187, leading-requested 2195187, last-intent 2195187, last-pricing 2195555, leading-scoped 2196323, leading-page 2196323, pricing-ready 2197007, last-rows 2197007, rates-ready 2197596, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1065, filter-runs 2, filter-rows 36294, filter-yields 37, filter-ms 297, sort-runs 1, sort-rows 1997, sort-yields 9, sort-ms 185 |
| 107 | /watchlist | 17 | -1 | 11/18 | 73 | 667 |  |
| 108 | /market | 21 | +3 | 12/17 | 57 | 669 |  |
| 109 | /tools | 2743 | +2726 | 19/26 | 400 | 243 | 1 errors |
| 110 | /trends | 15 | -1 | 23/33 | 129 | 241 |  |
| 111 | /search | 17 | 0 | 27/38 | 150 | 499 | boot js-start 2221345, layout-mounted 2221517, hydrated 2221689, splash-hide 2221689, cache-read 2223892, core-ready 2223921, rows-prepared 2224221, search-index-idle 2224221, detail-filters-idle 2224221, last-intent 2224221, manifest 2227453, resolved 2227486, post-refresh-wait 2227905, leading-requested 2248139, last-pricing 2248262, leading-scoped 2249483, leading-page 2249483, pricing-ready 2250547, last-rows 2250547, rates-ready 2250792, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1571, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 99, sort-runs 1, sort-rows 1997, sort-yields 2, sort-ms 42 |
| 112 | /banks | 21 | -8 | 25/32 | 133 | 498 |  |
| 113 | /bank-behaviour | 21 | +5 | 25/33 | 109 | 505 |  |
| 114 | /bank-rates | 4420 | +2205 | 21/30 | 77 | 528 |  |
| 115 | /categories | 20 | -4448 | 33/45 | 97 | 561 |  |
| 116 | /catalogue | 22358 | +22343 | 29/36 | 113 | 560 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 20 | +4 | 14/19 | 125 | 431 |  |
| 118 | /matches | 8896 | +6534 | 33/45 | 93 | 552 |  |
| 119 | /calculator | 121 | +100 | 16/23 | 300 | 254 | 1 errors |
| 120 | /projections | 8270 | +8253 | 20/27 | 450 | 264 | 3 errors |
| 121 | /profile | 15 | 0 | 14/22 | 61 | 245 |  |
| 122 | /research | 4404 | +4388 | 20/29 | 77 | 327 |  |
| 123 | /rba | 15 | -1 | 13/23 | 101 | 336 |  |
| 124 | /rba-response | 15 | 0 | 20/30 | 81 | 342 |  |
| 125 | /settings | 16 | 0 | 17/25 | 69 | 354 |  |
| 126 | /about | 16 | +1 | 12/22 | 61 | 351 |  |
| 127 | /terms | 15 | -1 | 12/22 | 61 | 351 |  |
| 128 | /privacy | 17 | 0 |  |  | 350 |  |
| 129 | /third-party-notices | 15 | -1 | 12/23 | 65 | 354 |  |
| 130 | /node | 22338 | +22321 | 23/31 | 150 | 683 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 22 | +5 | 32/42 | 109 | 671 |  |
| 132 | /calculation-receipt | 24 | +7 | 13/25 | 77 | 675 |  |
| 133 | /rate-receipt | 15 | 0 | 7/11 | 81 | 678 |  |
| 134 | warm resume | 1332 | +496 | 4/4 | 150 | 680 |  |
| 135 | cold relaunch | 6847 | -202 | 35/49 | 300 | 314 | 1 errors; start 1432ms |
| 136 | about | 16 | -2243 | 11/23 | 65 | 330 |  |
| 137 | audit screen | 38 | -13 | 107/209 | 65 | 335 |  |
| 138 | audit 0 min | 0 | 0 | 27/31 | 65 | 748 |  |
| 139 | audit 2 min | 0 |  | 461/505 | 109 | 963 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 1192/1354 | 113 | 1068 | 80 errors |
| 141 | audit 5 min | 0 |  | 744/852 | 117 | 1253 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 363/422 | 109 | 1178 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 942/1065 | 117 | 1254 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 621/705 | 117 | 1173 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 285/324 | 105 | 1246 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 364/434 | 101 | 1394 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 825/947 | 117 | 1355 | 80 errors |
| 148 | audit 15 min | 0 | 0 | 196/244 | 42 | 1388 |  |
| 149 | audit 16 min | 0 | 0 | 33/40 | 85 | 1277 |  |
| 150 | audit 17 min | 0 | 0 | 122/195 | 69 | 1417 |  |
| 151 | audit finished | 0 | 0 |  |  | 1374 |  |
| 152 | audit result 1 | 0 | 0 | 82/146 | 65 | 1380 |  |
| 153 | audit result 2 | 0 | 0 | 30/50 | 73 | 1378 |  |
| 154 | audit result 3 | 0 | 0 | 28/53 | 61 | 1375 |  |
| 155 | audit result 4 | 0 | 0 | 36/55 | 69 | 1375 |  |
| 156 | audit result 5 | 0 | 0 | 35/53 | 69 | 1378 |  |
| 157 | audit result 6 | 0 | 0 | 19/34 | 65 | 1376 |  |
| 158 | audit result 7 | 0 | 0 | 14/27 | 69 | 1376 |  |
| 159 | audit result 8 | 0 | 0 | 13/26 | 53 | 1379 |  |
| 160 | audit result 9 | 0 | 0 | 15/28 | 69 | 1377 |  |
| 161 | audit result 10 | 0 | 0 | 15/26 | 65 | 1378 |  |
| 162 | audit result 11 | 0 | 0 | 13/27 | 69 | 1379 |  |
| 163 | audit result 12 | 0 | 0 | 16/28 | 61 | 1377 |  |
| 164 | about for debug log | 22 | -21422 | 34/52 | 93 | 1263 |  |
| 165 | debug log screen | 23 | +4 | 107/216 | 61 | 1238 |  |
| 166 | debug log uploaded | 0 | 0 | 24/33 | 97 | 1448 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23703): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 15:24:59.828 E/australianrates(17890): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 15:33:23.642 E/australianrates(23703): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 15:35:27.209 E/FrameTracker(23703): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	... 19 more
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at B3.h.doFrame(SourceFile:1)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.os.Looper.loop(Looper.java:294)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 15:36:05.113 E/unknown:MountItemDispatcher(23703): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-25 15:38:10.028 E/australianrates(27068): Not starting debugger since process cannot load the jdwp agent.
```

### 98 narrow saved accounts to an empty search
```
12-25 15:42:21.807 E/FrameTracker(27068): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-25 15:43:31.693 E/australianrates(31066): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-25 15:44:15.784 E/australianrates(31687): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-25 15:46:39.996 E/australianrates( 1533): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-25 15:46:56.061 E/australianrates( 1926): Not starting debugger since process cannot load the jdwp agent.
12-25 15:46:57.400 E/unknown:StateWrapperImpl( 1926): Race between StateWrapperImpl destruction and updateState
12-25 15:46:57.401 E/unknown:StateWrapperImpl( 1926): Race between StateWrapperImpl destruction and updateState
```

### 135 cold relaunch
```
12-25 15:50:22.103 E/australianrates( 4759): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-25 15:51:43.339 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14051.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":202.6,"liveStage:revision:verified:ms":66.9,"liveStage:Core asset:downloaded:ms":285.9,"liveStage:Core asset:hash-verified:ms":13.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":426.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":248.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":638.6,"liveStage:Details asset:downloaded:ms":2420.4,"liveStage:Details asset:hash-verified:ms":39.3,"liveStage:Details asset:native-inflated-an…
12-25 15:51:43.341 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 15:51:43.341 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 15:51:43.341 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 15:51:43.341 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 15:51:43.341 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 15:51:43.341 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 15:51:43.341 E/unknown:ReactNative( 4759): _next@1:598318
```

### 140 audit 4 min
```
12-25 15:53:23.577 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"journey-rates-td-cold","label":"Rates: Term deposits (cold)","kind":"journey","status":"fail","durationMs":12457.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":4896.2,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-td","journeyLabel":"Rates: Term deposits","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":4896.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":3858.162558000069,"backgroundSettleMs":6863.2,"destinationReadinessMs":3858.2,"backgroundTasks":"Product details, Search index availability","backMs":357.6,"firstBackMs":179.6,"firstBa…
12-25 15:53:23.582 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 15:53:23.582 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 15:53:23.582 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 15:53:23.582 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 15:53:23.582 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 15:53:23.582 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 15:53:23.582 E/unknown:ReactNative( 4759): _next@1:598318
```

### 141 audit 5 min
```
12-25 15:55:54.398 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-first-pass.route.market.changes.section.next","label":"route.market: changes.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1307.3,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.2,"preActionWaitMs":2.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures…
12-25 15:55:54.400 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 15:55:54.400 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 15:55:54.400 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 15:55:54.400 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 15:55:54.400 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 15:55:54.400 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 15:55:54.400 E/unknown:ReactNative( 4759): _next@1:598318
```

### 142 audit 6 min
```
12-25 15:57:12.738 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1350.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CND3%7CTERM_DEPOSITS%7C31%20Day%20Notice%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefor…
12-25 15:57:12.740 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 15:57:12.740 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 15:57:12.740 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 15:57:12.740 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 15:57:12.740 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 15:57:12.740 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 15:57:12.740 E/unknown:ReactNative( 4759): _next@1:598318
```

### 143 audit 8 min
```
12-25 15:58:07.280 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":16278.1,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":197.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":114.6,"forwardWorkMs":114.6,"navigationCommitMs":0,"firstReadyFrameMs":114.5,"firstReadyFrameObserved":true,"readinessMs":114.5,"backgroundSettleMs":15965.…
12-25 15:58:07.281 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 15:58:07.281 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 15:58:07.281 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 15:58:07.281 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 15:58:07.281 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 15:58:07.281 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 15:58:07.281 E/unknown:ReactNative( 4759): _next@1:598318
```

### 144 audit 10 min
```
12-25 16:00:16.893 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10021.5,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":311.7,"preActionWaitMs":1.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-25 16:00:16.894 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 16:00:16.894 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 16:00:16.894 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 16:00:16.894 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 16:00:16.894 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 16:00:16.894 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 16:00:16.894 E/unknown:ReactNative( 4759): _next@1:598318
```

### 145 audit 11 min
```
12-25 16:01:48.471 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-repeat.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (repeat)","kind":"journey","status":"fail","durationMs":1600.6,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Rabobank%7C2a3e2af9-c06b-410d-a62e-11861dba1bef%7CTERM_DEPOSITS%7CRural%20Term%20Deposit","expectedPath":"/product/Rabobank%7C2a3e2af9-c06b-410d-a62e-11861dba1bef%7CTERM_DEPOSITS%7CRural%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":533.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields"…
12-25 16:01:48.472 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 16:01:48.472 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 16:01:48.472 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 16:01:48.472 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 16:01:48.472 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 16:01:48.472 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 16:01:48.472 E/unknown:ReactNative( 4759): _next@1:598318
```

### 146 audit 12 min
```
12-25 16:02:25.691 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1335.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CND3%7CTERM_DEPOSITS%7C31%20Day%20Notice%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actio…
12-25 16:02:25.692 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 16:02:25.692 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 16:02:25.692 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 16:02:25.692 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 16:02:25.692 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 16:02:25.692 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 16:02:25.692 E/unknown:ReactNative( 4759): _next@1:598318
```

### 147 audit 13 min
```
12-25 16:03:22.273 E/ReactNativeJS( 4759): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my364b8u-178b5a9ab4b4f248","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":1.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-25 16:03:22.276 E/unknown:ReactNative( 4759): ?anon_0_@1:3965723
12-25 16:03:22.276 E/unknown:ReactNative( 4759): ?anon_0_@1:3971528
12-25 16:03:22.276 E/unknown:ReactNative( 4759): SyntheticError@1:166315
12-25 16:03:22.276 E/unknown:ReactNative( 4759): Wrapper@1:166830
12-25 16:03:22.276 E/unknown:ReactNative( 4759): _callSuper@1:151694
12-25 16:03:22.276 E/unknown:ReactNative( 4759): _construct@1:167178
12-25 16:03:22.276 E/unknown:ReactNative( 4759): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 126 | 9 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 6 / 73 | 6 / 560 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4105, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 433, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

