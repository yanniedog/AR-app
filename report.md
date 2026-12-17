# App explorer: 1.0.564 (620)

**Real-use session FAIL vs 1.0.561: 1 broken, 12 friction, 2 slower**

- Broken: Screen never settled on "open mortgage filter draft"
- Friction: No reaction for at least 4.4 s after "open Rates from Market"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.5 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "open savings features"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 8.6 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: "compare responses to cuts" content 2.2 s to 6.8 s
- Slower: "open mortgage filter draft again" content 0.0 s to 6.3 s

**Initial Rates readiness:** 139.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 11.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
**Audit live: outcome failed | 986 s | audit log 895893 bytes (audit-log.txt) https://paste.c-net.org/92ded1ad-30b5-87a6-7849-0abb33269245 | debug log 5992145 bytes read from host https://paste.c-net.org/58f6bc4b-0308-8a38-ba46-118aee19b561**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18159 | -1478 | 172/265 | 81 | 506 | 1 errors; start 2442ms |
| 2 | open Rates from Market | 9577 | -1185 | 67/103 | 81 | 505 |  |
| 3 | open product | 43 | -1 | 16/28 | 97 | 532 |  |
| 4 | scroll product | 721 | -52 | 28/56 | 69 | 525 |  |
| 5 | scroll open fees and features | 753 | -3 | 13/30 | 65 | 524 |  |
| 6 | scroll open eligibility and constraints | 772 | -3 | 31/60 | 73 | 525 |  |
| 7 | scroll product sources | 740 | -2596 | 49/83 | 69 | 613 |  |
| 8 | scroll past attributes to history | 752 | +14 | 31/56 | 81 | 642 |  |
| 9 | back to rates | 43 | +2 | 14/22 | 73 | 646 |  |
| 10 | scroll rates 1 | 792 | +26 | 33/54 | 77 | 653 |  |
| 11 | scroll rates 2 | 752 | -45 | 21/38 | 77 | 646 |  |
| 12 | scroll rates back | 683 | -11 |  |  | 657 |  |
| 13 | restore rates list after scrolls | 12 | -2 | 13/20 | 81 | 666 |  |
| 14 | open lenders | 5154 | -2214 | 26/32 | 150 | 701 | boot js-start 693701, layout-mounted 694145, cache-read 694316, hydrated 694665, splash-hide 694665, manifest 695841, resolved 695894, core-fetched 701689, core-saved 702509, market-core 702580, details-start 702681, details-fetched 709081, suitability-built 710313, details-saved 710461, post-refresh-wait 712990, refresh-done 713777, rows-prepared 725962, search-index-idle 725962, detail-filters-idle 725962, leading-requested 725962, last-intent 725962, last-pricing 726181, leading-scoped 728960, leading-page 728960, pricing-ready 832637, last-rows 832637, rates-ready 833172, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4930, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 55841, filter-runs 3, filter-rows 50533, filter-yields 39, filter-ms 504, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 170 |
| 15 | scroll lenders | 860 | +15 | 18/21 | 125 | 676 |  |
| 16 | back from lenders | 31 | -4 | 8/9 | 105 | 675 |  |
| 17 | switch to savings and see a priced account | 44 | -10 | 42/62 | 69 | 691 |  |
| 18 | open savings published catalogue from rates | 34 | -1 | 25/39 | 85 | 688 |  |
| 19 | back from savings catalogue | 34 | +1 | 19/32 | 85 | 708 |  |
| 20 | switch to term deposits and see a priced offer | 43 | -3015 | 53/88 | 69 | 731 |  |
| 21 | open td published catalogue from rates | 29 | -4 | 21/34 | 85 | 719 |  |
| 22 | back from td catalogue | 38 | -3 | 20/33 | 85 | 736 |  |
| 23 | switch to home loans | 36 | -5 | 9/14 | 65 | 775 |  |
| 24 | open filters | 42 | -1 | 24/29 | 150 | 779 |  |
| 25 | close filters | 38 | -3 | 7/9 | 117 | 751 |  |
| 26 | open market from rates changes | 44 | +4 | 23/45 | 61 | 756 |  |
| 27 | return to rates after changes | 34 | -3 | 18/24 | 97 | 765 |  |
| 28 | open market | 37 | -2 | 19/32 | 73 | 769 |  |
| 29 | open bank behaviour | 32 | -4504 | 19/35 | 93 | 778 |  |
| 30 | compare responses to cuts | 4354 | +4312 | 6/16 | 36 | 791 |  |
| 31 | return from bank behaviour | 35 | -7 | 21/34 | 73 | 775 |  |
| 32 | open bank response fact sheet | 31 | -9 | 28/54 | 77 | 782 |  |
| 33 | verify and dismiss native bank response share | 12 | -4 | 13/23 | 150 | 781 |  |
| 34 | return from bank response fact sheet | 37 | -5 | 15/25 | 61 | 780 |  |
| 35 | open rba | 2572 | -53 | 86/107 | 57 | 795 |  |
| 36 | scroll rba | 748 | -5 | 28/58 | 61 | 787 |  |
| 37 | back from rba | 30 | -15 | 12/19 | 57 | 788 |  |
| 38 | collapse market movers before sharing | 34 | -2 | 7/14 | 53 | 786 |  |
| 39 | open customer benefit ranks | 36 | -2 | 8/15 | 48 | 788 |  |
| 40 | collapse customer benefit before sharing | 30 | -10 | 9/14 | 57 | 787 |  |
| 41 | verify and dismiss native Market changes share | 13 | -1 | 19/38 | 57 | 790 |  |
| 42 | scroll market | 809 | +52 | 23/39 | 73 | 788 |  |
| 43 | open saved | 31 | -6 | 15/29 | 69 | 789 |  |
| 44 | open saved bonus planner | 31 | -14 | 6/15 | 48 | 788 |  |
| 45 | inspect savings switch costs | 35 | +1 | 8/11 | 61 | 790 |  |
| 46 | collapse savings switch costs | 39 | 0 | 8/15 | 65 | 790 |  |
| 47 | return to rates | 33 | 0 | 17/23 | 81 | 763 |  |
| 48 | verify Income Plus rate history | 37 | -2702 | 21/29 | 250 | 248 | 1 errors |
| 49 | start category switch | 12 | -19 | 109/177 | 77 | 395 | boot js-start 1050200, layout-mounted 1050766, hydrated 1051895, splash-hide 1051895, cache-read 1053642, core-ready 1053661, rows-prepared 1057248, search-index-idle 1057248, detail-filters-idle 1057248, leading-requested 1057248, last-intent 1057248, last-pricing 1058472, manifest 1059061, resolved 1059170, leading-scoped 1061580, leading-page 1061580, pricing-ready 1062025, last-rows 1062025, rates-ready 1062205, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 2, pricing-scope-ms 2776, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 92, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 26 |
| 50 | open term deposits | 4043 | -1612 | 146/233 | 73 | 438 |  |
| 51 | verify term deposit rates | 780 | +19 | 32/55 | 69 | 493 |  |
| 52 | inspect term deposit quote | 41 | -6619 | 23/42 | 57 | 519 |  |
| 53 | return from term deposit quote | 37 | -4 | 13/23 | 61 | 522 |  |
| 54 | restore home loans | 2772 | -800 | 52/82 | 77 | 578 |  |
| 55 | start search from rates | 14 | 0 | 12/20 | 61 | 579 |  |
| 56 | open savings search | 61 | +21 | 46/78 | 77 | 583 |  |
| 57 | inspect savings quote | 32 | -9 | 19/32 | 65 | 592 |  |
| 58 | return from savings quote | 37 | -3 | 13/24 | 69 | 587 |  |
| 59 | search Macquarie | 101 | +51 | 51/64 | 150 | 602 |  |
| 60 | verify Macquarie result | 13 | -1 | 13/15 | 16 | 593 | 2 errors |
| 61 | clear query and restore results | 40 | -7 | 26/36 | 61 | 608 |  |
| 62 | return from savings search | 3369 | +290 | 65/96 | 73 | 643 |  |
| 63 | start filter rollback | 17 | +3 | 13/19 | 53 | 654 | 29 errors |
| 64 | open mortgage filter draft | 22172 | -189 | 23/27 | 150 | 629 | no settle |
| 65 | open mortgage filter draft again | 6467 | +6431 | 2/5 | 32 | 661 |  |
| 66 | select fixed in draft | 38 | -3 | 10/11 | 129 | 669 |  |
| 67 | discard unsaved filter draft | 34 | -1 | 6/9 | 121 | 676 |  |
| 68 | verify fixed was not applied | 36 | -2 | 22/26 | 150 | 685 |  |
| 69 | close verified filter draft | 32 | -3 | 8/9 | 85 | 649 |  |
| 70 | start save from rates | 16 | 0 | 1/1 | 16 | 651 |  |
| 71 | open unsaved rate | 42 | +1 | 15/29 | 81 | 663 |  |
| 72 | save a rate | 36 | -5 | 18/20 | 200 | 653 |  |
| 73 | keep alerts off | 36 | +1 | 5/5 | 101 | 652 |  |
| 74 | leave saved product | 38 | +7 | 13/23 | 69 | 664 |  |
| 75 | restart with a saved rate | 11713 | +1201 | 171/270 | 81 | 326 | 1 errors; start 2429ms |
| 76 | verify saved rate after restart | 37 | -1 | 32/51 | 89 | 333 |  |
| 77 | dismiss update before saved product | 12 | 0 |  |  | 328 |  |
| 78 | open product from saved rates | 40 | +5 | 14/23 | 150 | 372 |  |
| 79 | remove saved rate | 48 | +5 | 8/15 | 38 | 438 |  |
| 80 | leave removed product | 38 | +4 | 13/23 | 73 | 413 |  |
| 81 | follow browse rates recovery | 12520 | -362 | 76/121 | 73 | 557 |  |
| 82 | start compare from rates | 14 | 0 | 12/23 | 53 | 572 |  |
| 83 | enter selection mode | 34 | -11 | 7/16 | 48 | 564 |  |
| 84 | select first comparison rate | 38 | -9 | 8/15 | 48 | 586 |  |
| 85 | select second comparison rate | 38 | -10 | 8/16 | 57 | 579 |  |
| 86 | open two-rate comparison | 32 | -8 | 21/32 | 109 | 595 |  |
| 87 | return from two-rate comparison | 32 | -6 | 19/30 | 81 | 600 |  |
| 88 | open savings profile | 12 | -1 | 12/24 | 65 | 600 |  |
| 89 | open savings features | 6578 | -117 | 23/26 | 150 | 602 |  |
| 90 | require Card access | 32 | -14 | 12/16 | 97 | 603 |  |
| 91 | require PayID | 8657 | -160 | 13/16 | 65 | 611 |  |
| 92 | require Unlimited transactions | 30 | -4 | 10/15 | 77 | 616 |  |
| 93 | require Bill payment | 10924 | -58 | 11/14 | 85 | 642 |  |
| 94 | save four savings features | 31 | -6 | 10/15 | 101 | 630 |  |
| 95 | open savings rate kinds | 10931 | -49 | 20/22 | 150 | 633 |  |
| 96 | choose ongoing savings | 31 | -7 | 13/15 | 125 | 632 |  |
| 97 | reconcile saved savings matches | 4320 | -2823 | 30/50 | 73 | 651 | boot js-start 1240543, layout-mounted 1240920, hydrated 1241420, splash-hide 1241420, cache-read 1248091, core-ready 1248143, market-core 1248404, manifest 1249804, resolved 1249832, post-refresh-wait 1250593, details-cache-read 1288692, suitability-built 1288692, rows-prepared 1302629, search-index-idle 1302629, detail-filters-idle 1302629, leading-requested 1302629, last-intent 1302629, last-pricing 1303607, leading-scoped 1305948, leading-page 1305948, pricing-ready 1418302, rates-ready 1418302, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2509, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 29147 |
| 98 | narrow saved accounts to an empty search | 45 | -128 | 101/121 | 121 | 651 |  |
| 99 | reset empty savings view | 34 | -4 | 18/24 | 65 | 652 |  |
| 100 | open a priced matching account | 31 | -8 | 18/32 | 65 | 662 | 1 errors |
| 101 | restore audit profile | 13 | -1 | 13/27 | 57 | 666 |  |
| 102 | clear audit requirements | 32 | -7 | 33/61 | 65 | 663 |  |
| 103 | leave savings profile | 10898 | -2329 | 13/26 | 69 | 654 |  |
| 104 | restore home loans rates | 16 | +2 | 58/76 | 73 | 675 |  |
| 105 | cold start | 4474 | -204 | 29/51 | 150 | 312 | 1 errors; start 1398ms |
| 106 | /browse | 16 | +1 | 16/28 | 97 | 492 | boot js-start 1474307, layout-mounted 1474465, hydrated 1474548, splash-hide 1474548, cache-read 1476598, core-ready 1476620, market-core 1476667, manifest 1478181, resolved 1478195, post-refresh-wait 1478559, rows-prepared 1488877, search-index-idle 1488877, detail-filters-idle 1488877, leading-requested 1488877, last-intent 1488877, last-pricing 1489193, leading-scoped 1489921, leading-page 1489921, pricing-ready 1490488, last-rows 1490488, rates-ready 1490773, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 948, filter-runs 2, filter-rows 37739, filter-yields 26, filter-ms 141, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 58 |
| 107 | /watchlist | 12 | -1 | 9/20 | 57 | 490 |  |
| 108 | /market | 4340 | -109 | 18/31 | 65 | 547 |  |
| 109 | /tools | 2718 | +96 | 23/31 | 300 | 263 | 1 errors |
| 110 | /trends | 12 | -3 | 16/31 | 69 | 228 |  |
| 111 | /search | 19 | -23 | 38/51 | 97 | 407 | boot js-start 1516898, layout-mounted 1517072, hydrated 1517072, splash-hide 1517072, cache-read 1519394, core-ready 1519409, rows-prepared 1519650, search-index-idle 1519650, detail-filters-idle 1519650, last-intent 1519650, manifest 1522754, resolved 1522790, post-refresh-wait 1523183, leading-requested 1538216, last-pricing 1538351, leading-scoped 1539609, leading-page 1539609, pricing-ready 1541070, last-rows 1541070, rates-ready 1541246, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2375, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 77, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 25 |
| 112 | /banks | 13 | -3 | 29/43 | 101 | 461 |  |
| 113 | /bank-behaviour | 12 | -1 | 23/34 | 89 | 527 |  |
| 114 | /bank-rates | 4375 | -107 | 17/31 | 57 | 588 |  |
| 115 | /categories | 14 | 0 | 26/39 | 89 | 596 |  |
| 116 | /catalogue | 12 | -2 | 34/47 | 97 | 586 |  |
| 117 | /compare | 11 | -3 | 15/18 | 93 | 583 |  |
| 118 | /matches | 139 | +126 | 32/53 | 81 | 589 |  |
| 119 | /calculator | 2486 | +2359 | 15/25 | 250 | 245 | 1 errors |
| 120 | /projections | 7511 | -21 | 18/27 | 350 | 301 | 1 errors |
| 121 | /profile | 11 | -2 | 12/23 | 81 | 254 |  |
| 122 | /research | 22 | +7 | 19/31 | 57 | 312 |  |
| 123 | /rba | 16 | -1 | 10/23 | 81 | 352 |  |
| 124 | /rba-response | 12 | -1 | 19/33 | 69 | 347 |  |
| 125 | /settings | 11 | -3 | 13/25 | 65 | 351 |  |
| 126 | /about | 12 | -1 | 12/25 | 61 | 350 |  |
| 127 | /terms | 11 | -1 | 15/24 | 61 | 357 |  |
| 128 | /privacy | 12 | -6043 |  |  | 353 |  |
| 129 | /third-party-notices | 12 | -1 | 13/24 | 57 | 356 |  |
| 130 | /node | 2178 | -19 | 23/40 | 150 | 503 | boot js-start 1627459, layout-mounted 1627618, hydrated 1627821, splash-hide 1627821, cache-read 1630153, core-ready 1630183, manifest 1632837, resolved 1633449, post-refresh-wait 1633913, rows-prepared 1725244, search-index-idle 1725244, detail-filters-idle 1725244, leading-requested 1725244, last-intent 1725244, pricing-ready 1725975, last-catalogue 1725975, details-cache-read 1730540, suitability-built 1730541, rates-ready 1730651, pricing-starts 1 |
| 131 | /passthrough | 4395 | +4380 | 32/56 | 93 | 506 |  |
| 132 | /calculation-receipt | 11 | -4518 | 11/25 | 61 | 508 |  |
| 133 | /rate-receipt | 13 | -2 | 5/10 | 65 | 514 |  |
| 134 | warm resume | 1005 | +625 | 3/5 | 113 | 521 |  |
| 135 | cold relaunch | 4132 | -581 | 30/44 | 200 | 349 | 1 errors; start 1240ms |
| 136 | about | 14 | +2 | 10/22 | 81 | 334 |  |
| 137 | audit screen | 32 | -9 | 100/228 | 61 | 332 |  |
| 138 | audit 0 min | 0 | 0 | 24/28 | 77 | 802 |  |
| 139 | audit 2 min | 0 | 0 | 1303/1566 | 101 | 1026 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 770/951 | 101 | 1125 | 80 errors |
| 141 | audit 5 min | 0 |  | 360/425 | 89 | 1205 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 151/189 | 105 | 1145 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 892/1052 | 105 | 1182 | 80 errors |
| 144 | audit 9 min | 0 | 0 | 722/883 | 101 | 1246 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 131/166 | 81 | 1255 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 375/470 | 97 | 1430 | 80 errors |
| 147 | audit 13 min | 0 |  | 751/916 | 105 | 1404 | 80 errors |
| 148 | audit 14 min | 0 | 0 | 163/219 | 38 | 1440 |  |
| 149 | audit 15 min | 0 | 0 | 66/83 | 61 | 1285 |  |
| 150 | audit finished | 0 | 0 | 110/201 | 65 | 1431 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1424 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1426 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1426 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1424 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1428 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1426 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1429 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1426 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1426 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1430 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1427 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1430 |  |
| 163 | about for debug log | 11778 | +11762 | 20/39 | 48 | 1286 |  |
| 164 | debug log screen | 16 | +1 | 98/228 | 57 | 1293 |  |
| 165 | debug log uploaded | 0 | 0 | 25/30 | 97 | 1512 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19930): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7986 for commandId: blur
```

## Errors

### 1 open app
```
12-17 05:47:59.158 E/australianrates(15311): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 05:53:55.563 E/australianrates(19930): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 05:55:22.595 E/FrameTracker(19930): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 05:55:24.220 E/FrameTracker(19930): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	... 19 more
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at B3.h.doFrame(SourceFile:1)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.os.Looper.loop(Looper.java:294)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 05:55:36.682 E/unknown:MountItemDispatcher(19930): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-17 05:57:05.875 E/australianrates(22557): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-17 06:00:22.737 E/FrameTracker(22557): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-17 06:01:00.220 E/australianrates(25855): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-17 06:01:43.201 E/australianrates(26467): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-17 06:03:18.442 E/australianrates(27773): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-17 06:03:33.519 E/australianrates(28026): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-17 06:06:03.330 E/australianrates(30052): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-17 06:07:14.582 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13592.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":374.7,"liveStage:revision:verified:ms":65.1,"liveStage:Core asset:downloaded:ms":245.3,"liveStage:Core asset:hash-verified:ms":3.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":307.7,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":194.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":817.1,"liveStage:Details asset:downloaded:ms":2020.3,"liveStage:Details asset:hash-verified:ms":44,"liveStage:Details asset:native-inflated-and…
12-17 06:07:14.584 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:07:14.584 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:07:14.584 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:07:14.584 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:07:14.584 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:07:14.584 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:07:14.584 E/unknown:ReactNative(30052): _next@1:597399
```

### 140 audit 4 min
```
12-17 06:09:45.103 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10023.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":87.1,"preActionWaitMs":654.6,"preActionQuietWindowReused":fal…
12-17 06:09:45.104 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:09:45.104 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:09:45.104 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:09:45.104 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:09:45.104 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:09:45.104 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:09:45.104 E/unknown:ReactNative(30052): _next@1:597399
```

### 141 audit 5 min
```
12-17 06:11:22.178 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1299.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Woolworths%20Team%20Bank%7C7Months%7CTERM_DEPOSITS%7C7%20MONTHS","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"202…
12-17 06:11:22.180 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:11:22.180 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:11:22.180 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:11:22.180 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:11:22.180 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:11:22.180 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:11:22.180 E/unknown:ReactNative(30052): _next@1:597399
```

### 142 audit 6 min
```
12-17 06:12:14.478 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1346.6,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Woolworths%20Team%20Bank%7C7Months%7CTERM_DEPOSITS%7C7%20MONTHS","expectedPath":"/product/Woolworths%20Team%20Bank%7C7Months%7CTERM_DEPOSITS%7C7%20MONTHS","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence"…
12-17 06:12:14.479 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:12:14.479 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:12:14.479 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:12:14.479 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:12:14.479 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:12:14.479 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:12:14.479 E/unknown:ReactNative(30052): _next@1:597399
```

### 143 audit 7 min
```
12-17 06:13:13.194 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-first-pass.route.profile.profile.open","label":"route.profile: profile.open (first-pass)","kind":"journey","status":"fail","durationMs":946.6,"metrics":{"journeyId":"route.profile.profile.open","journeyLabel":"route.profile: profile.open","iteration":"cold","passId":"first-pass","scenarioId":"route.profile","semanticActionId":"profile.open","depth":0,"plannedExpectedPath":"/profile","expectedPath":"/profile","expectedSurface":"profile.filters","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":66.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":236.3,"forwardWorkMs":236.3,"navigationCommitMs":0,"firstReadyFrameMs":236.2,"firstReadyFrameObserved":true,"readinessMs":236.2,"backgrou…
12-17 06:13:13.195 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:13:13.195 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:13:13.195 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:13:13.195 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:13:13.195 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:13:13.195 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:13:13.195 E/unknown:ReactNative(30052): _next@1:597399
```

### 144 audit 9 min
```
12-17 06:14:48.687 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10022.8,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":208.7,"preActionWaitMs":1.2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-17 06:14:48.689 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:14:48.689 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:14:48.689 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:14:48.689 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:14:48.689 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:14:48.689 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:14:48.689 E/unknown:ReactNative(30052): _next@1:597399
```

### 145 audit 10 min
```
12-17 06:16:29.535 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":1679.6,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Regional%20Australia%20Bank%7C8fa9fb51-9f4d-4d3f-b586-f9b48c25287d%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings%20Account","expectedPath":"/product/Regional%20Australia%20Bank%7C8fa9fb51-9f4d-4d3f-b586-f9b48c25287d%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":621,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"v…
12-17 06:16:29.536 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:16:29.536 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:16:29.536 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:16:29.536 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:16:29.536 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:16:29.536 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:16:29.536 E/unknown:ReactNative(30052): _next@1:597399
```

### 146 audit 11 min
```
12-17 06:16:51.594 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1434.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Woolworths%20Team%20Bank%7C7Months%7CTERM_DEPOSITS%7C7%20MONTHS","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-17:b2…
12-17 06:16:51.596 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:16:51.596 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:16:51.596 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:16:51.596 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:16:51.596 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:16:51.596 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:16:51.596 E/unknown:ReactNative(30052): _next@1:597399
```

### 147 audit 13 min
```
12-17 06:18:14.178 E/ReactNativeJS(30052): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr5pvgk-49cd87aa2e89d9d8","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10002.8,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-17 06:18:14.179 E/unknown:ReactNative(30052): ?anon_0_@1:3906313
12-17 06:18:14.179 E/unknown:ReactNative(30052): ?anon_0_@1:3912118
12-17 06:18:14.179 E/unknown:ReactNative(30052): SyntheticError@1:165399
12-17 06:18:14.179 E/unknown:ReactNative(30052): Wrapper@1:165914
12-17 06:18:14.179 E/unknown:ReactNative(30052): _callSuper@1:150778
12-17 06:18:14.179 E/unknown:ReactNative(30052): _construct@1:166262
12-17 06:18:14.179 E/unknown:ReactNative(30052): _next@1:597399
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

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

