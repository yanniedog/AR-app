# App explorer: 1.0.547 (603)

**Real-use session ATTENTION vs 1.0.546: 0 broken, 8 friction, 6 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: Dropped frames 33% to 50% on "scroll market"
- Slower: Dropped frames 35% to 51% on "verify saved rate after restart"
- Slower: "leave removed product" content 2.1 s to 7.0 s
- Slower: Dropped frames 46% to 64% on "start compare from rates"
- Slower: "open savings features" content 2.4 s to 7.3 s
- Slower: "require PayID" content 6.9 s to 10.7 s

**Initial Rates readiness:** 31.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 19
Baseline 1.0.546
**Audit live: outcome failed | 909 s | audit log 891197 bytes (audit-log.txt) https://paste.c-net.org/436d0397-fffd-0aff-fd57-cbfbcd8c69ad | debug log 6055518 bytes read from host https://paste.c-net.org/3619f45d-b1e3-66c8-beef-133a4dcbabee**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15135 | -2586 | 140/304 | 65 | 418 | 1 errors; start 2016ms |
| 2 | open Rates from Market | 3098 | +255 | 53/117 | 69 | 483 |  |
| 3 | open product | 35 | +6 | 16/29 | 53 | 494 | boot js-start 675360, layout-mounted 675612, cache-read 675791, hydrated 675984, splash-hide 675984, manifest 678122, resolved 678489, core-fetched 682505, core-saved 683350, details-start 683579, details-fetched 688789, suitability-built 689699, post-refresh-wait 690366, rows-prepared 698246, search-index-idle 698246, detail-filters-idle 698246, leading-requested 698246, last-intent 698246, last-pricing 698632, leading-scoped 701016, leading-page 701016, pricing-ready 706515, last-rows 706515, rates-ready 706732, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 139, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7308, filter-runs 1, filter-rows 12794, filter-yields 2, filter-ms 69, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 27 |
| 4 | scroll product | 761 | +32 | 28/76 | 57 | 517 |  |
| 5 | scroll open fees and features | 738 | -1 | 21/68 | 61 | 498 |  |
| 6 | scroll open eligibility and constraints | 758 | +45 | 24/63 | 57 | 498 |  |
| 7 | scroll product sources | 728 | -13 | 39/100 | 53 | 608 |  |
| 8 | scroll past attributes to history | 736 | -17 | 26/63 | 53 | 645 |  |
| 9 | back to rates | 34 | +8 | 11/26 | 57 | 631 |  |
| 10 | scroll rates 1 | 747 | -12 | 28/68 | 61 | 659 |  |
| 11 | scroll rates 2 | 701 | -51 | 14/31 | 44 | 653 |  |
| 12 | scroll rates back | 681 | -11 |  |  | 652 |  |
| 13 | restore rates list after scrolls | 10 | 0 | 9/26 | 40 | 675 |  |
| 14 | open lenders | 31 | +5 | 19/26 | 150 | 666 |  |
| 15 | scroll lenders | 809 | -140 | 20/24 | 121 | 665 |  |
| 16 | back from lenders | 29 | -4510 | 8/10 | 125 | 680 |  |
| 17 | switch to savings and see a priced account | 29 | -1 | 19/41 | 65 | 684 |  |
| 18 | open savings published catalogue from rates | 27 | +1 | 18/39 | 77 | 691 |  |
| 19 | back from savings catalogue | 34 | +3 | 21/34 | 89 | 716 |  |
| 20 | switch to term deposits and see a priced offer | 28 | -1 | 30/55 | 57 | 752 |  |
| 21 | open td published catalogue from rates | 32 | +8 | 20/40 | 81 | 744 |  |
| 22 | back from td catalogue | 40 | +11 | 20/36 | 93 | 758 |  |
| 23 | switch to home loans | 30 | +2 | 8/14 | 53 | 743 |  |
| 24 | open filters | 31 | -1 | 23/28 | 133 | 732 |  |
| 25 | close filters | 33 | +5 | 7/10 | 97 | 732 |  |
| 26 | open market from rates changes | 30 | +4 | 21/54 | 57 | 737 |  |
| 27 | return to rates after changes | 32 | +6 | 12/22 | 89 | 738 |  |
| 28 | open market | 32 | +2 | 12/32 | 61 | 739 |  |
| 29 | open bank behaviour | 27 | -2 | 15/36 | 77 | 751 |  |
| 30 | compare responses to cuts | 28 | -1 | 4/15 | 34 | 749 |  |
| 31 | return from bank behaviour | 26 | -2 | 17/35 | 65 | 746 |  |
| 32 | open bank response fact sheet | 39 | +11 | 22/54 | 61 | 752 |  |
| 33 | verify and dismiss native bank response share | 11 | 0 | 8/23 | 129 | 750 |  |
| 34 | return from bank response fact sheet | 35 | +3 | 11/26 | 61 | 750 |  |
| 35 | open rba | 2574 | +215 | 55/95 | 53 | 766 |  |
| 36 | scroll rba | 730 | +22 | 24/64 | 57 | 759 |  |
| 37 | back from rba | 32 | +4 | 6/21 | 42 | 760 |  |
| 38 | collapse market movers before sharing | 27 | +2 | 5/13 | 48 | 757 |  |
| 39 | open customer benefit ranks | 32 | +4 | 6/17 | 48 | 760 |  |
| 40 | collapse customer benefit before sharing | 31 | +4 | 6/13 | 36 | 758 |  |
| 41 | verify and dismiss native Market changes share | 21 | +12 | 15/51 | 61 | 760 |  |
| 42 | scroll market | 749 | +22 | 21/42 | 65 | 759 |  |
| 43 | open saved | 27 | +3 | 14/36 | 61 | 759 |  |
| 44 | open saved bonus planner | 33 | +5 | 8/14 | 53 | 759 |  |
| 45 | inspect savings switch costs | 38 | +9 | 8/13 | 53 | 760 |  |
| 46 | collapse savings switch costs | 36 | +9 | 7/14 | 38 | 760 |  |
| 47 | return to rates | 28 | +2 | 13/25 | 65 | 765 |  |
| 48 | verify Income Plus rate history | 3439 | +3373 | 47/100 | 77 | 367 | 1 errors |
| 49 | start category switch | 18 | +9 | 54/101 | 69 | 363 |  |
| 50 | open term deposits | 36 | +6 | 32/63 | 61 | 467 | boot js-start 1025509, layout-mounted 1025774, hydrated 1026209, cache-read 1027402, core-ready 1027908, splash-hide 1028082, manifest 1029465, resolved 1030443, details-cache-read 1034266, suitability-built 1034266, post-refresh-wait 1034355, rows-prepared 1036231, search-index-idle 1036231, detail-filters-idle 1036231, leading-requested 1036231, last-intent 1036231, last-pricing 1036955, leading-scoped 1038898, leading-page 1038898, pricing-ready 1042741, last-rows 1042741, rates-ready 1044115, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 107, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6376, filter-yields 5, pricing-scope-ms 5550, filter-ms 386, sort-runs 1, sort-rows 3203, sort-yields 5, sort-ms 142 |
| 51 | verify term deposit rates | 786 | +55 | 27/60 | 61 | 550 |  |
| 52 | inspect term deposit quote | 4522 | +2348 | 16/34 | 61 | 548 |  |
| 53 | return from term deposit quote | 36 | +2 | 12/23 | 69 | 548 |  |
| 54 | restore home loans | 2883 | +2851 | 34/70 | 65 | 566 |  |
| 55 | start search from rates | 14 | 0 | 11/23 | 48 | 582 |  |
| 56 | open savings search | 30 | +2 | 24/58 | 65 | 610 |  |
| 57 | inspect savings quote | 29 | 0 | 14/33 | 53 | 622 |  |
| 58 | return from savings quote | 32 | +3 | 12/26 | 65 | 624 |  |
| 59 | search Macquarie | 98 | -20 | 61/73 | 150 | 641 |  |
| 60 | verify Macquarie result | 12 | +1 | 14/15 | 16 | 588 |  |
| 61 | clear query and restore results | 29 | +4 | 18/36 | 57 | 600 | 1 errors |
| 62 | return from savings search | 40 | +13 | 11/21 | 46 | 610 |  |
| 63 | start filter rollback | 16 | +4 | 13/27 | 44 | 637 | 29 errors |
| 64 | open mortgage filter draft | 35 | +7 | 22/27 | 150 | 637 |  |
| 65 | select fixed in draft | 39 | -5 | 13/15 | 85 | 641 |  |
| 66 | discard unsaved filter draft | 30 | -3 | 7/8 | 97 | 629 |  |
| 67 | verify fixed was not applied | 34 | +1 | 21/27 | 150 | 616 |  |
| 68 | close verified filter draft | 37 | +4 | 7/8 | 150 | 619 |  |
| 69 | start save from rates | 13 | +4 | 1/1 | 16 | 626 |  |
| 70 | open unsaved rate | 51 | +23 | 14/31 | 61 | 641 |  |
| 71 | save a rate | 41 | +12 | 15/21 | 250 | 631 |  |
| 72 | keep alerts off | 29 | +4 | 5/5 | 93 | 630 |  |
| 73 | leave saved product | 35 | +5 | 9/23 | 73 | 666 |  |
| 74 | restart with a saved rate | 4871 | -5354 | 40/95 | 81 | 300 | 1 errors; start 4564ms |
| 75 | verify saved rate after restart | 39 | +9 | 24/47 | 77 | 260 |  |
| 76 | dismiss update before saved product | 13 | +3 |  |  | 337 |  |
| 77 | open product from saved rates | 38 | +11 | 14/25 | 133 | 398 |  |
| 78 | remove saved rate | 41 | 0 | 10/19 | 48 | 458 |  |
| 79 | leave removed product | 4397 | +4363 | 11/27 | 53 | 476 |  |
| 80 | follow browse rates recovery | 3264 | -1102 | 53/103 | 65 | 517 |  |
| 81 | start compare from rates | 14 | +4 | 14/22 | 57 | 568 | boot js-start 1160919, layout-mounted 1161300, hydrated 1162291, cache-read 1162992, core-ready 1163518, splash-hide 1163572, manifest 1165153, resolved 1165798, post-refresh-wait 1165907, details-cache-read 1202282, suitability-built 1202283, rows-prepared 1213679, search-index-idle 1213679, detail-filters-idle 1213679, leading-requested 1213679, last-intent 1213679, last-pricing 1214624, leading-scoped 1216131, leading-page 1216131, pricing-ready 1221863, last-rows 1221863, rates-ready 1222233, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 139, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6787, filter-runs 2, filter-rows 37741, filter-yields 6, filter-ms 138, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 34 |
| 82 | enter selection mode | 35 | +5 | 8/17 | 61 | 574 |  |
| 83 | select first comparison rate | 39 | +10 | 9/18 | 44 | 582 |  |
| 84 | select second comparison rate | 39 | +10 | 11/17 | 57 | 592 |  |
| 85 | open two-rate comparison | 37 | +9 | 17/34 | 97 | 600 |  |
| 86 | return from two-rate comparison | 36 | +4 | 21/32 | 73 | 604 |  |
| 87 | open savings profile | 12 | -3 | 13/30 | 57 | 605 |  |
| 88 | open savings features | 4333 | +4307 | 20/24 | 150 | 611 |  |
| 89 | require Card access | 32 | +6 | 9/15 | 65 | 608 |  |
| 90 | require PayID | 8708 | +4422 | 11/16 | 69 | 636 |  |
| 91 | require Unlimited transactions | 34 | +4 | 11/17 | 73 | 653 |  |
| 92 | require Bill payment | 8699 | +4338 | 11/17 | 73 | 638 |  |
| 93 | save four savings features | 32 | +4 | 10/15 | 97 | 635 |  |
| 94 | open savings rate kinds | 8830 | +2363 | 20/24 | 150 | 655 |  |
| 95 | choose ongoing savings | 38 | +11 | 17/25 | 81 | 653 |  |
| 96 | reconcile saved savings matches | 2172 | -56 | 22/52 | 57 | 658 |  |
| 97 | narrow saved accounts to an empty search | 56 | -35 | 92/131 | 117 | 655 |  |
| 98 | reset empty savings view | 37 | +3 | 15/29 | 48 | 647 |  |
| 99 | open a priced matching account | 31 | -4231 | 21/39 | 57 | 668 | 1 errors |
| 100 | restore audit profile | 11 | +1 | 8/26 | 48 | 663 |  |
| 101 | clear audit requirements | 43 | +18 | 27/63 | 61 | 665 |  |
| 102 | leave savings profile | 8676 | +141 | 11/27 | 57 | 677 |  |
| 103 | restore home loans rates | 13 | +1 | 59/104 | 65 | 685 |  |
| 104 | cold start | 3573 | +533 | 24/45 | 69 | 311 | 1 errors; start 3369ms |
| 105 | /browse | 13 | -1 | 20/29 | 117 | 456 | boot js-start 1374221, layout-mounted 1374352, hydrated 1374425, cache-read 1375371, core-ready 1375917, splash-hide 1375962, manifest 1377227, resolved 1377720, post-refresh-wait 1377850, rows-prepared 1385736, search-index-idle 1385736, detail-filters-idle 1385736, leading-requested 1385736, last-intent 1385736, last-pricing 1386021, leading-scoped 1386634, leading-page 1386634, pricing-ready 1387044, last-rows 1387044, rates-ready 1387254, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 782, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 58, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 51 |
| 106 | /watchlist | 11 | 0 | 7/20 | 42 | 499 |  |
| 107 | /market | 4349 | +67 | 12/32 | 57 | 508 |  |
| 108 | /tools | 73 | -3570 | 13/27 | 250 | 248 | 1 errors |
| 109 | /trends | 11 | +1 | 13/33 | 61 | 240 |  |
| 110 | /search | 16 | +4 | 27/49 | 101 | 469 | boot js-start 1416347, layout-mounted 1416462, hydrated 1416583, cache-read 1417516, core-ready 1418031, rows-prepared 1418232, search-index-idle 1418232, detail-filters-idle 1418232, last-intent 1418232, splash-hide 1418235, manifest 1419460, resolved 1419834, post-refresh-wait 1420281, leading-requested 1437189, last-pricing 1437303, leading-scoped 1438219, leading-page 1438219, pricing-ready 1438583, last-rows 1438583, rates-ready 1438707, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 731, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 55, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 21 |
| 111 | /banks | 12 | +1 | 24/41 | 85 | 487 |  |
| 112 | /bank-behaviour | 11 | +1 | 16/34 | 77 | 597 |  |
| 113 | /bank-rates | 11 | -3 | 15/31 | 53 | 605 |  |
| 114 | /categories | 14 | +3 | 28/49 | 73 | 604 |  |
| 115 | /catalogue | 10 | -2 | 21/38 | 81 | 601 |  |
| 116 | /compare | 14 | +5 | 12/19 | 85 | 594 |  |
| 117 | /matches | 12 | +2 | 28/51 | 73 | 597 |  |
| 118 | /calculator | 65 | -5484 | 16/30 | 133 | 297 | 1 errors |
| 119 | /projections | 2927 | -102 | 11/14 | 500 | 269 | 1 errors |
| 120 | /profile | 11 | +2 | 8/24 | 69 | 244 |  |
| 121 | /research | 15 | +5 | 15/33 | 48 | 331 |  |
| 122 | /rba | 11 | +2 | 9/25 | 101 | 347 |  |
| 123 | /rba-response | 10 | 0 | 15/36 | 48 | 344 |  |
| 124 | /settings | 11 | +1 | 9/27 | 57 | 346 |  |
| 125 | /about | 11 | +2 | 9/27 | 65 | 347 |  |
| 126 | /terms | 10 | +1 | 10/27 | 48 | 353 |  |
| 127 | /privacy | 11 | +1 |  |  | 349 |  |
| 128 | /third-party-notices | 13 | +3 | 9/27 | 53 | 350 |  |
| 129 | /node | 2227 | +89 | 24/45 | 113 | 505 | boot js-start 1520966, layout-mounted 1521109, hydrated 1521110, cache-read 1522185, core-ready 1522711, splash-hide 1522762, manifest 1523784, resolved 1523866, post-refresh-wait 1524042, rows-prepared 1614389, search-index-idle 1614389, detail-filters-idle 1614389, leading-requested 1614389, last-intent 1614389, pricing-ready 1615148, last-catalogue 1615148, details-cache-read 1618904, suitability-built 1618904, rates-ready 1618985, pricing-starts 1 |
| 130 | /passthrough | 2187 | +14 | 29/61 | 73 | 503 |  |
| 131 | /calculation-receipt | 10 | 0 | 9/27 | 48 | 506 |  |
| 132 | /rate-receipt | 12 | +3 | 5/10 | 53 | 516 |  |
| 133 | warm resume | 715 | -81 | 4/4 | 65 | 517 |  |
| 134 | cold relaunch | 3374 | -2255 | 24/46 | 125 | 263 | 1 errors; start 3163ms |
| 135 | about | 12 | +3 | 9/24 | 61 | 210 |  |
| 136 | audit screen | 36 | +11 | 86/236 | 53 | 329 |  |
| 137 | audit 0 min | 0 | 0 | 24/25 | 65 | 794 |  |
| 138 | audit 2 min | 0 | 0 | 1252/1601 | 93 | 1004 | 80 errors |
| 139 | audit 3 min | 0 |  | 643/848 | 93 | 1117 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 398/526 | 81 | 1220 | 80 errors |
| 141 | audit 6 min | 0 | 0 | 189/240 | 93 | 1145 | 80 errors |
| 142 | audit 7 min | 0 |  | 1135/1437 | 93 | 1246 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 716/966 | 85 | 1308 | 80 errors |
| 144 | audit 10 min | 0 |  | 89/114 | 93 | 1338 | 57 errors |
| 145 | audit 11 min | 0 | 0 | 726/942 | 93 | 1331 | 80 errors |
| 146 | audit 13 min | 0 |  | 167/220 | 32 | 1354 |  |
| 147 | audit 14 min | 0 | 0 | 67/88 | 53 | 1382 |  |
| 148 | audit finished | 0 | 0 | 109/234 | 57 | 1393 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1377 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1376 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1379 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1377 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1385 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1378 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1381 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1379 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1379 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1382 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1380 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1382 |  |
| 161 | about for debug log | 14 | +3 | 19/36 | 57 | 1406 |  |
| 162 | debug log screen | 15 | 0 | 70/249 | 40 | 1406 |  |
| 163 | debug log uploaded | 0 | 0 | 23/32 | 73 | 1426 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19717): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8036 for commandId: blur
```

## Errors

### 1 open app
```
12-16 17:33:29.867 E/australianrates(15080): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-16 17:39:19.814 E/australianrates(19717): Not starting debugger since process cannot load the jdwp agent.
```

### 61 clear query and restore results
```
12-16 17:40:40.102 E/FrameTracker(19717): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	... 19 more
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at B3.h.doFrame(SourceFile:1)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.os.Looper.loop(Looper.java:294)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 17:40:48.957 E/unknown:MountItemDispatcher(19717): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-16 17:41:35.118 E/australianrates(21858): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-16 17:44:33.014 E/FrameTracker(21858): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-16 17:45:08.934 E/australianrates(24943): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-16 17:45:51.399 E/australianrates(25534): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-16 17:47:21.533 E/australianrates(26877): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-16 17:47:36.014 E/australianrates(27115): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-16 17:49:58.212 E/australianrates(29083): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-16 17:51:02.406 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8229.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":293.2,"liveStage:revision:verified:ms":83.5,"liveStage:Core asset:downloaded:ms":305.9,"liveStage:Core asset:hash-verified:ms":12.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":256.4,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":152.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":455,"liveStage:Details asset:downloaded:ms":1522.5,"liveStage:Details asset:hash-verified:ms":46.6,"liveStage:Details asset:native-inflated-and…
12-16 17:51:02.407 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:51:02.407 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:51:02.407 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:51:02.407 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:51:02.407 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:51:02.407 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:51:02.407 E/unknown:ReactNative(29083): _next@1:597175
```

### 139 audit 3 min
```
12-16 17:53:36.278 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10003.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-16","renderRevisionAfter":"state-22","actionMs":74.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActi…
12-16 17:53:36.279 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:53:36.279 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:53:36.279 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:53:36.279 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:53:36.279 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:53:36.279 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:53:36.279 E/unknown:ReactNative(29083): _next@1:597175
```

### 140 audit 5 min
```
12-16 17:54:34.052 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-first-pass.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1553.3,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_HL_449F1%7CRESIDENTIAL_MORTGAGES%7C1-Year%20Fixed%2040%20Year%20Home%20Loan%20Package","expectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_HL_449F1%7CRESIDENTIAL_MORTGAGES%7C1-Year%20Fixed%2040%20Year%20Home%20Loan%20Package","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":432.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observe…
12-16 17:54:34.055 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:54:34.055 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:54:34.055 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:54:34.055 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:54:34.055 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:54:34.055 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:54:34.055 E/unknown:ReactNative(29083): _next@1:597175
```

### 141 audit 6 min
```
12-16 17:55:35.942 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":11425.6,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":221.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":86.1,"forwardWorkMs":86.1,"navigationCommitMs":0,"firstReadyFrameMs":86,"firstReadyFrameObserved":true,"readinessMs":86,"backgroundSettleMs":11117.7,"readi…
12-16 17:55:35.943 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:55:35.943 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:55:35.943 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:55:35.943 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:55:35.943 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:55:35.943 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:55:35.943 E/unknown:ReactNative(29083): _next@1:597175
```

### 142 audit 7 min
```
12-16 17:56:32.385 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":6809,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6149.5,"preActionWaitMs":0.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"…
12-16 17:56:32.386 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:56:32.386 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:56:32.386 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:56:32.386 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:56:32.386 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:56:32.386 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:56:32.386 E/unknown:ReactNative(29083): _next@1:597175
```

### 143 audit 9 min
```
12-16 17:59:03.119 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-repeat.route.product-calculation.product.open","label":"route.product-calculation: product.open (repeat)","kind":"journey","status":"fail","durationMs":1466.6,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Suncorp%20Bank%7CBSA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CBusiness%20Saver%20Account","expectedPath":"/product/Suncorp%20Bank%7CBSA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CBusiness%20Saver%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":414.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-16 17:59:03.120 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 17:59:03.120 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 17:59:03.120 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 17:59:03.120 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 17:59:03.120 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 17:59:03.120 E/unknown:ReactNative(29083): _construct@1:166038
12-16 17:59:03.120 E/unknown:ReactNative(29083): _next@1:597175
```

### 144 audit 10 min
```
12-16 18:00:37.335 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1446.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Suncorp%20Bank%7CBSA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CBusiness%20Saver%20Account","expectedPath":"/product/Suncorp%20Bank%7CBSA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CBusiness%20Saver%20Account","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","act…
12-16 18:00:37.336 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 18:00:37.336 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 18:00:37.336 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 18:00:37.336 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 18:00:37.336 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 18:00:37.336 E/unknown:ReactNative(29083): _construct@1:166038
12-16 18:00:37.336 E/unknown:ReactNative(29083): _next@1:597175
```

### 145 audit 11 min
```
12-16 18:01:08.736 E/ReactNativeJS(29083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqff8dc-4a5ba978ba222b91","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10006.8,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-16 18:01:08.737 E/unknown:ReactNative(29083): ?anon_0_@1:3892326
12-16 18:01:08.737 E/unknown:ReactNative(29083): ?anon_0_@1:3898131
12-16 18:01:08.737 E/unknown:ReactNative(29083): SyntheticError@1:165175
12-16 18:01:08.737 E/unknown:ReactNative(29083): Wrapper@1:165690
12-16 18:01:08.737 E/unknown:ReactNative(29083): _callSuper@1:150554
12-16 18:01:08.737 E/unknown:ReactNative(29083): _construct@1:166038
12-16 18:01:08.737 E/unknown:ReactNative(29083): _next@1:597175
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 351
CDR values within rate type and published term: value present 5120, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

