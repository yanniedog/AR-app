# App explorer: 1.0.563 (619)

**Real-use session FAIL vs 1.0.561: 1 broken, 13 friction, 4 slower**

- Broken: Screen never settled on "open mortgage filter draft"
- Friction: 17.4 s loading capture window · loading samples at least 12.0 s apart on "open app"
- Friction: No reaction for at least 4.4 s after "open Rates from Market"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.5 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "switch to term deposits and see a priced offer" content 2.9 s to 4.5 s
- Slower: "open mortgage filter draft again" content 0.0 s to 6.5 s
- Slower: Dropped frames 42% to 65% on "start compare from rates"
- Slower: "open a priced matching account" content 2.6 s to 7.1 s

**Initial Rates readiness:** 147.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 165 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 20
Baseline 1.0.561
**Audit live: outcome failed | 969 s | audit log 896241 bytes (audit-log.txt) https://paste.c-net.org/efd14212-bca8-7830-37be-8cb706b9b078 | debug log 6018560 bytes read from host https://paste.c-net.org/566f5026-3744-369f-b80a-067398975236**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 20700 | +1063 | 213/336 | 81 | 484 | 1 errors; start 2507ms |
| 2 | open Rates from Market | 10297 | -465 | 82/124 | 81 | 532 |  |
| 3 | open product | 50 | +6 | 15/26 | 57 | 541 |  |
| 4 | scroll product | 762 | -11 | 28/56 | 65 | 534 |  |
| 5 | scroll open fees and features | 737 | -19 | 29/57 | 65 | 534 |  |
| 6 | scroll open eligibility and constraints | 843 | +68 | 30/58 | 57 | 535 |  |
| 7 | scroll product sources | 707 | -2629 | 36/61 | 73 | 596 |  |
| 8 | scroll past attributes to history | 775 | +37 | 34/56 | 73 | 645 |  |
| 9 | back to rates | 42 | +1 | 15/23 | 65 | 647 |  |
| 10 | scroll rates 1 | 721 | -45 | 35/53 | 73 | 652 |  |
| 11 | scroll rates 2 | 796 | -1 | 21/35 | 81 | 640 |  |
| 12 | scroll rates back | 709 | +15 |  |  | 651 |  |
| 13 | restore rates list after scrolls | 14 | 0 | 14/22 | 57 | 659 |  |
| 14 | open lenders | 9994 | +2626 | 23/28 | 200 | 695 | boot js-start 685735, layout-mounted 686350, cache-read 686570, hydrated 686944, splash-hide 686944, manifest 687819, resolved 687863, core-fetched 695663, core-saved 696631, market-core 696806, details-start 696951, details-fetched 703695, suitability-built 704941, details-saved 705075, post-refresh-wait 707860, refresh-done 708537, rows-prepared 721320, search-index-idle 721320, detail-filters-idle 721320, leading-requested 721320, last-intent 721320, last-pricing 721903, leading-scoped 724948, leading-page 724948, pricing-ready 832640, last-rows 832640, rates-ready 833131, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4873, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 59589, filter-runs 3, filter-rows 50533, filter-yields 36, filter-ms 429, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 172 |
| 15 | scroll lenders | 836 | -9 | 23/26 | 150 | 673 |  |
| 16 | back from lenders | 45 | +10 | 6/6 | 150 | 674 |  |
| 17 | switch to savings and see a priced account | 41 | -13 | 27/39 | 81 | 693 |  |
| 18 | open savings published catalogue from rates | 42 | +7 | 23/37 | 89 | 687 |  |
| 19 | back from savings catalogue | 36 | +3 | 21/33 | 85 | 705 |  |
| 20 | switch to term deposits and see a priced offer | 35 | -3023 | 52/82 | 65 | 730 |  |
| 21 | open td published catalogue from rates | 37 | +4 | 24/37 | 97 | 719 |  |
| 22 | back from td catalogue | 32 | -9 | 19/32 | 97 | 738 |  |
| 23 | switch to home loans | 37 | -4 | 7/14 | 69 | 766 |  |
| 24 | open filters | 44 | +1 | 22/29 | 150 | 778 |  |
| 25 | close filters | 34 | -7 | 7/8 | 150 | 748 |  |
| 26 | open market from rates changes | 45 | +5 | 28/49 | 69 | 755 |  |
| 27 | return to rates after changes | 35 | -2 | 18/27 | 69 | 764 |  |
| 28 | open market | 39 | 0 | 22/34 | 85 | 779 |  |
| 29 | open bank behaviour | 2230 | -2306 | 19/35 | 117 | 792 |  |
| 30 | compare responses to cuts | 35 | -7 | 5/15 | 36 | 776 |  |
| 31 | return from bank behaviour | 41 | -1 | 18/30 | 89 | 772 |  |
| 32 | open bank response fact sheet | 34 | -6 | 29/49 | 81 | 778 |  |
| 33 | verify and dismiss native bank response share | 13 | -3 | 10/18 | 113 | 775 |  |
| 34 | return from bank response fact sheet | 32 | -10 | 12/24 | 65 | 776 |  |
| 35 | open rba | 2396 | -229 | 47/64 | 65 | 789 |  |
| 36 | scroll rba | 753 | 0 | 27/55 | 65 | 783 |  |
| 37 | back from rba | 41 | -4 | 9/20 | 69 | 785 |  |
| 38 | collapse market movers before sharing | 45 | +9 | 5/12 | 36 | 782 |  |
| 39 | open customer benefit ranks | 47 | +9 | 9/15 | 61 | 785 |  |
| 40 | collapse customer benefit before sharing | 44 | +4 | 9/13 | 65 | 783 |  |
| 41 | verify and dismiss native Market changes share | 14 | 0 | 27/57 | 109 | 786 |  |
| 42 | scroll market | 781 | +24 | 24/40 | 77 | 784 |  |
| 43 | open saved | 41 | +4 | 15/34 | 65 | 786 |  |
| 44 | open saved bonus planner | 35 | -10 | 7/15 | 61 | 785 |  |
| 45 | inspect savings switch costs | 31 | -3 | 10/13 | 69 | 786 |  |
| 46 | collapse savings switch costs | 32 | -7 | 8/15 | 48 | 786 |  |
| 47 | return to rates | 35 | +2 | 18/24 | 97 | 766 |  |
| 48 | verify Income Plus rate history | 2774 | +35 | 22/31 | 200 | 314 | 1 errors |
| 49 | start category switch | 16 | -15 | 81/121 | 85 | 337 | boot js-start 1051577, layout-mounted 1052201, hydrated 1052556, splash-hide 1052556, cache-read 1055100, core-ready 1055120, manifest 1058576, resolved 1058631, rows-prepared 1059505, search-index-idle 1059505, detail-filters-idle 1059505, leading-requested 1059505, last-intent 1059505, last-pricing 1060642, leading-scoped 1062366, leading-page 1062366, pricing-ready 1062858, last-rows 1062858, rates-ready 1063048, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1856, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 84, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 28 |
| 50 | open term deposits | 3908 | -1747 | 82/121 | 73 | 424 |  |
| 51 | verify term deposit rates | 756 | -5 | 22/33 | 69 | 527 |  |
| 52 | inspect term deposit quote | 6671 | +11 | 14/29 | 73 | 545 |  |
| 53 | return from term deposit quote | 45 | +4 | 15/21 | 65 | 544 |  |
| 54 | restore home loans | 3248 | -324 | 63/99 | 69 | 566 |  |
| 55 | start search from rates | 13 | -1 | 11/19 | 73 | 585 |  |
| 56 | open savings search | 40 | 0 | 29/47 | 69 | 594 |  |
| 57 | inspect savings quote | 34 | -7 | 22/33 | 65 | 604 |  |
| 58 | return from savings quote | 34 | -6 | 13/24 | 77 | 605 |  |
| 59 | search Macquarie | 109 | +59 | 54/68 | 150 | 636 |  |
| 60 | verify Macquarie result | 13 | -1 | 15/15 | 16 | 625 | 2 errors |
| 61 | clear query and restore results | 33 | -14 | 17/28 | 65 | 647 |  |
| 62 | return from savings search | 3085 | +6 | 79/130 | 69 | 613 |  |
| 63 | start filter rollback | 13 | -1 | 17/27 | 53 | 622 | 29 errors |
| 64 | open mortgage filter draft | 22192 | -169 | 24/25 | 150 | 627 | no settle |
| 65 | open mortgage filter draft again | 6688 | +6652 | 5/5 | 25 | 652 |  |
| 66 | select fixed in draft | 37 | -4 | 13/14 | 81 | 645 |  |
| 67 | discard unsaved filter draft | 33 | -2 | 6/9 | 150 | 648 |  |
| 68 | verify fixed was not applied | 38 | 0 | 23/26 | 150 | 655 |  |
| 69 | close verified filter draft | 36 | +1 | 8/10 | 150 | 658 |  |
| 70 | start save from rates | 18 | +2 | 1/1 | 16 | 666 |  |
| 71 | open unsaved rate | 55 | +14 | 14/28 | 69 | 680 |  |
| 72 | save a rate | 42 | +1 | 19/19 | 250 | 671 |  |
| 73 | keep alerts off | 39 | +4 | 4/5 | 150 | 666 |  |
| 74 | leave saved product | 32 | +1 | 15/23 | 69 | 679 |  |
| 75 | restart with a saved rate | 9270 | -1242 | 141/227 | 81 | 307 | 1 errors; start 2476ms |
| 76 | verify saved rate after restart | 2366 | +2328 | 35/62 | 73 | 318 |  |
| 77 | dismiss update before saved product | 12 | 0 |  |  | 313 |  |
| 78 | open product from saved rates | 30 | -5 | 16/25 | 150 | 370 |  |
| 79 | remove saved rate | 44 | +1 | 12/13 | 69 | 438 |  |
| 80 | leave removed product | 35 | +1 | 14/26 | 65 | 428 |  |
| 81 | follow browse rates recovery | 12349 | -533 | 86/137 | 77 | 540 |  |
| 82 | start compare from rates | 13 | -1 | 13/20 | 57 | 566 |  |
| 83 | enter selection mode | 39 | -6 | 8/15 | 57 | 565 |  |
| 84 | select first comparison rate | 38 | -9 | 7/16 | 57 | 581 |  |
| 85 | select second comparison rate | 37 | -11 | 9/16 | 48 | 581 |  |
| 86 | open two-rate comparison | 51 | +11 | 22/36 | 133 | 599 |  |
| 87 | return from two-rate comparison | 36 | -2 | 20/33 | 81 | 602 |  |
| 88 | open savings profile | 12 | -1 | 9/25 | 61 | 602 |  |
| 89 | open savings features | 31 | -6664 | 19/22 | 150 | 598 |  |
| 90 | require Card access | 30 | -16 | 12/17 | 93 | 605 |  |
| 91 | require PayID | 6570 | -2247 | 9/15 | 61 | 646 |  |
| 92 | require Unlimited transactions | 36 | +2 | 11/16 | 97 | 614 |  |
| 93 | require Bill payment | 6551 | -4431 | 11/14 | 81 | 625 |  |
| 94 | save four savings features | 33 | -4 | 13/17 | 105 | 623 |  |
| 95 | open savings rate kinds | 6616 | -4364 | 23/26 | 200 | 641 |  |
| 96 | choose ongoing savings | 44 | +6 | 15/19 | 121 | 651 |  |
| 97 | reconcile saved savings matches | 7048 | -95 | 29/55 | 65 | 655 | boot js-start 1238670, layout-mounted 1239105, hydrated 1239594, splash-hide 1239594, cache-read 1245789, core-ready 1245817, market-core 1245881, manifest 1247323, resolved 1247356, post-refresh-wait 1247583, details-cache-read 1286477, suitability-built 1286478, rows-prepared 1299863, search-index-idle 1299863, detail-filters-idle 1299863, leading-requested 1299863, last-intent 1299863, last-pricing 1301287, leading-scoped 1303853, leading-page 1303853, pricing-ready 1400895, rates-ready 1400895, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2500, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 28839 |
| 98 | narrow saved accounts to an empty search | 87 | -86 | 79/97 | 150 | 642 |  |
| 99 | reset empty savings view | 36 | -2 | 17/25 | 73 | 649 |  |
| 100 | open a priced matching account | 4437 | +4398 | 28/43 | 65 | 657 | 2 errors |
| 101 | restore audit profile | 12 | -2 | 11/24 | 65 | 652 |  |
| 102 | clear audit requirements | 37 | -2 | 28/58 | 65 | 654 |  |
| 103 | leave savings profile | 10967 | -2260 | 12/26 | 65 | 658 |  |
| 104 | restore home loans rates | 45 | +31 | 72/104 | 73 | 670 |  |
| 105 | cold start | 4333 | -345 | 27/47 | 150 | 317 | 1 errors; start 1423ms |
| 106 | /browse | 23 | +8 | 18/25 | 109 | 468 | boot js-start 1461691, layout-mounted 1461876, hydrated 1461877, splash-hide 1461877, cache-read 1464160, core-ready 1464173, market-core 1464206, manifest 1465715, resolved 1465734, post-refresh-wait 1466377, rows-prepared 1476537, search-index-idle 1476537, detail-filters-idle 1476537, leading-requested 1476537, last-intent 1476537, last-pricing 1476918, leading-scoped 1477636, leading-page 1477636, pricing-ready 1478135, last-rows 1478135, rates-ready 1478367, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 892, filter-runs 2, filter-rows 37739, filter-yields 23, filter-ms 125, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 49 |
| 107 | /watchlist | 13 | 0 | 11/21 | 57 | 518 |  |
| 108 | /market | 4434 | -15 | 17/34 | 57 | 474 |  |
| 109 | /tools | 2557 | -65 | 16/26 | 250 | 260 | 1 errors |
| 110 | /trends | 12 | -3 | 16/30 | 125 | 225 |  |
| 111 | /search | 31 | -11 | 33/46 | 150 | 404 | boot js-start 1504849, layout-mounted 1504984, hydrated 1505115, splash-hide 1505115, cache-read 1507146, core-ready 1507161, rows-prepared 1507398, search-index-idle 1507398, detail-filters-idle 1507398, last-intent 1507398, manifest 1510513, resolved 1510553, post-refresh-wait 1510955, leading-requested 1526125, last-pricing 1526314, leading-scoped 1528436, leading-page 1528436, pricing-ready 1529022, last-rows 1529022, rates-ready 1529177, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2091, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 77, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 23 |
| 112 | /banks | 14 | -2 | 33/44 | 89 | 468 |  |
| 113 | /bank-behaviour | 13 | 0 | 22/35 | 113 | 517 |  |
| 114 | /bank-rates | 4366 | -116 | 18/30 | 48 | 591 |  |
| 115 | /categories | 16 | +2 | 31/44 | 81 | 592 |  |
| 116 | /catalogue | 12 | -2 | 32/46 | 97 | 589 |  |
| 117 | /compare | 12 | -2 | 14/18 | 101 | 588 |  |
| 118 | /matches | 62 | +49 | 32/52 | 81 | 590 |  |
| 119 | /calculator | 2609 | +2482 | 21/29 | 200 | 261 | 1 errors |
| 120 | /projections | 7718 | +186 | 17/29 | 250 | 281 | 1 errors |
| 121 | /profile | 13 | 0 | 10/23 | 53 | 233 |  |
| 122 | /research | 16 | +1 | 17/31 | 69 | 332 |  |
| 123 | /rba | 16 | -1 | 11/22 | 105 | 354 |  |
| 124 | /rba-response | 12 | -1 | 20/31 | 69 | 349 |  |
| 125 | /settings | 13 | -1 | 13/25 | 65 | 343 |  |
| 126 | /about | 13 | 0 | 14/25 | 48 | 343 |  |
| 127 | /terms | 13 | +1 | 13/24 | 53 | 350 |  |
| 128 | /privacy | 12 | -6043 |  |  | 345 |  |
| 129 | /third-party-notices | 12 | -1 | 10/24 | 61 | 349 |  |
| 130 | /node | 2201 | +4 | 28/41 | 101 | 476 | boot js-start 1614967, layout-mounted 1615129, hydrated 1615322, splash-hide 1615322, cache-read 1617822, core-ready 1617852, manifest 1620492, resolved 1621096, post-refresh-wait 1621580, rows-prepared 1712903, search-index-idle 1712903, detail-filters-idle 1712903, leading-requested 1712903, last-intent 1712903, pricing-ready 1713691, last-catalogue 1713691, details-cache-read 1718537, suitability-built 1718538, rates-ready 1718640, pricing-starts 1 |
| 131 | /passthrough | 4415 | +4400 | 31/56 | 97 | 469 |  |
| 132 | /calculation-receipt | 11 | -4518 | 15/25 | 57 | 471 |  |
| 133 | /rate-receipt | 13 | -2 | 5/10 | 61 | 473 |  |
| 134 | warm resume | 1069 | +689 | 4/5 | 89 | 473 |  |
| 135 | cold relaunch | 4272 | -441 | 32/51 | 200 | 312 | 1 errors; start 1444ms |
| 136 | about | 12 | 0 | 10/23 | 65 | 319 |  |
| 137 | audit screen | 40 | -1 | 103/223 | 57 | 322 |  |
| 138 | audit 0 min | 0 | 0 | 22/26 | 69 | 791 |  |
| 139 | audit 2 min | 0 | 0 | 1349/1622 | 101 | 1078 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 794/973 | 101 | 1159 | 80 errors |
| 141 | audit 5 min | 0 |  | 362/438 | 89 | 1269 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 191/224 | 101 | 1171 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 921/1076 | 101 | 1252 | 80 errors |
| 144 | audit 9 min | 0 | 0 | 799/965 | 101 | 1261 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 388/488 | 89 | 1338 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 94/113 | 101 | 1380 | 57 errors |
| 147 | audit 12 min | 0 | 0 | 780/945 | 101 | 1384 | 80 errors |
| 148 | audit 14 min | 0 | 0 | 224/295 | 34 | 1426 |  |
| 149 | audit 15 min | 0 | 0 | 49/62 | 57 | 1268 |  |
| 150 | audit finished | 0 | 0 | 123/227 | 65 | 1426 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1434 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1425 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1427 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1424 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1427 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1425 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1425 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1428 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1426 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1429 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1427 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1427 |  |
| 163 | about for debug log | 16 | 0 | 16/29 | 57 | 1278 |  |
| 164 | debug log screen | 21 | +6 | 106/230 | 53 | 1281 |  |
| 165 | debug log uploaded | 0 | 0 | 26/31 | 101 | 1528 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19351): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7146 for commandId: blur
```

## Errors

### 1 open app
```
12-17 05:02:17.391 E/australianrates(14658): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 05:08:23.323 E/australianrates(19351): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 05:09:45.442 E/FrameTracker(19351): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 05:09:47.878 E/FrameTracker(19351): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	... 19 more
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at B3.h.doFrame(SourceFile:1)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.os.Looper.loop(Looper.java:294)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 05:10:00.418 E/unknown:MountItemDispatcher(19351): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-17 05:11:30.224 E/australianrates(22031): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-17 05:14:27.908 E/FrameTracker(22031): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 05:14:31.769 E/FrameTracker(22031): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-17 05:15:13.701 E/australianrates(25184): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-17 05:15:57.048 E/australianrates(25792): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-17 05:17:32.306 E/australianrates(27101): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-17 05:17:47.241 E/australianrates(27360): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-17 05:20:17.568 E/australianrates(29391): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-17 05:21:29.644 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13238.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":223.1,"liveStage:revision:verified:ms":50.3,"liveStage:Core asset:downloaded:ms":354.2,"liveStage:Core asset:hash-verified:ms":11.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":324.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":179.9,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":826.7,"liveStage:Details asset:downloaded:ms":1931.8,"liveStage:Details asset:hash-verified:ms":38.5,"liveStage:Details asset:native-inflated-and-…
12-17 05:21:29.646 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:21:29.646 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:21:29.646 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:21:29.646 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:21:29.646 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:21:29.646 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:21:29.646 E/unknown:ReactNative(29391): _next@1:597399
```

### 140 audit 4 min
```
12-17 05:23:59.500 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10024.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":94.2,"preActionWaitMs":661.1,"preActionQuietWindowReused":fal…
12-17 05:23:59.502 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:23:59.502 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:23:59.502 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:23:59.502 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:23:59.502 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:23:59.502 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:23:59.502 E/unknown:ReactNative(29391): _next@1:597399
```

### 141 audit 5 min
```
12-17 05:25:33.462 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-first-pass.route.calculator.calculator.section.savings","label":"route.calculator: calculator.section.savings (first-pass)","kind":"journey","status":"fail","durationMs":932.3,"metrics":{"journeyId":"route.calculator.calculator.section.savings","journeyLabel":"route.calculator: calculator.section.savings","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.section.savings","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:state-7","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:state-8","actionResultEvidence":"{\"selectedSectionBefore\":\"Mortgage\",\"request…
12-17 05:25:33.464 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:25:33.464 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:25:33.464 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:25:33.464 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:25:33.464 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:25:33.464 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:25:33.464 E/unknown:ReactNative(29391): _next@1:597399
```

### 142 audit 6 min
```
12-17 05:26:30.227 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1469.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/QBANK%7CS19_Intro%7CTRANS_AND_SAVINGS_ACCOUNTS%7CIntro%20Saver","expectedPath":"/product/QBANK%7CS19_Intro%7CTRANS_AND_SAVINGS_ACCOUNTS%7CIntro%20Saver","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence":"…
12-17 05:26:30.228 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:26:30.228 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:26:30.228 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:26:30.228 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:26:30.228 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:26:30.228 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:26:30.228 E/unknown:ReactNative(29391): _next@1:597399
```

### 143 audit 7 min
```
12-17 05:27:34.061 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":8124.9,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":7381.8,"preActionWaitMs":77.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":…
12-17 05:27:34.072 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:27:34.072 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:27:34.072 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:27:34.072 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:27:34.072 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:27:34.072 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:27:34.072 E/unknown:ReactNative(29391): _next@1:597399
```

### 144 audit 9 min
```
12-17 05:29:10.050 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10020.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":449.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":681.6,"firstReadyFrameObserved":false,"readinessMs":8885.4,"backgroundSettleMs":0…
12-17 05:29:10.051 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:29:10.051 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:29:10.051 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:29:10.051 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:29:10.051 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:29:10.051 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:29:10.051 E/unknown:ReactNative(29391): _next@1:597399
```

### 145 audit 10 min
```
12-17 05:30:47.977 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-repeat.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1973.3,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/P%26N%20Bank","expectedPath":"/bank/P%26N%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"P&N Bank|245|RESIDENTIAL_MORTGAGES|Investor Basic IO LVR>70-80:1:settled:history-deferred","renderRevisionAfter":"P&N Bank|245|RESIDENTIAL_MORTGAGES|Investor Basic IO LVR>70-80:1:settled:hist…
12-17 05:30:47.981 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:30:47.981 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:30:47.981 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:30:47.981 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:30:47.981 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:30:47.981 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:30:47.981 E/unknown:ReactNative(29391): _next@1:597399
```

### 146 audit 11 min
```
12-17 05:31:55.744 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1367,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/QBANK%7CS19_Intro%7CTRANS_AND_SAVINGS_ACCOUNTS%7CIntro%20Saver","expectedPath":"/product/QBANK%7CS19_Intro%7CTRANS_AND_SAVINGS_ACCOUNTS%7CIntro%20Saver","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence":"{\"expectedPat…
12-17 05:31:55.745 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:31:55.745 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:31:55.745 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:31:55.745 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:31:55.745 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:31:55.745 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:31:55.745 E/unknown:ReactNative(29391): _next@1:597399
```

### 147 audit 12 min
```
12-17 05:32:25.744 E/ReactNativeJS(29391): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr431tp-436c3f2d2c38290c","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10009.3,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-17 05:32:25.745 E/unknown:ReactNative(29391): ?anon_0_@1:3906313
12-17 05:32:25.745 E/unknown:ReactNative(29391): ?anon_0_@1:3912118
12-17 05:32:25.745 E/unknown:ReactNative(29391): SyntheticError@1:165399
12-17 05:32:25.745 E/unknown:ReactNative(29391): Wrapper@1:165914
12-17 05:32:25.745 E/unknown:ReactNative(29391): _callSuper@1:150778
12-17 05:32:25.745 E/unknown:ReactNative(29391): _construct@1:166262
12-17 05:32:25.745 E/unknown:ReactNative(29391): _next@1:597399
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 6 / 85 | 6 / 634 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 348
CDR values within rate type and published term: value present 5088, retail scope differs 9, retail scope unverified 15, source payment conflict 27, retail payment corroborated 24, source payment unverified 439, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

