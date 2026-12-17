# App explorer: 1.0.561 (617)

**Real-use session FAIL vs 1.0.558: 1 broken, 15 friction, 5 slower**

- Broken: Screen never settled on "open mortgage filter draft"
- Friction: 15.4 s loading capture window · loading samples at least 10.7 s apart on "open app"
- Friction: No reaction for at least 4.5 s after "open Rates from Market"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.6 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.6 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "open savings features"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 8.8 s after "require Bill payment"
- Friction: No reaction for at least 8.8 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 11.0 s after "leave savings profile"
- Slower: "scroll lenders" content 0.9 s to 3.4 s
- Slower: "open bank behaviour" content 3.3 s to 6.8 s
- Slower: "open savings features" content 3.1 s to 9.0 s
- Slower: "leave savings profile" content 2.5 s to 15.3 s
- Slower: "leave savings profile" reaction from 2.5 s to at least 11.0 s

**Initial Rates readiness:** 148.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 13.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 165 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 22
Baseline 1.0.558
**Audit live: outcome failed | 966 s | audit log 895201 bytes (audit-log.txt) https://paste.c-net.org/d0184a3c-4265-aa50-7426-d3a7604bcdaa | debug log 5993965 bytes read from host https://paste.c-net.org/faf66485-20b0-96df-ed78-b15967c45aa7**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 19637 | -8514 | 202/298 | 81 | 476 | 1 errors; start 2645ms |
| 2 | open Rates from Market | 10762 | -1358 | 80/115 | 73 | 530 |  |
| 3 | open product | 44 | -30 | 13/27 | 97 | 543 |  |
| 4 | scroll product | 773 | +46 | 28/55 | 69 | 535 |  |
| 5 | scroll open fees and features | 756 | -105 | 27/57 | 65 | 534 |  |
| 6 | scroll open eligibility and constraints | 775 | -9 | 30/58 | 69 | 535 |  |
| 7 | scroll product sources | 3336 | +2422 | 49/80 | 85 | 592 |  |
| 8 | scroll past attributes to history | 738 | +6 | 17/28 | 69 | 654 |  |
| 9 | back to rates | 41 | -18 | 15/21 | 65 | 642 |  |
| 10 | scroll rates 1 | 766 | -56 | 30/54 | 69 | 657 |  |
| 11 | scroll rates 2 | 797 | +7 | 24/34 | 89 | 647 |  |
| 12 | scroll rates back | 694 | -23 |  |  | 654 |  |
| 13 | restore rates list after scrolls | 14 | -16 | 13/20 | 73 | 698 |  |
| 14 | open lenders | 7368 | +7312 | 25/32 | 150 | 697 | boot js-start 688963, layout-mounted 689687, cache-read 689872, hydrated 689980, splash-hide 689980, manifest 691096, resolved 691172, core-fetched 697350, core-saved 698530, market-core 698719, details-start 698847, details-fetched 705500, suitability-built 706768, details-saved 706934, post-refresh-wait 709709, refresh-done 710437, rows-prepared 723171, search-index-idle 723171, detail-filters-idle 723171, leading-requested 723171, last-intent 723171, last-pricing 723389, leading-scoped 726643, leading-page 726643, pricing-ready 836417, last-rows 836417, rates-ready 836964, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4853, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 59084, filter-runs 3, filter-rows 50535, filter-yields 45, filter-ms 574, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 169 |
| 15 | scroll lenders | 845 | -80 | 24/26 | 150 | 669 |  |
| 16 | back from lenders | 35 | -18 | 8/8 | 200 | 670 |  |
| 17 | switch to savings and see a priced account | 54 | -3355 | 37/55 | 73 | 689 |  |
| 18 | open savings published catalogue from rates | 35 | -7070 | 21/36 | 89 | 683 |  |
| 19 | back from savings catalogue | 33 | -24 | 19/30 | 105 | 702 |  |
| 20 | switch to term deposits and see a priced offer | 3058 | -721 | 44/66 | 77 | 725 |  |
| 21 | open td published catalogue from rates | 33 | -33 | 24/39 | 105 | 716 |  |
| 22 | back from td catalogue | 41 | -11 | 20/30 | 89 | 733 |  |
| 23 | switch to home loans | 41 | -39 | 8/13 | 61 | 761 |  |
| 24 | open filters | 43 | -28 | 21/26 | 150 | 772 |  |
| 25 | close filters | 41 | -19 | 8/10 | 113 | 744 |  |
| 26 | open market from rates changes | 40 | -29 | 22/44 | 89 | 748 |  |
| 27 | return to rates after changes | 37 | -7206 | 17/27 | 81 | 756 |  |
| 28 | open market | 39 | -17 | 21/31 | 73 | 762 |  |
| 29 | open bank behaviour | 4536 | +4475 | 22/36 | 101 | 774 |  |
| 30 | compare responses to cuts | 42 | -20 | 6/12 | 42 | 768 |  |
| 31 | return from bank behaviour | 42 | -8 | 21/31 | 85 | 769 |  |
| 32 | open bank response fact sheet | 40 | -3035 | 33/57 | 73 | 770 |  |
| 33 | verify and dismiss native bank response share | 16 | -4 | 11/22 | 150 | 768 |  |
| 34 | return from bank response fact sheet | 42 | -16 | 13/25 | 65 | 769 |  |
| 35 | open rba | 2625 | -249 | 64/87 | 69 | 785 |  |
| 36 | scroll rba | 753 | -72 | 29/57 | 69 | 777 |  |
| 37 | back from rba | 45 | -24 | 12/23 | 65 | 778 |  |
| 38 | collapse market movers before sharing | 36 | -35 | 7/13 | 69 | 775 |  |
| 39 | open customer benefit ranks | 38 | -37 | 9/15 | 61 | 778 |  |
| 40 | collapse customer benefit before sharing | 40 | -12 | 8/15 | 53 | 776 |  |
| 41 | verify and dismiss native Market changes share | 14 | -7 | 27/58 | 93 | 779 |  |
| 42 | scroll market | 757 | -116 | 24/40 | 77 | 777 |  |
| 43 | open saved | 37 | -62 | 14/31 | 73 | 778 |  |
| 44 | open saved bonus planner | 45 | -22 | 7/14 | 48 | 777 |  |
| 45 | inspect savings switch costs | 34 | -41 | 8/13 | 65 | 778 |  |
| 46 | collapse savings switch costs | 39 | -32 | 8/15 | 53 | 778 |  |
| 47 | return to rates | 33 | -65 | 14/22 | 101 | 791 |  |
| 48 | verify Income Plus rate history | 2739 | -420 | 19/30 | 350 | 267 | 1 errors |
| 49 | start category switch | 31 | -50 | 90/129 | 81 | 320 | boot js-start 1057909, layout-mounted 1058540, hydrated 1058904, splash-hide 1058904, cache-read 1061347, core-ready 1061370, manifest 1064849, resolved 1064869, rows-prepared 1065861, search-index-idle 1065861, detail-filters-idle 1065861, leading-requested 1065861, last-intent 1065861, last-pricing 1067052, leading-scoped 1069113, leading-page 1069113, pricing-ready 1069751, last-rows 1069751, rates-ready 1069933, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2212, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 81, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 28 |
| 50 | open term deposits | 5655 | +1386 | 97/159 | 77 | 467 |  |
| 51 | verify term deposit rates | 761 | -7154 | 37/58 | 73 | 486 |  |
| 52 | inspect term deposit quote | 6660 | -5224 | 21/34 | 61 | 512 |  |
| 53 | return from term deposit quote | 41 | -15 | 15/22 | 73 | 517 |  |
| 54 | restore home loans | 3572 | -69 | 66/110 | 69 | 580 |  |
| 55 | start search from rates | 14 | -7 | 13/23 | 61 | 578 |  |
| 56 | open savings search | 40 | -4342 | 36/54 | 81 | 582 |  |
| 57 | inspect savings quote | 41 | -20 | 22/35 | 73 | 589 |  |
| 58 | return from savings quote | 40 | -12 | 14/24 | 81 | 587 |  |
| 59 | search Macquarie | 50 | -77 | 54/60 | 150 | 604 |  |
| 60 | verify Macquarie result | 14 | -7 | 13/15 | 16 | 595 | 2 errors |
| 61 | clear query and restore results | 47 | -13 | 17/27 | 53 | 609 |  |
| 62 | return from savings search | 3079 | -872 | 64/93 | 73 | 628 |  |
| 63 | start filter rollback | 14 | -9 | 14/25 | 69 | 654 | 29 errors |
| 64 | open mortgage filter draft | 22361 | -173 | 22/26 | 250 | 623 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 36 | -17 |  |  | 655 |  |
| 66 | select fixed in draft | 41 |  | 15/17 | 150 | 659 |  |
| 67 | discard unsaved filter draft | 35 |  | 8/9 | 150 | 665 |  |
| 68 | verify fixed was not applied | 38 |  | 20/26 | 150 | 674 |  |
| 69 | close verified filter draft | 35 |  | 8/10 | 150 | 679 |  |
| 70 | start save from rates | 16 | -22469 | 1/1 | 16 | 649 |  |
| 71 | open unsaved rate | 41 |  | 16/30 | 81 | 650 |  |
| 72 | save a rate | 41 |  | 18/18 | 250 | 641 |  |
| 73 | keep alerts off | 35 |  | 4/5 | 129 | 641 |  |
| 74 | leave saved product | 31 |  | 14/19 | 81 | 652 |  |
| 75 | restart with a saved rate | 10512 |  | 110/166 | 89 | 324 | 1 errors; start 3228ms |
| 76 | verify saved rate after restart | 38 |  | 31/51 | 81 | 329 |  |
| 77 | dismiss update before saved product | 12 |  |  |  | 325 |  |
| 78 | open product from saved rates | 35 |  | 15/25 | 129 | 370 |  |
| 79 | remove saved rate | 43 |  | 10/18 | 53 | 386 |  |
| 80 | leave removed product | 34 |  | 14/23 | 73 | 439 |  |
| 81 | follow browse rates recovery | 12882 |  | 77/126 | 73 | 541 |  |
| 82 | start compare from rates | 14 | -22605 | 11/26 | 57 | 564 |  |
| 83 | enter selection mode | 45 |  | 9/15 | 65 | 563 |  |
| 84 | select first comparison rate | 47 |  | 8/15 | 53 | 595 |  |
| 85 | select second comparison rate | 48 |  | 9/14 | 46 | 579 |  |
| 86 | open two-rate comparison | 40 |  | 17/33 | 117 | 595 |  |
| 87 | return from two-rate comparison | 38 |  | 23/31 | 89 | 598 |  |
| 88 | open savings profile | 13 | -10 | 11/25 | 65 | 599 |  |
| 89 | open savings features | 6695 | +6635 | 21/24 | 150 | 598 |  |
| 90 | require Card access | 46 | -84 | 12/16 | 81 | 602 |  |
| 91 | require PayID | 8817 | -7882 | 8/14 | 65 | 613 |  |
| 92 | require Unlimited transactions | 34 | -30 | 13/16 | 93 | 612 |  |
| 93 | require Bill payment | 10982 | -5764 | 12/16 | 81 | 640 |  |
| 94 | save four savings features | 37 | -41 | 12/15 | 97 | 627 |  |
| 95 | open savings rate kinds | 10980 | -3200 | 19/22 | 200 | 629 |  |
| 96 | choose ongoing savings | 38 | -29 | 16/18 | 113 | 628 |  |
| 97 | reconcile saved savings matches | 7143 | -5397 | 33/57 | 69 | 651 | boot js-start 1247953, layout-mounted 1248423, hydrated 1249277, splash-hide 1249277, cache-read 1252810, core-ready 1252852, market-core 1252964, manifest 1253924, resolved 1253951, post-refresh-wait 1256090, details-cache-read 1294721, suitability-built 1294722, rows-prepared 1308767, search-index-idle 1308767, detail-filters-idle 1308767, leading-requested 1308767, last-intent 1308767, last-pricing 1309832, leading-scoped 1312400, leading-page 1312400, pricing-ready 1428765, rates-ready 1428765, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2357, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 29589 |
| 98 | narrow saved accounts to an empty search | 173 | +102 | 99/124 | 133 | 657 |  |
| 99 | reset empty savings view | 38 | -36 | 20/27 | 85 | 648 |  |
| 100 | open a priced matching account | 39 | -35 | 19/33 | 69 | 663 | 1 errors |
| 101 | restore audit profile | 14 | -9 | 12/26 | 48 | 660 |  |
| 102 | clear audit requirements | 39 | -21 | 30/59 | 61 | 660 |  |
| 103 | leave savings profile | 13227 | +13165 | 14/24 | 69 | 651 |  |
| 104 | restore home loans rates | 14 | -25455 | 59/89 | 73 | 674 |  |
| 105 | cold start | 4678 | -3215 | 29/48 | 250 | 352 | 1 errors; start 1644ms |
| 106 | /browse | 15 | -4742 | 17/25 | 117 | 450 | boot js-start 1488902, layout-mounted 1489074, hydrated 1489163, splash-hide 1489163, cache-read 1491151, core-ready 1491166, market-core 1491207, manifest 1492676, resolved 1492778, post-refresh-wait 1493869, rows-prepared 1503883, search-index-idle 1503883, detail-filters-idle 1503883, leading-requested 1503883, last-intent 1503883, last-pricing 1504313, leading-scoped 1505019, leading-page 1505019, pricing-ready 1505661, last-rows 1505661, rates-ready 1505909, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1054, filter-runs 2, filter-rows 37741, filter-yields 25, filter-ms 139, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 47 |
| 107 | /watchlist | 13 | -14 | 14/21 | 57 | 517 |  |
| 108 | /market | 4449 | -2725 | 16/33 | 61 | 494 |  |
| 109 | /tools | 2622 | +2600 | 20/27 | 400 | 250 | 1 errors |
| 110 | /trends | 15 | -15 | 17/32 | 150 | 240 |  |
| 111 | /search | 42 | +5 | 31/48 | 101 | 384 | boot js-start 1532845, layout-mounted 1533002, hydrated 1533163, splash-hide 1533163, cache-read 1535170, core-ready 1535195, rows-prepared 1535508, search-index-idle 1535508, detail-filters-idle 1535508, last-intent 1535508, manifest 1538707, resolved 1538734, post-refresh-wait 1539211, leading-requested 1554583, last-pricing 1554733, leading-scoped 1557053, leading-page 1557053, pricing-ready 1557752, last-rows 1557752, rates-ready 1557932, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2518, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 90, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 28 |
| 112 | /banks | 16 | -19 | 30/40 | 150 | 461 |  |
| 113 | /bank-behaviour | 13 | -9 | 21/33 | 93 | 512 |  |
| 114 | /bank-rates | 4482 | +4461 | 18/33 | 48 | 607 |  |
| 115 | /categories | 14 | -24 | 29/44 | 81 | 614 |  |
| 116 | /catalogue | 14 | -14 | 26/43 | 101 | 587 |  |
| 117 | /compare | 14 | -11 | 13/15 | 109 | 581 |  |
| 118 | /matches | 13 | -15 | 32/52 | 77 | 582 |  |
| 119 | /calculator | 127 | +104 | 19/27 | 250 | 261 | 1 errors |
| 120 | /projections | 7532 | +7508 | 17/27 | 450 | 272 | 1 errors |
| 121 | /profile | 13 | -13 | 12/20 | 121 | 227 |  |
| 122 | /research | 15 | -10 | 20/31 | 65 | 316 |  |
| 123 | /rba | 17 | -6 | 12/22 | 81 | 349 |  |
| 124 | /rba-response | 13 | -9 | 21/36 | 81 | 345 |  |
| 125 | /settings | 14 | -10 | 14/24 | 61 | 350 |  |
| 126 | /about | 13 | -9 | 11/25 | 48 | 351 |  |
| 127 | /terms | 12 | -11 | 12/23 | 48 | 357 | 13 errors |
| 128 | /privacy | 6055 | +6032 | 9/13 | 34 | 359 |  |
| 129 | /third-party-notices | 13 | -21 | 14/28 | 61 | 389 |  |
| 130 | /node | 2197 | +2171 | 31/43 | 150 | 422 | boot js-start 1645055, layout-mounted 1645223, hydrated 1645431, splash-hide 1645431, cache-read 1647733, core-ready 1647781, manifest 1650424, resolved 1651061, post-refresh-wait 1651584, rows-prepared 1752516, search-index-idle 1752516, detail-filters-idle 1752516, leading-requested 1752516, last-intent 1752516, pricing-ready 1753206, last-catalogue 1753206, details-cache-read 1758510, suitability-built 1758511, rates-ready 1758660, pricing-starts 1 |
| 131 | /passthrough | 15 | -8 | 41/66 | 101 | 525 |  |
| 132 | /calculation-receipt | 4529 | +4507 | 15/27 | 57 | 550 |  |
| 133 | /rate-receipt | 15 | -10 | 6/12 | 73 | 541 |  |
| 134 | warm resume | 380 | -3224 | 4/5 | 48 | 533 |  |
| 135 | cold relaunch | 4713 | -3816 | 28/42 | 250 | 305 | 1 errors; start 1889ms |
| 136 | about | 12 | -34 | 13/24 | 65 | 330 |  |
| 137 | audit screen | 41 | -32 | 102/221 | 53 | 322 |  |
| 138 | audit 0 min | 0 | 0 | 26/30 | 101 | 794 |  |
| 139 | audit 2 min | 0 |  | 1292/1534 | 105 | 984 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 756/906 | 97 | 1100 | 80 errors |
| 141 | audit 4 min | 0 |  | 445/536 | 97 | 1214 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 85/101 | 101 | 1241 | 76 errors |
| 143 | audit 7 min | 0 | 0 | 940/1094 | 109 | 1187 | 80 errors |
| 144 | audit 9 min | 0 |  | 812/972 | 101 | 1336 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 390/494 | 97 | 1280 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 92/107 | 117 | 1310 | 57 errors |
| 147 | audit 12 min | 0 | 0 | 716/845 | 109 | 1316 | 80 errors |
| 148 | audit 14 min | 0 | 0 | 192/244 | 42 | 1356 | 80 errors |
| 149 | audit 15 min | 0 |  | 81/107 | 53 | 1378 |  |
| 150 | audit finished | 0 | 0 | 126/212 | 69 | 1392 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1383 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1376 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1379 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1380 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1378 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1381 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1379 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1379 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1382 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1379 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1383 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1380 |  |
| 163 | about for debug log | 16 | -16 | 18/29 | 61 | 1401 |  |
| 164 | debug log screen | 15 | -10 | 93/225 | 57 | 1410 |  |
| 165 | debug log uploaded | 0 | 0 | 24/31 | 113 | 1413 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19564): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9092 for commandId: blur
```

## Errors

### 1 open app
```
12-17 03:58:21.939 E/australianrates(14862): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 04:04:30.628 E/australianrates(19564): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 04:05:57.033 E/FrameTracker(19564): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 04:05:59.167 E/FrameTracker(19564): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	... 19 more
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at B3.h.doFrame(SourceFile:1)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.os.Looper.loop(Looper.java:294)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 04:06:11.234 E/unknown:MountItemDispatcher(19564): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-17 04:07:40.602 E/australianrates(22226): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-17 04:11:02.398 E/FrameTracker(22226): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-17 04:11:42.456 E/australianrates(25511): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-17 04:12:26.638 E/australianrates(26122): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-17 04:14:03.788 E/australianrates(27435): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-17 04:14:18.956 E/australianrates(27671): Not starting debugger since process cannot load the jdwp agent.
```

### 127 /terms
```
12-17 04:15:31.805 E/ReactNativeJS(27671): [AR error] app-update: check failed: APK manifest HTTP 404
12-17 04:15:31.806 E/unknown:ReactNative(27671): ?anon_0_@1:2817801
12-17 04:15:31.806 E/unknown:ReactNative(27671): SyntheticError@1:165307
12-17 04:15:31.806 E/unknown:ReactNative(27671): Wrapper@1:165822
12-17 04:15:31.806 E/unknown:ReactNative(27671): _callSuper@1:150686
12-17 04:15:31.806 E/unknown:ReactNative(27671): _construct@1:166170
12-17 04:15:31.806 E/unknown:ReactNative(27671): _next@1:597307
12-17 04:15:31.806 E/unknown:ReactNative(27671): append@1:866384
```

### 135 cold relaunch
```
12-17 04:17:02.340 E/australianrates(29751): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-17 04:18:16.738 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13218.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":207.5,"liveStage:revision:verified:ms":64.5,"liveStage:Core asset:downloaded:ms":222.4,"liveStage:Core asset:hash-verified:ms":10,"liveStage:Core asset:native-inflated-and-text-decoded:ms":306.3,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":195,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":600.3,"liveStage:Details asset:downloaded:ms":1986.9,"liveStage:Details asset:hash-verified:ms":54.8,"liveStage:Details asset:native-inflated-and-…
12-17 04:18:16.741 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:18:16.741 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:18:16.741 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:18:16.741 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:18:16.741 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:18:16.741 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:18:16.741 E/unknown:ReactNative(29751): _next@1:597307
```

### 140 audit 3 min
```
12-17 04:20:36.713 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10023.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":292.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":826.4,"firstReadyFrameObserved":false,"readinessMs":8901.9,"backgroun…
12-17 04:20:36.714 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:20:36.714 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:20:36.714 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:20:36.714 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:20:36.714 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:20:36.714 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:20:36.714 E/unknown:ReactNative(29751): _next@1:597307
```

### 141 audit 4 min
```
12-17 04:22:10.252 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-first-pass.sample.catalogue.4.product.lender.open","label":"sample.catalogue.4: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1945.1,"metrics":{"journeyId":"sample.catalogue.4.product.lender.open","journeyLabel":"sample.catalogue.4: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.4","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Dnister","expectedPath":"/bank/Dnister","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"Dnister|9|TERM_DEPOSITS|Term Deposit - 9 Months:1:settled:history-deferred","renderRevisionAfter":"Dnister|9|TERM_DEPOSITS|Term Deposit - 9 Months:1:settled:history-deferred","actionResultE…
12-17 04:22:10.256 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:22:10.256 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:22:10.256 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:22:10.256 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:22:10.256 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:22:10.256 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:22:10.256 E/unknown:ReactNative(29751): _next@1:597307
```

### 142 audit 6 min
```
12-17 04:23:12.111 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":8410.1,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":318.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":118.6,"forwardWorkMs":118.6,"navigationCommitMs":0.1,"firstReadyFrameMs":118.5,"firstReadyFrameObserved":true,"readinessMs":118.5,"backgroundSettleMs":7972.…
12-17 04:23:12.112 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:23:12.112 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:23:12.112 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:23:12.112 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:23:12.112 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:23:12.112 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:23:12.112 E/unknown:ReactNative(29751): _next@1:597307
```

### 143 audit 7 min
```
12-17 04:23:52.474 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-first-pass.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (first-pass)","kind":"journey","status":"fail","durationMs":10012.2,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"option…
12-17 04:23:52.475 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:23:52.475 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:23:52.475 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:23:52.475 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:23:52.475 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:23:52.475 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:23:52.475 E/unknown:ReactNative(29751): _next@1:597307
```

### 144 audit 9 min
```
12-17 04:25:54.381 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10023.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":443.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":539.7,"firstReadyFrameObserved":false,"readinessMs":9037.1,"backgroundSettleMs":0…
12-17 04:25:54.382 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:25:54.382 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:25:54.382 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:25:54.382 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:25:54.382 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:25:54.382 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:25:54.382 E/unknown:ReactNative(29751): _next@1:597307
```

### 145 audit 10 min
```
12-17 04:27:32.440 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-repeat.sample.catalogue.5.product.open","label":"sample.catalogue.5: product.open (repeat)","kind":"journey","status":"fail","durationMs":1798.4,"metrics":{"journeyId":"sample.catalogue.5.product.open","journeyLabel":"sample.catalogue.5: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/St.George%20Bank%7CSTGTDBusTermDeposit%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedPath":"/product/St.George%20Bank%7CSTGTDBusTermDeposit%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":785.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDe…
12-17 04:27:32.441 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:27:32.441 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:27:32.441 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:27:32.441 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:27:32.441 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:27:32.441 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:27:32.441 E/unknown:ReactNative(29751): _next@1:597307
```

### 146 audit 11 min
```
12-17 04:28:43.590 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1417,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Health%20Professionals%20Bank%7Cae92e68a-4104-4894-ba54-408c590a200b%7CTRANS_AND_SAVINGS_ACCOUNTS%7CStarter%20Saver%20account","expectedPath":"/product/Health%20Professionals%20Bank%7Cae92e68a-4104-4894-ba54-408c590a200b%7CTRANS_AND_SAVINGS_ACCOUNTS%7CStarter%20Saver%20account","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12…
12-17 04:28:43.591 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:28:43.591 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:28:43.591 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:28:43.591 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:28:43.591 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:28:43.591 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:28:43.591 E/unknown:ReactNative(29751): _next@1:597307
```

### 147 audit 12 min
```
12-17 04:29:14.440 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10004.1,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-17 04:29:14.441 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:29:14.441 E/unknown:ReactNative(29751): ?anon_0_@1:3906460
12-17 04:29:14.441 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:29:14.441 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:29:14.441 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:29:14.441 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:29:14.441 E/unknown:ReactNative(29751): _next@1:597307
```

### 148 audit 14 min
```
12-17 04:30:56.570 E/ReactNativeJS(29751): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr1tqy7-57286d8af44cf771","check":{"id":"external-link-245","kind":"network","status":"fail","durationMs":0.41759199975058436,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.brokers.bendigobank.com.au","destinationPath":"/"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-17 04:30:56.571 E/unknown:ReactNative(29751): ?anon_0_@1:3900655
12-17 04:30:56.571 E/unknown:ReactNative(29751): ?anon_0_@1:3910077
12-17 04:30:56.571 E/unknown:ReactNative(29751): SyntheticError@1:165307
12-17 04:30:56.571 E/unknown:ReactNative(29751): Wrapper@1:165822
12-17 04:30:56.571 E/unknown:ReactNative(29751): _callSuper@1:150686
12-17 04:30:56.571 E/unknown:ReactNative(29751): _construct@1:166170
12-17 04:30:56.571 E/unknown:ReactNative(29751): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 351
CDR values within rate type and published term: value present 5120, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

