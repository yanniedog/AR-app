# App explorer: 1.0.567 (623)

**Real-use session ATTENTION vs 1.0.564: 0 broken, 8 friction, 5 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "restore rates list after scrolls" content 0.0 s to 2.8 s
- Slower: "open saved bonus planner" content 0.0 s to 2.3 s
- Slower: "start category switch" content 0.0 s to 2.2 s
- Slower: "start search from rates" content 0.0 s to 2.1 s
- Slower: "select second comparison rate" content 2.5 s to 5.2 s

**Initial Rates readiness:** 32.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 161 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 18
Baseline 1.0.564
**Audit live: outcome failed | 784 s | audit log 885361 bytes (audit-log.txt) https://paste.c-net.org/0b7580d2-5d52-b31b-bff2-99b446836fe4 | debug log 6016793 bytes read from host https://paste.c-net.org/bd1697b7-8005-26ba-d68a-cca200b127ce**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17786 | -373 | 158/294 | 73 | 606 | 1 errors; start 2317ms |
| 2 | open Rates from Market | 3971 | -5606 | 62/106 | 69 | 517 |  |
| 3 | open product | 44 | +1 | 16/27 | 65 | 545 | boot js-start 653644, layout-mounted 654020, cache-read 654099, hydrated 654278, splash-hide 654278, manifest 655454, resolved 655491, core-fetched 660891, core-saved 661727, market-core 661929, details-start 662044, details-fetched 667869, suitability-built 668899, details-saved 669009, post-refresh-wait 671401, refresh-done 671954, rows-prepared 678530, search-index-idle 678530, detail-filters-idle 678530, leading-requested 678530, last-intent 678530, last-pricing 679045, leading-scoped 681381, leading-page 681381, pricing-ready 686076, last-rows 686076, rates-ready 686341, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 317, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6732, filter-runs 2, filter-rows 37739, filter-yields 19, filter-ms 102, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 36 |
| 4 | scroll product | 736 | +15 | 22/62 | 57 | 536 |  |
| 5 | scroll open fees and features | 759 | +6 | 26/63 | 57 | 535 |  |
| 6 | scroll open eligibility and constraints | 756 | -16 | 52/105 | 65 | 661 |  |
| 7 | scroll product sources | 777 | +37 | 23/62 | 57 | 649 |  |
| 8 | scroll past attributes to history | 760 | +8 | 24/59 | 69 | 689 |  |
| 9 | back to rates | 42 | -1 | 14/22 | 61 | 664 |  |
| 10 | scroll rates 1 | 762 | -30 | 35/58 | 65 | 665 |  |
| 11 | scroll rates 2 | 758 | +6 | 25/53 | 69 | 668 |  |
| 12 | scroll rates back | 683 | 0 |  |  | 664 |  |
| 13 | restore rates list after scrolls | 18 | +6 | 12/30 | 57 | 692 |  |
| 14 | open lenders | 30 | -5124 | 15/18 | 150 | 687 |  |
| 15 | scroll lenders | 862 | +2 | 23/26 | 113 | 682 |  |
| 16 | back from lenders | 28 | -3 | 8/10 | 200 | 684 |  |
| 17 | switch to savings and see a priced account | 80 | +36 | 29/47 | 77 | 701 |  |
| 18 | open savings published catalogue from rates | 31 | -3 | 21/37 | 93 | 699 |  |
| 19 | back from savings catalogue | 32 | -2 | 17/31 | 93 | 719 |  |
| 20 | switch to term deposits and see a priced offer | 3144 | +3101 | 61/98 | 73 | 764 |  |
| 21 | open td published catalogue from rates | 38 | +9 | 23/36 | 89 | 743 |  |
| 22 | back from td catalogue | 35 | -3 | 22/31 | 89 | 780 |  |
| 23 | switch to home loans | 2609 | +2573 | 8/13 | 97 | 848 |  |
| 24 | open filters | 40 | -2 | 20/23 | 200 | 835 |  |
| 25 | close filters | 29 | -9 | 6/10 | 105 | 834 |  |
| 26 | open market from rates changes | 33 | -11 | 31/62 | 69 | 847 |  |
| 27 | return to rates after changes | 33 | -1 | 18/27 | 113 | 787 |  |
| 28 | open market | 48 | +11 | 23/34 | 85 | 780 |  |
| 29 | open bank behaviour | 46 | +14 | 19/33 | 77 | 793 |  |
| 30 | compare responses to cuts | 55 | -4299 | 8/15 | 44 | 789 |  |
| 31 | return from bank behaviour | 38 | +3 | 16/33 | 81 | 788 |  |
| 32 | open bank response fact sheet | 33 | +2 | 30/56 | 65 | 791 |  |
| 33 | verify and dismiss native bank response share | 12 | 0 | 11/23 | 150 | 789 |  |
| 34 | return from bank response fact sheet | 42 | +5 | 14/27 | 69 | 791 |  |
| 35 | open rba | 2574 | +2 | 55/84 | 57 | 806 |  |
| 36 | scroll rba | 717 | -31 | 28/57 | 73 | 799 |  |
| 37 | back from rba | 55 | +25 | 8/20 | 57 | 801 |  |
| 38 | collapse market movers before sharing | 37 | +3 | 8/14 | 53 | 797 |  |
| 39 | open customer benefit ranks | 35 | -1 | 10/14 | 77 | 799 |  |
| 40 | collapse customer benefit before sharing | 32 | +2 | 7/14 | 48 | 798 |  |
| 41 | verify and dismiss native Market changes share | 13 | 0 | 25/59 | 81 | 801 |  |
| 42 | scroll market | 795 | -14 | 26/49 | 73 | 799 |  |
| 43 | open saved | 30 | -1 | 21/39 | 61 | 801 |  |
| 44 | open saved bonus planner | 41 | +10 | 10/14 | 57 | 800 |  |
| 45 | inspect savings switch costs | 40 | +5 | 8/13 | 73 | 801 |  |
| 46 | collapse savings switch costs | 37 | -2 | 7/14 | 57 | 801 |  |
| 47 | return to rates | 42 | +9 | 13/21 | 101 | 806 |  |
| 48 | verify Income Plus rate history | 2812 | +2775 | 20/29 | 200 | 360 | 1 errors |
| 49 | start category switch | 16 | +4 | 75/125 | 81 | 399 | boot js-start 1011527, layout-mounted 1011924, hydrated 1012036, splash-hide 1012036, cache-read 1014673, core-ready 1014693, manifest 1018382, resolved 1018413, rows-prepared 1019118, search-index-idle 1019118, detail-filters-idle 1019118, leading-requested 1019118, last-intent 1019118, last-pricing 1020144, leading-scoped 1022060, leading-page 1022060, pricing-ready 1022469, last-rows 1022469, rates-ready 1022707, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 20, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1917, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 106, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 36 |
| 50 | open term deposits | 3593 | -450 | 82/143 | 69 | 480 |  |
| 51 | verify term deposit rates | 739 | -41 | 31/53 | 65 | 568 |  |
| 52 | inspect term deposit quote | 43 | +2 | 16/31 | 81 | 562 |  |
| 53 | return from term deposit quote | 35 | -2 | 15/22 | 65 | 559 |  |
| 54 | restore home loans | 3300 | +528 | 57/92 | 69 | 577 |  |
| 55 | start search from rates | 15 | +1 | 14/25 | 57 | 591 |  |
| 56 | open savings search | 35 | -26 | 29/54 | 61 | 622 |  |
| 57 | inspect savings quote | 35 | +3 | 19/31 | 65 | 631 |  |
| 58 | return from savings quote | 38 | +1 | 12/22 | 73 | 632 |  |
| 59 | search Macquarie | 90 | -11 | 63/84 | 150 | 667 |  |
| 60 | verify Macquarie result | 17 | +4 | 8/15 | 16 | 657 | 2 errors |
| 61 | clear query and restore results | 36 | -4 | 19/34 | 57 | 675 |  |
| 62 | return from savings search | 40 | -3329 | 13/20 | 57 | 625 |  |
| 63 | start filter rollback | 13 | -4 | 12/32 | 48 | 645 | 29 errors |
| 64 | open mortgage filter draft | 41 | -22131 | 24/26 | 150 | 640 |  |
| 65 | select fixed in draft | 35 | -3 | 10/13 | 133 | 636 |  |
| 66 | discard unsaved filter draft | 37 | +3 | 6/8 | 133 | 638 |  |
| 67 | verify fixed was not applied | 32 | -4 | 24/27 | 150 | 642 |  |
| 68 | close verified filter draft | 38 | +6 | 7/10 | 101 | 641 |  |
| 69 | start save from rates | 11 | -5 | 1/1 | 16 | 638 |  |
| 70 | open unsaved rate | 33 | -9 | 15/29 | 77 | 653 |  |
| 71 | save a rate | 35 | -1 | 21/21 | 150 | 646 |  |
| 72 | keep alerts off | 39 | +3 | 3/4 | 125 | 645 |  |
| 73 | leave saved product | 39 | +1 | 13/25 | 81 | 651 |  |
| 74 | restart with a saved rate | 6624 | -5089 | 72/130 | 133 | 325 | 1 errors; start 2816ms |
| 75 | verify saved rate after restart | 36 | -1 | 23/49 | 73 | 334 |  |
| 76 | dismiss update before saved product | 11 | -1 |  |  | 319 |  |
| 77 | open product from saved rates | 68 | +28 | 15/27 | 125 | 379 |  |
| 78 | remove saved rate | 39 | -9 | 10/17 | 48 | 423 |  |
| 79 | leave removed product | 36 | -2 | 12/21 | 69 | 464 |  |
| 80 | follow browse rates recovery | 9951 | -2569 | 63/116 | 65 | 500 |  |
| 81 | start compare from rates | 13 | -1 | 13/23 | 48 | 596 | boot js-start 1144062, layout-mounted 1144552, hydrated 1145331, splash-hide 1145331, cache-read 1148199, core-ready 1148236, market-core 1148477, manifest 1149779, resolved 1149868, post-refresh-wait 1151070, details-cache-read 1186271, suitability-built 1186271, rows-prepared 1198935, search-index-idle 1198935, detail-filters-idle 1198935, leading-requested 1198935, last-intent 1198935, last-pricing 1200441, leading-scoped 1201692, leading-page 1201692, pricing-ready 1207108, last-rows 1207108, rates-ready 1207366, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 320, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6330, filter-runs 2, filter-rows 37739, filter-yields 19, filter-ms 106, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 82 | enter selection mode | 32 | -2 | 7/15 | 65 | 590 |  |
| 83 | select first comparison rate | 32 | -6 | 6/15 | 44 | 580 |  |
| 84 | select second comparison rate | 2222 | +2184 | 11/14 | 53 | 582 |  |
| 85 | open two-rate comparison | 32 | 0 | 19/36 | 101 | 601 |  |
| 86 | return from two-rate comparison | 34 | +2 | 18/31 | 69 | 603 |  |
| 87 | open savings profile | 12 | 0 | 12/27 | 61 | 606 |  |
| 88 | open savings features | 27 | -6551 | 20/25 | 150 | 596 |  |
| 89 | require Card access | 37 | +5 | 12/14 | 65 | 605 |  |
| 90 | require PayID | 6598 | -2059 | 12/17 | 73 | 631 |  |
| 91 | require Unlimited transactions | 32 | +2 | 11/16 | 85 | 658 |  |
| 92 | require Bill payment | 6461 | -4463 | 10/16 | 77 | 654 |  |
| 93 | save four savings features | 31 | 0 | 14/18 | 85 | 641 |  |
| 94 | open savings rate kinds | 8667 | -2264 | 22/28 | 150 | 645 |  |
| 95 | choose ongoing savings | 32 | +1 | 16/20 | 97 | 665 |  |
| 96 | reconcile saved savings matches | 4916 | +596 | 29/58 | 69 | 684 |  |
| 97 | narrow saved accounts to an empty search | 230 | +185 | 77/94 | 121 | 675 |  |
| 98 | reset empty savings view | 34 | 0 | 14/21 | 73 | 679 |  |
| 99 | open a priced matching account | 32 | +1 | 20/36 | 57 | 687 | 1 errors |
| 100 | restore audit profile | 12 | -1 | 10/27 | 69 | 686 | 1 errors |
| 101 | clear audit requirements | 31 | -1 | 25/63 | 57 | 688 |  |
| 102 | leave savings profile | 8790 | -2108 | 12/26 | 61 | 696 |  |
| 103 | restore home loans rates | 17 | +1 | 58/89 | 69 | 700 |  |
| 104 | cold start | 4112 | -362 | 30/57 | 200 | 344 | 1 errors; start 1096ms |
| 105 | /browse | 15 | -1 | 21/32 | 73 | 474 | boot js-start 1355636, layout-mounted 1355787, hydrated 1355808, splash-hide 1355808, cache-read 1357657, core-ready 1357669, market-core 1357709, manifest 1363848, resolved 1363868, post-refresh-wait 1364110, rows-prepared 1367517, search-index-idle 1367517, detail-filters-idle 1367517, leading-requested 1367517, last-intent 1367517, last-pricing 1367815, leading-scoped 1368549, leading-page 1368549, pricing-ready 1369037, last-rows 1369037, rates-ready 1369239, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 830, filter-runs 2, filter-rows 37739, filter-yields 18, filter-ms 96, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 106 | /watchlist | 13 | +1 | 9/20 | 57 | 511 |  |
| 107 | /market | 4371 | +31 | 15/37 | 53 | 507 |  |
| 108 | /tools | 7277 | +4559 | 15/27 | 350 | 310 | 1 errors |
| 109 | /trends | 13 | +1 | 12/29 | 57 | 229 |  |
| 110 | /search | 19 | 0 | 31/45 | 150 | 447 | boot js-start 1397368, layout-mounted 1397511, hydrated 1397655, splash-hide 1397655, cache-read 1399433, core-ready 1399446, rows-prepared 1399693, search-index-idle 1399693, detail-filters-idle 1399693, last-intent 1399693, manifest 1403048, resolved 1403070, post-refresh-wait 1403379, leading-requested 1421656, last-pricing 1421775, leading-scoped 1422847, leading-page 1422847, pricing-ready 1423313, last-rows 1423313, rates-ready 1423474, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1205, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 71, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 19 |
| 111 | /banks | 14 | +1 | 29/36 | 113 | 526 |  |
| 112 | /bank-behaviour | 12 | 0 | 21/37 | 85 | 579 |  |
| 113 | /bank-rates | 2159 | -2216 | 17/33 | 53 | 620 |  |
| 114 | /categories | 14 | 0 | 37/46 | 93 | 619 |  |
| 115 | /catalogue | 32 | +20 | 31/45 | 89 | 619 |  |
| 116 | /compare | 12 | +1 | 13/18 | 93 | 613 |  |
| 117 | /matches | 11 | -128 | 25/46 | 81 | 617 |  |
| 118 | /calculator | 55 | -2431 | 14/26 | 250 | 264 | 1 errors |
| 119 | /projections | 28 | -7483 | 16/26 | 250 | 278 | 1 errors |
| 120 | /profile | 11 | 0 | 9/22 | 61 | 255 |  |
| 121 | /research | 12 | -10 | 14/33 | 61 | 265 |  |
| 122 | /rba | 12 | -4 | 10/26 | 81 | 328 |  |
| 123 | /rba-response | 20 | +8 | 15/32 | 61 | 356 |  |
| 124 | /settings | 28 | +17 | 14/27 | 53 | 366 |  |
| 125 | /about | 14 | +2 | 8/25 | 48 | 366 |  |
| 126 | /terms | 4930 | +4919 | 18/36 | 53 | 393 |  |
| 127 | /privacy | 13 | +1 | 1/2 | 16 | 388 |  |
| 128 | /third-party-notices | 13 | +1 | 13/26 | 46 | 388 |  |
| 129 | /node | 2197 | +19 | 27/45 | 101 | 522 | boot js-start 1508610, layout-mounted 1508770, hydrated 1508921, splash-hide 1508921, cache-read 1511061, core-ready 1511127, manifest 1514119, resolved 1514191, post-refresh-wait 1514716, rows-prepared 1606974, search-index-idle 1606974, detail-filters-idle 1606974, leading-requested 1606974, last-intent 1606974, pricing-ready 1607705, last-catalogue 1607705, details-cache-read 1612681, suitability-built 1612681, rates-ready 1612780, pricing-starts 1 |
| 130 | /passthrough | 2216 | -2179 | 31/65 | 81 | 558 |  |
| 131 | /calculation-receipt | 12 | +1 | 11/27 | 48 | 565 |  |
| 132 | /rate-receipt | 13 | 0 | 8/12 | 57 | 553 |  |
| 133 | warm resume | 875 | -130 | 5/6 | 109 | 573 |  |
| 134 | cold relaunch | 4177 | +45 | 26/49 | 200 | 320 | 1 errors; start 1288ms |
| 135 | about | 14 | 0 | 9/23 | 57 | 323 |  |
| 136 | audit screen | 40 | +8 | 82/234 | 48 | 330 |  |
| 137 | audit 0 min | 0 | 0 | 24/29 | 81 | 798 |  |
| 138 | audit 2 min | 0 | 0 | 1426/1737 | 97 | 1095 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 749/965 | 97 | 1190 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 384/501 | 89 | 1311 | 80 errors |
| 141 | audit 6 min | 0 | 0 | 1319/1618 | 101 | 1339 | 80 errors |
| 142 | audit 8 min | 0 |  | 386/500 | 89 | 1302 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 1045/1317 | 97 | 1512 | 80 errors |
| 144 | audit 11 min | 0 | 0 | 107/136 | 34 | 1308 |  |
| 145 | audit 12 min | 0 |  | 117/173 | 42 | 1346 |  |
| 146 | audit finished | 0 | 0 | 110/222 | 65 | 1483 |  |
| 147 | audit result 1 | 0 | 0 |  |  | 1480 |  |
| 148 | audit result 2 | 0 | 0 |  |  | 1481 |  |
| 149 | audit result 3 | 0 | 0 |  |  | 1479 |  |
| 150 | audit result 4 | 0 | 0 |  |  | 1479 |  |
| 151 | audit result 5 | 0 | 0 |  |  | 1482 |  |
| 152 | audit result 6 | 0 | 0 |  |  | 1480 |  |
| 153 | audit result 7 | 0 | 0 |  |  | 1483 |  |
| 154 | audit result 8 | 0 | 0 |  |  | 1481 |  |
| 155 | audit result 9 | 0 | 0 |  |  | 1481 |  |
| 156 | audit result 10 | 0 | 0 |  |  | 1484 |  |
| 157 | audit result 11 | 0 | 0 |  |  | 1482 |  |
| 158 | audit result 12 | 0 | 0 |  |  | 1485 |  |
| 159 | about for debug log | 15 | -11763 | 15/29 | 53 | 1311 |  |
| 160 | debug log screen | 16 | 0 | 73/236 | 44 | 1311 |  |
| 161 | debug log uploaded | 0 | 0 | 23/28 | 101 | 1541 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19413): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8552 for commandId: blur
```

## Errors

### 1 open app
```
12-17 08:08:14.113 E/australianrates(14717): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 08:14:12.134 E/australianrates(19413): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 08:15:27.947 E/FrameTracker(19413): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 08:15:30.631 E/FrameTracker(19413): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	... 19 more
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at B3.h.doFrame(SourceFile:1)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.os.Looper.loop(Looper.java:294)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 08:15:40.384 E/unknown:MountItemDispatcher(19413): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 08:16:24.572 E/australianrates(21611): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-17 08:19:18.069 E/FrameTracker(21611): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 100 restore audit profile
```
12-17 08:19:22.438 E/FrameTracker(21611): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 08:19:57.089 E/australianrates(24641): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 08:20:38.852 E/australianrates(25252): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 08:22:15.545 E/australianrates(26595): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 08:22:30.020 E/australianrates(26832): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-17 08:25:00.072 E/australianrates(28820): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 08:26:08.570 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10614.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":255.9,"liveStage:revision:verified:ms":80.4,"liveStage:Core asset:downloaded:ms":223,"liveStage:Core asset:hash-verified:ms":12.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":258.9,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":174.4,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":663.9,"liveStage:Details asset:downloaded:ms":1522.8,"liveStage:Details asset:hash-verified:ms":58.4,"liveStage:Details asset:native-inflated-an…
12-17 08:26:08.572 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:26:08.572 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:26:08.572 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:26:08.572 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:26:08.572 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:26:08.572 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:26:08.572 E/unknown:ReactNative(28820): _next@1:598190
```

### 139 audit 4 min
```
12-17 08:28:39.577 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":2445.9,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":506.9,"preActionWaitMs":559.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"r…
12-17 08:28:39.588 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:28:39.588 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:28:39.588 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:28:39.588 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:28:39.588 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:28:39.588 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:28:39.588 E/unknown:ReactNative(28820): _next@1:598190
```

### 140 audit 5 min
```
12-17 08:29:55.877 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":970.2,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:state-11","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":246.8,"preActionWaitMs":1.1,"preActionQuietWindowReus…
12-17 08:29:55.878 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:29:55.878 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:29:55.878 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:29:55.878 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:29:55.878 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:29:55.878 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:29:55.878 E/unknown:ReactNative(28820): _next@1:598190
```

### 141 audit 6 min
```
12-17 08:30:43.844 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10005.5,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRea…
12-17 08:30:43.846 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:30:43.846 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:30:43.846 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:30:43.846 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:30:43.846 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:30:43.846 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:30:43.846 E/unknown:ReactNative(28820): _next@1:598190
```

### 142 audit 8 min
```
12-17 08:33:04.293 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"deep-repeat.route.lender.product.open","label":"route.lender: product.open (repeat)","kind":"journey","status":"fail","durationMs":1763.5,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/SWSbank%7CS9_SMF%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSMF%20Superannuation","expectedPath":"/product/SWSbank%7CS9_SMF%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSMF%20Superannuation","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":703,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":408.2,"forwardWo…
12-17 08:33:04.295 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:33:04.295 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:33:04.295 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:33:04.295 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:33:04.295 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:33:04.295 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:33:04.295 E/unknown:ReactNative(28820): _next@1:598190
```

### 143 audit 9 min
```
12-17 08:33:49.410 E/ReactNativeJS(28820): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxraokau-5d6c56e62cbf3d1f","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1332.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/SWSbank%7CS9_SMF%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSMF%20Superannuation","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-…
12-17 08:33:49.412 E/unknown:ReactNative(28820): ?anon_0_@1:3955505
12-17 08:33:49.412 E/unknown:ReactNative(28820): ?anon_0_@1:3961310
12-17 08:33:49.412 E/unknown:ReactNative(28820): SyntheticError@1:166187
12-17 08:33:49.412 E/unknown:ReactNative(28820): Wrapper@1:166702
12-17 08:33:49.412 E/unknown:ReactNative(28820): _callSuper@1:151566
12-17 08:33:49.412 E/unknown:ReactNative(28820): _construct@1:167050
12-17 08:33:49.412 E/unknown:ReactNative(28820): _next@1:598190
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 9 / 85 | 9 / 634 |

Visible tier observations: matched 56
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

