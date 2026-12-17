# App explorer: 1.0.556 (612)

**Real-use session ATTENTION vs 1.0.554: 0 broken, 9 friction, 6 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.4 s after "leave removed product"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 3.1 s to 4.9 s
- Slower: "restart with a saved rate" content 5.9 s to 10.1 s
- Slower: "leave removed product" content 2.2 s to 8.9 s
- Slower: "leave removed product" reaction from 2.2 s to at least 4.4 s
- Slower: Dropped frames 36% to 59% on "start compare from rates"
- Slower: "open savings features" content 2.3 s to 6.5 s

**Initial Rates readiness:** 90.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.554
**Audit live: outcome failed | 896 s | audit log 885081 bytes (audit-log.txt) https://paste.c-net.org/fdf1913c-c51b-ab00-a5f3-3dd2a2d2466a | debug log 5898956 bytes read from host https://paste.c-net.org/58709846-aa1c-22bd-ead2-bc32db63ec95**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12845 | -493 | 102/252 | 65 | 498 | 1 errors; start 1571ms |
| 2 | open Rates from Market | 2173 | -3552 | 36/81 | 65 | 528 |  |
| 3 | open product | 32 | -7 | 13/29 | 65 | 540 |  |
| 4 | scroll product | 757 | +29 | 22/63 | 57 | 535 |  |
| 5 | scroll open fees and features | 752 | +17 | 20/67 | 57 | 533 |  |
| 6 | scroll open eligibility and constraints | 770 | -7 | 21/66 | 48 | 534 |  |
| 7 | scroll product sources | 3216 | -25 | 38/104 | 53 | 624 |  |
| 8 | scroll past attributes to history | 725 | -6 | 25/64 | 57 | 669 |  |
| 9 | back to rates | 35 | -1 | 10/27 | 57 | 656 |  |
| 10 | scroll rates 1 | 3159 | +2426 | 30/80 | 61 | 674 | boot js-start 655591, layout-mounted 655877, cache-read 656016, hydrated 656314, splash-hide 656314, manifest 657303, resolved 657377, core-fetched 661526, core-saved 661873, market-core 662007, details-start 662089, details-fetched 666812, suitability-built 667689, details-saved 667720, post-refresh-wait 669525, refresh-done 670269, rows-prepared 679185, search-index-idle 679185, detail-filters-idle 679185, leading-requested 679185, last-intent 679185, last-pricing 679365, leading-scoped 681060, leading-page 681060, pricing-ready 745829, last-rows 745829, rates-ready 746070, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 1009, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 14463, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 87, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 11 | scroll rates 2 | 715 | -20 | 24/53 | 61 | 664 |  |
| 12 | scroll rates back | 689 | -8 |  |  | 663 |  |
| 13 | restore rates list after scrolls | 9 | -1 | 15/45 | 44 | 693 |  |
| 14 | open lenders | 30 | -1 | 22/28 | 121 | 682 |  |
| 15 | scroll lenders | 807 | -2 | 22/27 | 105 | 678 |  |
| 16 | back from lenders | 24 | -8 | 7/10 | 105 | 680 |  |
| 17 | switch to savings and see a priced account | 26 | -3 | 19/45 | 61 | 699 |  |
| 18 | open savings published catalogue from rates | 32 | +3 | 20/40 | 69 | 696 |  |
| 19 | back from savings catalogue | 38 | +6 | 20/33 | 81 | 718 |  |
| 20 | switch to term deposits and see a priced offer | 31 | -33 | 29/69 | 61 | 742 |  |
| 21 | open td published catalogue from rates | 26 | -4 | 21/41 | 61 | 733 |  |
| 22 | back from td catalogue | 25 | -10 | 19/36 | 69 | 761 |  |
| 23 | switch to home loans | 28 | -8 | 7/16 | 53 | 753 |  |
| 24 | open filters | 25 | -7 | 21/31 | 129 | 747 |  |
| 25 | close filters | 27 | +1 | 9/11 | 69 | 746 |  |
| 26 | open market from rates changes | 26 | -4 | 19/49 | 57 | 751 |  |
| 27 | return to rates after changes | 25 | -5 | 12/25 | 113 | 752 |  |
| 28 | open market | 25 | -4 | 13/35 | 61 | 752 |  |
| 29 | open bank behaviour | 34 | +1 | 17/39 | 85 | 765 |  |
| 30 | compare responses to cuts | 28 | -10 | 5/14 | 32 | 762 |  |
| 31 | return from bank behaviour | 34 | +2 | 14/36 | 65 | 759 |  |
| 32 | open bank response fact sheet | 26 | -10 | 21/59 | 57 | 763 |  |
| 33 | verify and dismiss native bank response share | 11 | -1 | 11/22 | 121 | 762 |  |
| 34 | return from bank response fact sheet | 35 | +3 | 8/29 | 42 | 762 |  |
| 35 | open rba | 2516 | +69 | 33/89 | 48 | 777 |  |
| 36 | scroll rba | 763 | +18 | 19/68 | 53 | 769 |  |
| 37 | back from rba | 38 | +7 | 6/21 | 48 | 771 |  |
| 38 | collapse market movers before sharing | 28 | -33 | 6/14 | 42 | 768 |  |
| 39 | open customer benefit ranks | 33 | +8 | 6/16 | 44 | 771 |  |
| 40 | collapse customer benefit before sharing | 31 | +2 | 7/14 | 40 | 770 |  |
| 41 | verify and dismiss native Market changes share | 10 | -6 | 21/66 | 65 | 773 |  |
| 42 | scroll market | 701 | -18 | 7/34 | 40 | 771 |  |
| 43 | open saved | 31 | +4 | 13/35 | 53 | 771 |  |
| 44 | open saved bonus planner | 29 | -3 | 4/15 | 38 | 771 |  |
| 45 | inspect savings switch costs | 30 | +3 | 7/15 | 48 | 772 |  |
| 46 | collapse savings switch costs | 27 | -2 | 6/15 | 53 | 772 |  |
| 47 | return to rates | 25 | -3 | 13/27 | 69 | 777 |  |
| 48 | verify Income Plus rate history | 2790 | +2747 | 18/32 | 250 | 256 | 1 errors |
| 49 | start category switch | 31 | +17 | 91/208 | 65 | 384 | boot js-start 998099, layout-mounted 998700, hydrated 998712, splash-hide 998712, cache-read 1000762, core-ready 1000778, manifest 1004202, resolved 1004231, rows-prepared 1005811, search-index-idle 1005811, detail-filters-idle 1005811, leading-requested 1005811, last-intent 1005811, last-pricing 1006656, leading-scoped 1008942, leading-page 1008942, pricing-ready 1009459, last-rows 1009459, rates-ready 1009595, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2313, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 62, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 21 |
| 50 | open term deposits | 3859 | +939 | 87/193 | 61 | 468 |  |
| 51 | verify term deposit rates | 749 | +23 | 27/57 | 61 | 533 |  |
| 52 | inspect term deposit quote | 31 | -7 | 26/49 | 65 | 549 |  |
| 53 | return from term deposit quote | 30 | -4 | 9/28 | 53 | 551 |  |
| 54 | restore home loans | 2773 | -12 | 38/89 | 61 | 575 |  |
| 55 | start search from rates | 13 | -1 | 15/25 | 48 | 615 |  |
| 56 | open savings search | 53 | +14 | 22/47 | 69 | 636 |  |
| 57 | inspect savings quote | 28 | 0 | 14/36 | 48 | 604 |  |
| 58 | return from savings quote | 31 | -2 | 9/23 | 61 | 602 |  |
| 59 | search Macquarie | 87 | +34 | 48/66 | 133 | 613 |  |
| 60 | verify Macquarie result | 12 | 0 | 14/15 | 16 | 603 | 1 errors |
| 61 | clear query and restore results | 41 | -3 | 13/26 | 53 | 616 | 1 errors |
| 62 | return from savings search | 26 | -4 | 12/20 | 42 | 627 |  |
| 63 | start filter rollback | 14 | +1 | 14/28 | 53 | 648 | 29 errors |
| 64 | open mortgage filter draft | 30 | +1 | 23/28 | 150 | 650 |  |
| 65 | select fixed in draft | 29 | -1 | 13/15 | 113 | 664 |  |
| 66 | discard unsaved filter draft | 37 | +7 | 9/9 | 150 | 636 |  |
| 67 | verify fixed was not applied | 35 | +4 | 20/24 | 200 | 643 |  |
| 68 | close verified filter draft | 30 | 0 | 8/9 | 113 | 645 |  |
| 69 | start save from rates | 11 | 0 | 1/1 | 16 | 651 |  |
| 70 | open unsaved rate | 33 | -4 | 11/33 | 48 | 657 |  |
| 71 | save a rate | 37 | +5 | 19/22 | 150 | 652 |  |
| 72 | keep alerts off | 29 | -2 | 5/6 | 125 | 651 |  |
| 73 | leave saved product | 30 | -7 | 12/27 | 53 | 656 |  |
| 74 | restart with a saved rate | 6203 | +181 | 52/120 | 81 | 325 | 1 errors; start 2771ms |
| 75 | verify saved rate after restart | 2534 | +2505 | 37/72 | 61 | 315 |  |
| 76 | dismiss update before saved product | 13 | +2 |  |  | 315 |  |
| 77 | open product from saved rates | 29 | -16 | 13/26 | 113 | 373 |  |
| 78 | remove saved rate | 38 | -4 | 6/16 | 34 | 405 |  |
| 79 | leave removed product | 6512 | +6480 | 9/29 | 53 | 498 |  |
| 80 | follow browse rates recovery | 3163 | -5703 | 50/101 | 73 | 556 |  |
| 81 | start compare from rates | 14 | +3 | 13/22 | 53 | 576 | boot js-start 1132516, layout-mounted 1132780, hydrated 1133841, splash-hide 1133841, cache-read 1135773, core-ready 1135831, market-core 1135905, manifest 1137000, resolved 1137014, post-refresh-wait 1137560, details-cache-read 1174930, suitability-built 1174930, rows-prepared 1188125, search-index-idle 1188125, detail-filters-idle 1188125, leading-requested 1188125, last-intent 1188125, last-pricing 1188795, leading-scoped 1190679, leading-page 1190679, pricing-ready 1198634, last-rows 1198634, rates-ready 1198877, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 670, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9213, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 94, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 31 |
| 82 | enter selection mode | 39 | +4 | 7/16 | 48 | 579 |  |
| 83 | select first comparison rate | 29 | -1 | 5/14 | 48 | 615 |  |
| 84 | select second comparison rate | 31 | -1 | 7/15 | 34 | 596 |  |
| 85 | open two-rate comparison | 32 | -3 | 14/37 | 101 | 611 |  |
| 86 | return from two-rate comparison | 28 | -1 | 18/33 | 73 | 618 |  |
| 87 | open savings profile | 9 | -1 | 8/28 | 48 | 618 |  |
| 88 | open savings features | 4301 | +4277 | 23/28 | 113 | 625 |  |
| 89 | require Card access | 26 | +1 | 13/16 | 85 | 623 |  |
| 90 | require PayID | 6382 | +2063 | 11/15 | 61 | 638 |  |
| 91 | require Unlimited transactions | 32 | +8 | 11/16 | 89 | 635 |  |
| 92 | require Bill payment | 6443 | +2178 | 12/17 | 61 | 659 |  |
| 93 | save four savings features | 26 | -6 | 11/15 | 89 | 647 |  |
| 94 | open savings rate kinds | 8554 | +2110 | 22/32 | 133 | 639 |  |
| 95 | choose ongoing savings | 27 | -2 | 16/25 | 77 | 643 |  |
| 96 | reconcile saved savings matches | 2163 | +45 | 20/60 | 57 | 662 |  |
| 97 | narrow saved accounts to an empty search | 77 | +12 | 83/126 | 105 | 667 |  |
| 98 | reset empty savings view | 24 | -2 | 13/24 | 61 | 662 |  |
| 99 | open a priced matching account | 29 | -2160 | 14/34 | 48 | 671 | 1 errors |
| 100 | restore audit profile | 9 | -2 | 6/27 | 48 | 675 |  |
| 101 | clear audit requirements | 24 | -6 | 17/68 | 48 | 672 |  |
| 102 | leave savings profile | 8565 | -37 | 10/25 | 48 | 662 |  |
| 103 | restore home loans rates | 13 | +2 | 43/103 | 61 | 676 |  |
| 104 | cold start | 1574 | +280 | 25/53 | 150 | 314 | 1 errors; start 1271ms |
| 105 | /browse | 15 | -1 | 19/30 | 81 | 477 | boot js-start 1337865, layout-mounted 1338008, hydrated 1338008, splash-hide 1338008, cache-read 1339466, core-ready 1339476, market-core 1339506, manifest 1340509, resolved 1340579, post-refresh-wait 1341166, rows-prepared 1349410, search-index-idle 1349410, detail-filters-idle 1349410, leading-requested 1349410, last-intent 1349410, last-pricing 1349646, leading-scoped 1350110, leading-page 1350110, pricing-ready 1350450, last-rows 1350450, rates-ready 1350698, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 614, filter-runs 2, filter-rows 37741, filter-yields 25, filter-ms 167, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 106 | /watchlist | 10 | 0 | 7/20 | 46 | 545 |  |
| 107 | /market | 2150 | +25 | 12/31 | 44 | 570 |  |
| 108 | /tools | 122 | +73 | 13/29 | 150 | 261 | 1 errors |
| 109 | /trends | 10 | 0 | 12/32 | 42 | 225 |  |
| 110 | /search | 12 | 0 | 30/46 | 93 | 461 | boot js-start 1377106, layout-mounted 1377212, hydrated 1377324, splash-hide 1377324, cache-read 1378615, core-ready 1378626, rows-prepared 1378798, search-index-idle 1378798, detail-filters-idle 1378798, last-intent 1378798, manifest 1381769, resolved 1381789, post-refresh-wait 1382079, leading-requested 1396794, last-pricing 1396917, leading-scoped 1397823, leading-page 1397823, pricing-ready 1398163, last-rows 1398163, rates-ready 1398280, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 991, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37741, filter-yields 4, filter-ms 55, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 19 |
| 111 | /banks | 13 | -1 | 25/37 | 85 | 493 |  |
| 112 | /bank-behaviour | 9 | -1 | 17/34 | 81 | 594 |  |
| 113 | /bank-rates | 12 | +2 | 13/32 | 48 | 595 |  |
| 114 | /categories | 10 | -3 | 31/52 | 81 | 607 |  |
| 115 | /catalogue | 10 | 0 | 18/39 | 89 | 617 |  |
| 116 | /compare | 9 | -1 | 13/20 | 97 | 610 |  |
| 117 | /matches | 11 | +1 | 28/60 | 65 | 607 |  |
| 118 | /calculator | 96 | +53 | 16/26 | 150 | 210 | 1 errors |
| 119 | /projections | 38 | -5 | 17/31 | 200 | 278 | 3 errors |
| 120 | /profile | 10 | 0 | 8/26 | 48 | 232 |  |
| 121 | /research | 10 | 0 | 15/34 | 57 | 276 |  |
| 122 | /rba | 10 | 0 | 10/22 | 77 | 337 |  |
| 123 | /rba-response | 11 | +1 | 16/36 | 48 | 347 |  |
| 124 | /settings | 9 | -2 | 8/27 | 48 | 342 |  |
| 125 | /about | 10 | 0 | 9/27 | 44 | 342 |  |
| 126 | /terms | 11 | +1 | 8/28 | 53 | 344 |  |
| 127 | /privacy | 12 | +2 |  |  | 347 |  |
| 128 | /third-party-notices | 11 | +1 | 7/27 | 48 | 348 |  |
| 129 | /node | 2187 | +60 | 24/43 | 81 | 479 | boot js-start 1477802, layout-mounted 1477939, hydrated 1477939, splash-hide 1477939, cache-read 1479715, core-ready 1479740, manifest 1482354, resolved 1482389, post-refresh-wait 1483234, rows-prepared 1568106, search-index-idle 1568106, detail-filters-idle 1568106, leading-requested 1568106, last-intent 1568106, pricing-ready 1568811, last-catalogue 1568811, details-cache-read 1572712, suitability-built 1572712, rates-ready 1572800, pricing-starts 1 |
| 130 | /passthrough | 2174 | +41 | 33/59 | 81 | 475 |  |
| 131 | /calculation-receipt | 12 | +2 | 11/27 | 48 | 473 |  |
| 132 | /rate-receipt | 13 | +3 | 4/10 | 48 | 480 |  |
| 133 | warm resume | 597 | +57 | 4/5 | 150 | 479 |  |
| 134 | cold relaunch | 1522 | +221 | 31/54 | 200 | 315 | 1 errors; start 1239ms |
| 135 | about | 12 | +1 | 9/23 | 69 | 317 |  |
| 136 | audit screen | 33 | +8 | 72/242 | 46 | 318 |  |
| 137 | audit 0 min | 0 | 0 | 20/23 | 81 | 785 |  |
| 138 | audit 2 min | 0 | 0 | 1264/1571 | 93 | 997 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 694/899 | 93 | 1125 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 313/423 | 81 | 1227 | 57 errors |
| 141 | audit 6 min | 0 | 0 | 181/234 | 93 | 1172 | 80 errors |
| 142 | audit 7 min | 0 |  | 1180/1493 | 93 | 1296 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 610/791 | 85 | 1370 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 126/165 | 89 | 1389 | 57 errors |
| 145 | audit 11 min | 0 |  | 655/884 | 85 | 1391 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 136/188 | 32 | 1416 |  |
| 147 | audit 14 min | 0 | 0 | 75/116 | 46 | 1287 |  |
| 148 | audit finished | 0 | 0 | 70/223 | 48 | 1423 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1428 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1434 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1419 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1421 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1419 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1419 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1420 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1421 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1423 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1421 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1424 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1422 |  |
| 161 | about for debug log | 12 | -1 | 15/33 | 48 | 1285 |  |
| 162 | debug log screen | 12 | 0 | 66/246 | 44 | 1282 |  |
| 163 | debug log uploaded | 0 | 0 | 25/35 | 69 | 1506 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19475): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7836 for commandId: blur
```

## Errors

### 1 open app
```
12-17 01:10:47.995 E/australianrates(14856): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 01:16:30.228 E/australianrates(19475): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 01:17:49.062 E/FrameTracker(19475): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 61 clear query and restore results
```
12-17 01:17:50.897 E/FrameTracker(19475): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	... 19 more
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at B3.h.doFrame(SourceFile:1)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.os.Looper.loop(Looper.java:294)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 01:17:59.304 E/unknown:MountItemDispatcher(19475): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 01:18:44.418 E/australianrates(21708): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-17 01:21:37.128 E/FrameTracker(21708): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 01:22:10.384 E/australianrates(24960): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 01:22:49.846 E/australianrates(25531): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 01:24:18.701 E/australianrates(26798): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 01:24:30.558 E/australianrates(27032): Not starting debugger since process cannot load the jdwp agent.
12-17 01:24:31.356 E/unknown:StateWrapperImpl(27032): Race between StateWrapperImpl destruction and updateState
12-17 01:24:31.364 E/unknown:StateWrapperImpl(27032): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-17 01:26:49.632 E/australianrates(28982): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 01:27:56.158 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10623.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":84.5,"liveStage:revision:verified:ms":82.9,"liveStage:Core asset:downloaded:ms":227.3,"liveStage:Core asset:hash-verified:ms":5.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":301.1,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":174,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":462.3,"liveStage:Details asset:downloaded:ms":1503.1,"liveStage:Details asset:hash-verified:ms":44,"liveStage:Details asset:native-inflated-and-te…
12-17 01:27:56.159 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:27:56.159 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:27:56.159 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:27:56.159 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:27:56.159 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:27:56.159 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:27:56.159 E/unknown:ReactNative(28982): _next@1:597307
```

### 139 audit 4 min
```
12-17 01:30:31.588 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10021.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":68.6,"preActionWaitMs":663.8,"preActionQuietWindowReused":false,"preAc…
12-17 01:30:31.590 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:30:31.590 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:30:31.590 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:30:31.590 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:30:31.590 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:30:31.590 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:30:31.590 E/unknown:ReactNative(28982): _next@1:597307
```

### 140 audit 5 min
```
12-17 01:31:43.584 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":970.2,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:state-11","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":243.8,"preActionWaitMs":3.5,"preActionQuietWindowReus…
12-17 01:31:43.585 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:31:43.585 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:31:43.585 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:31:43.585 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:31:43.585 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:31:43.585 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:31:43.585 E/unknown:ReactNative(28982): _next@1:597307
```

### 141 audit 6 min
```
12-17 01:32:40.234 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":10017.2,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionMs":0.1,"preActionWaitMs":124,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions…
12-17 01:32:40.235 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:32:40.235 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:32:40.235 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:32:40.235 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:32:40.235 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:32:40.235 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:32:40.235 E/unknown:ReactNative(28982): _next@1:597307
```

### 142 audit 7 min
```
12-17 01:33:23.623 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-first-pass.route.profile.profile.open","label":"route.profile: profile.open (first-pass)","kind":"journey","status":"fail","durationMs":930.9,"metrics":{"journeyId":"route.profile.profile.open","journeyLabel":"route.profile: profile.open","iteration":"cold","passId":"first-pass","scenarioId":"route.profile","semanticActionId":"profile.open","depth":0,"plannedExpectedPath":"/profile","expectedPath":"/profile","expectedSurface":"profile.filters","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":26.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":247.1,"forwardWorkMs":247.1,"navigationCommitMs":0,"firstReadyFrameMs":247.1,"firstReadyFrameObserved":true,"readinessMs":247.1,"backgrou…
12-17 01:33:23.626 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:33:23.626 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:33:23.626 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:33:23.626 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:33:23.626 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:33:23.626 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:33:23.626 E/unknown:ReactNative(28982): _next@1:597307
```

### 143 audit 9 min
```
12-17 01:35:54.351 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-repeat.route.lender.product.lender.open","label":"route.lender: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1665.6,"metrics":{"journeyId":"route.lender.product.lender.open","journeyLabel":"route.lender: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/MoveBank","expectedPath":"/bank/MoveBank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"MoveBank|de32ed1f-1b03-4344-9eb1-74266f4014dd|TRANS_AND_SAVINGS_ACCOUNTS|Express Saver:1:settled:history-deferred","renderRevisionAfter":"MoveBank|de32ed1f-1b03-4344-9eb1-74266f4014dd|TRANS_AND_SAVINGS_ACCOUNTS|Express Saver:1:se…
12-17 01:35:54.376 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:35:54.376 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:35:54.376 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:35:54.376 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:35:54.376 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:35:54.376 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:35:54.376 E/unknown:ReactNative(28982): _next@1:597307
```

### 144 audit 10 min
```
12-17 01:37:28.050 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":10017.2,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionMs":0.1,"preActionWaitMs":99.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retri…
12-17 01:37:28.051 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:37:28.051 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:37:28.051 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:37:28.051 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:37:28.051 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:37:28.051 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:37:28.051 E/unknown:ReactNative(28982): _next@1:597307
```

### 145 audit 11 min
```
12-17 01:38:02.550 E/ReactNativeJS(28982): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqvqr3b-bbab9633dbff623e","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":8033.7,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-17 01:38:02.551 E/unknown:ReactNative(28982): ?anon_0_@1:3900655
12-17 01:38:02.551 E/unknown:ReactNative(28982): ?anon_0_@1:3906460
12-17 01:38:02.551 E/unknown:ReactNative(28982): SyntheticError@1:165307
12-17 01:38:02.551 E/unknown:ReactNative(28982): Wrapper@1:165822
12-17 01:38:02.551 E/unknown:ReactNative(28982): _callSuper@1:150686
12-17 01:38:02.551 E/unknown:ReactNative(28982): _construct@1:166170
12-17 01:38:02.551 E/unknown:ReactNative(28982): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

