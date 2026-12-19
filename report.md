# App explorer: 1.0.584 (640)

**Real-use session ATTENTION vs 1.0.575: 0 broken, 3 friction, 3 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "start search from rates" content 0.0 s to 2.7 s
- Slower: "inspect savings quote" content 3.4 s to 5.7 s
- Slower: "return from two-rate comparison" content 2.6 s to 4.5 s

**Initial Rates readiness:** 28.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 9.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #129 /node: 17.0 s loading capture window · loading samples at least 15.1 s apart · 20.3 s without confirming that loading cleared
- #113 /bank-rates: 19.0 s loading capture window · loading samples at least 17.0 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 162 steps | crashes 0 | step failures 3 | settle timeouts 2 | steps with JS/native errors 19
Baseline 1.0.575
**Audit live: outcome unverified | runner: stalled at 2,853 / 2,854 | 1514 s | audit log not uploaded | debug log 5999311 bytes read from host https://paste.c-net.org/ada2f409-1971-2f98-dd41-b77276e5b818**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 10646 | -8864 | 92/219 | 61 | 648 | 1 errors; start 1789ms |
| 2 | open Rates from Market | 6152 | -141 | 127/294 | 61 | 711 | boot js-start 771175, layout-mounted 771376, cache-read 771539, hydrated 771872, splash-hide 771872, manifest 772957, resolved 772982, core-fetched 776382, core-saved 776798, browse-ready 776845, market-core 776984, details-start 779730, rows-prepared 791277, search-index-idle 791277, detail-filters-idle 791277, leading-requested 791277, last-intent 791277, last-pricing 791618, leading-scoped 798510, leading-page 798510, pricing-ready 799216, last-rows 799216, rates-ready 799997, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7194, filter-runs 2, filter-rows 37409, filter-yields 16, filter-ms 469, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 216 |
| 3 | open product | 25 | -21 | 13/29 | 85 | 743 |  |
| 4 | scroll product | 721 | -95 | 23/61 | 53 | 738 |  |
| 5 | scroll open fees and features | 5479 | +4729 | 37/114 | 53 | 752 |  |
| 6 | scroll open eligibility and constraints | 743 | -9 | 25/61 | 57 | 900 |  |
| 7 | scroll product sources | 754 | -34 | 20/63 | 61 | 931 |  |
| 8 | scroll past attributes to history | 752 | +14 | 23/62 | 69 | 923 |  |
| 9 | back to rates | 38 | -5 | 37/76 | 65 | 647 |  |
| 10 | scroll rates 1 | 3159 | +2401 | 37/74 | 65 | 682 |  |
| 11 | scroll rates 2 | 759 | +4 | 24/49 | 61 | 808 |  |
| 12 | scroll rates back | 695 | -1 |  |  | 794 |  |
| 13 | restore rates list after scrolls | 11 | -9 | 16/51 | 46 | 809 |  |
| 14 | open lenders | 29 | -20 | 19/24 | 121 | 801 |  |
| 15 | scroll lenders | 715 | -175 | 24/28 | 97 | 797 |  |
| 16 | back from lenders | 33 | -9 | 8/10 | 133 | 812 |  |
| 17 | switch to savings and see a priced account | 32 | -23 | 17/43 | 53 | 813 |  |
| 18 | open savings published catalogue from rates | 29 | -33 | 17/40 | 81 | 814 |  |
| 19 | back from savings catalogue | 32 | -16 | 18/35 | 81 | 831 |  |
| 20 | switch to term deposits and see a priced offer | 3076 | +3015 | 41/96 | 61 | 876 |  |
| 21 | open td published catalogue from rates | 33 | -17 | 21/46 | 69 | 858 |  |
| 22 | back from td catalogue | 36 | -9 | 18/37 | 77 | 895 |  |
| 23 | switch to home loans | 30 | -2355 | 7/12 | 81 | 941 |  |
| 24 | open filters | 33 | -17 | 20/29 | 113 | 923 |  |
| 25 | close filters | 28 | -21 | 6/10 | 85 | 922 |  |
| 26 | open market from rates changes | 34 | -30 | 22/65 | 53 | 929 |  |
| 27 | return to rates after changes | 29 | -16 | 13/24 | 97 | 932 |  |
| 28 | open market | 34 | -13 | 15/32 | 57 | 932 |  |
| 29 | open bank behaviour | 34 | -23 | 20/35 | 101 | 947 |  |
| 30 | compare responses to cuts | 33 | -15 | 5/15 | 42 | 943 |  |
| 31 | return from bank behaviour | 32 | -19 | 16/34 | 65 | 943 |  |
| 32 | open bank response fact sheet | 31 | -29 | 21/49 | 61 | 947 |  |
| 33 | verify and dismiss native bank response share | 11 | -5 | 9/24 | 101 | 946 |  |
| 34 | return from bank response fact sheet | 37 | -9 | 10/27 | 53 | 948 |  |
| 35 | open rba | 2477 | -355 | 50/126 | 48 | 964 |  |
| 36 | scroll rba | 746 | -90 | 21/64 | 61 | 958 |  |
| 37 | back from rba | 30 | -15 | 5/21 | 40 | 961 |  |
| 38 | collapse market movers before sharing | 30 | -44 | 4/16 | 36 | 957 |  |
| 39 | open customer benefit ranks | 31 | -28 | 4/16 | 44 | 960 |  |
| 40 | collapse customer benefit before sharing | 27 | -22 | 5/15 | 32 | 959 |  |
| 41 | verify and dismiss native Market changes share | 10 | -10 | 22/67 | 65 | 961 |  |
| 42 | scroll market | 797 | -8 | 20/57 | 57 | 960 |  |
| 43 | open saved | 31 | -16 | 15/33 | 61 | 961 |  |
| 44 | open saved bonus planner | 29 | -53 | 6/15 | 44 | 960 |  |
| 45 | inspect savings switch costs | 29 | -95 | 7/14 | 46 | 961 |  |
| 46 | collapse savings switch costs | 31 | -81 | 7/14 | 38 | 961 |  |
| 47 | return to rates | 33 | -17 | 13/23 | 69 | 968 |  |
| 48 | verify Income Plus rate history | 70 | -40 | 17/30 | 250 | 673 | 1 errors |
| 49 | start category switch | 53 | -35 | 84/195 | 61 | 461 | boot js-start 1220474, layout-mounted 1220680, hydrated 1220997, splash-hide 1220997, cache-read 1222763, core-ready 1222779, manifest 1226363, resolved 1226374, rows-prepared 1231145, search-index-idle 1231145, detail-filters-idle 1231145, leading-requested 1231145, last-intent 1231145, last-pricing 1231958, leading-scoped 1235728, leading-page 1235728, pricing-ready 1236255, last-rows 1236255, rates-ready 1236560, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3834, filter-runs 1, filter-rows 12661, filter-yields 2, filter-ms 147, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 65 |
| 50 | open term deposits | 5864 | -407 | 99/229 | 61 | 497 |  |
| 51 | verify term deposit rates | 753 | -34 | 23/56 | 57 | 501 |  |
| 52 | inspect term deposit quote | 35 | -2347 | 14/33 | 61 | 511 |  |
| 53 | return from term deposit quote | 29 | -22 | 12/24 | 61 | 517 |  |
| 54 | restore home loans | 33 | -4041 | 16/33 | 53 | 559 |  |
| 55 | start search from rates | 54 | +38 | 80/176 | 61 | 489 |  |
| 56 | open savings search | 32 | -19 | 13/34 | 57 | 602 |  |
| 57 | inspect savings quote | 2162 | +2107 | 12/29 | 57 | 592 |  |
| 58 | return from savings quote | 33 | -21 | 10/27 | 53 | 594 |  |
| 59 | search Macquarie | 84 | -40 | 47/63 | 117 | 606 |  |
| 60 | verify Macquarie result | 12 | -8 | 9/14 | 16 | 597 | 2 errors |
| 61 | clear query and restore results | 28 | -21 | 14/24 | 53 | 610 |  |
| 62 | return from savings search | 2761 | +2707 | 40/76 | 61 | 632 |  |
| 63 | start filter rollback | 13 | -5 | 13/28 | 48 | 676 | 29 errors |
| 64 | open mortgage filter draft | 35 | -24 | 21/28 | 117 | 651 |  |
| 65 | select fixed in draft | 32 | -10 | 10/13 | 89 | 666 |  |
| 66 | discard unsaved filter draft | 34 | -11 | 7/9 | 101 | 660 |  |
| 67 | verify fixed was not applied | 29 | -21 | 21/26 | 121 | 651 |  |
| 68 | close verified filter draft | 28 | -24 | 7/10 | 113 | 649 |  |
| 69 | start save from rates | 10 | -8 | 1/1 | 16 | 647 |  |
| 70 | open unsaved rate | 30 | -26 | 11/31 | 57 | 663 |  |
| 71 | save a rate | 31 | -22 | 19/25 | 150 | 655 |  |
| 72 | keep alerts off | 31 | -19 | 5/6 | 117 | 655 |  |
| 73 | leave saved product | 29 | -28 | 11/26 | 61 | 659 |  |
| 74 | restart with a saved rate | 5241 | -5595 | 72/163 | 73 | 338 | 1 errors; start 1824ms |
| 75 | verify saved rate after restart | 29 | -21 | 22/48 | 81 | 338 |  |
| 76 | dismiss update before saved product | 11 | -6 |  |  | 317 |  |
| 77 | open product from saved rates | 28 | -29 | 15/29 | 57 | 692 |  |
| 78 | remove saved rate | 35 | -13 | 7/16 | 44 | 684 |  |
| 79 | leave removed product | 31 | -6893 | 12/25 | 69 | 685 |  |
| 80 | follow browse rates recovery | 9323 | +4380 | 169/427 | 61 | 724 | boot js-start 1411124, layout-mounted 1411335, hydrated 1411644, splash-hide 1411644, cache-read 1414861, core-ready 1414923, market-core 1415055, manifest 1416144, resolved 1416231, post-refresh-wait 1417110, rows-prepared 1470343, search-index-idle 1470343, detail-filters-idle 1470343, leading-requested 1470343, last-intent 1470343, last-pricing 1471411, leading-scoped 1480474, leading-page 1480474, pricing-ready 1481167, last-rows 1481167, rates-ready 1482060, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9139, filter-runs 2, filter-rows 37409, filter-yields 19, filter-ms 526, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 270 |
| 81 | start compare from rates | 12 | -8 | 11/25 | 46 | 739 |  |
| 82 | enter selection mode | 30 | -10 | 8/17 | 48 | 738 |  |
| 83 | select first comparison rate | 40 | -2435 | 7/15 | 48 | 743 |  |
| 84 | select second comparison rate | 32 | -11 | 39/86 | 57 | 683 |  |
| 85 | open two-rate comparison | 30 | -16 | 19/35 | 89 | 827 |  |
| 86 | return from two-rate comparison | 2174 | +2127 | 18/34 | 69 | 645 |  |
| 87 | open savings profile | 10 | -7 | 8/27 | 53 | 626 |  |
| 88 | open savings features | 29 | -48 | 20/25 | 150 | 625 |  |
| 89 | require Card access | 32 | -52 | 11/16 | 57 | 626 |  |
| 90 | require PayID | 29 | -6639 | 11/13 | 77 | 618 |  |
| 91 | require Unlimited transactions | 31 | -11215 | 10/16 | 57 | 622 |  |
| 92 | require Bill payment | 32 | -11302 | 10/17 | 65 | 627 |  |
| 93 | save four savings features | 27 | -11174 | 11/16 | 97 | 624 |  |
| 94 | open savings rate kinds | 31 | -18 | 21/28 | 150 | 624 |  |
| 95 | choose ongoing savings | 26 | -61 | 14/21 | 81 | 647 |  |
| 96 | reconcile saved savings matches | 14 | -2 | 22/61 | 53 | 650 |  |
| 97 | narrow saved accounts to an empty search | 26 | -6738 | 68/90 | 109 | 656 |  |
| 98 | reset empty savings view | 28 | -29 | 10/20 | 48 | 667 |  |
| 99 | open a priced matching account | 28 | -21 | 20/36 | 48 | 682 | 1 errors |
| 100 | restore audit profile | 12 | -4 | 7/26 | 44 | 682 |  |
| 101 | clear audit requirements | 36 | -6 | 19/69 | 53 | 682 |  |
| 102 | leave savings profile | 35 | -11124 | 12/26 | 61 | 800 |  |
| 103 | restore home loans rates | 6012 | +5916 | 134/291 | 61 | 602 | 1 errors; boot js-start 1640700, layout-mounted 1640931, hydrated 1641804, splash-hide 1641804, cache-read 1644204, core-ready 1644268, rows-prepared 1645068, search-index-idle 1645068, detail-filters-idle 1645068, leading-requested 1645068, last-pricing 1645068, leading-scoped 1647232, leading-page 1647232, pricing-ready 1647613, last-rows 1647613, rates-ready 1647748, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 22, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1976, filter-runs 2, filter-rows 37409, filter-yields 4, filter-ms 63, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 20 |
| 104 | cold start | 1266 | -3393 | 28/54 | 150 | 321 | 1 errors; start 1057ms |
| 105 | /browse | 13 | -7 | 14/25 | 65 | 701 | boot js-start 1656988, layout-mounted 1657130, hydrated 1657130, splash-hide 1657130, cache-read 1658590, core-ready 1658600, market-core 1658631, manifest 1659593, resolved 1659610, post-refresh-wait 1659937, rows-prepared 1669650, search-index-idle 1669650, detail-filters-idle 1669650, leading-requested 1669650, last-intent 1669650, last-pricing 1669876, leading-scoped 1670386, leading-page 1670386, pricing-ready 1670718, last-rows 1670718, rates-ready 1670887, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 678, filter-runs 2, filter-rows 37409, filter-yields 17, filter-ms 88, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 33 |
| 106 | /watchlist | 10 | -7 | 9/19 | 48 | 708 |  |
| 107 | /market | 11 | -2202 | 10/17 | 61 | 712 |  |
| 108 | /tools | 27 | -2742 | 13/32 | 200 | 276 | 1 errors |
| 109 | /trends | 10 | -5 | 15/33 | 53 | 247 |  |
| 110 | /search | 14 | -13 | 28/48 | 109 | 613 | boot js-start 1694291, layout-mounted 1694424, hydrated 1694424, splash-hide 1694424, cache-read 1696029, core-ready 1696040, rows-prepared 1696221, search-index-idle 1696221, detail-filters-idle 1696221, last-intent 1696221, manifest 1699319, resolved 1699339, post-refresh-wait 1699668, leading-requested 1718621, last-pricing 1718732, leading-scoped 1719667, leading-page 1719667, pricing-ready 1719991, last-rows 1719991, rates-ready 1720205, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 952, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37409, filter-yields 5, filter-ms 93, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 19 |
| 111 | /banks | 12 | -7 | 24/41 | 97 | 625 |  |
| 112 | /bank-behaviour | 11 | -5 | 20/38 | 65 | 633 |  |
| 113 | /bank-rates | 21146 | +21111 | 15/35 | 53 | 673 | no settle |
| 114 | /categories | 14 | -6 | 25/42 | 73 | 801 |  |
| 115 | /catalogue | 12 | -4 | 23/42 | 85 | 581 |  |
| 116 | /compare | 2135 | -186 | 13/18 | 89 | 578 |  |
| 117 | /matches | 10 | -8 | 27/55 | 77 | 555 |  |
| 118 | /calculator | 167 | -20 | 17/30 | 200 | 236 | 1 errors |
| 119 | /projections | 29 | -8005 | 17/30 | 300 | 246 | 3 errors |
| 120 | /profile | 12 | -4 | 9/26 | 57 | 225 |  |
| 121 | /research | 10 | -2261 | 14/35 | 46 | 342 |  |
| 122 | /rba | 10 | -4 | 6/24 | 81 | 357 |  |
| 123 | /rba-response | 11 | -4 | 15/40 | 48 | 354 |  |
| 124 | /settings | 12 | -5 | 8/28 | 57 | 364 |  |
| 125 | /about | 11 | -7 | 8/28 | 44 | 352 |  |
| 126 | /terms | 10 | -8 | 8/27 | 46 | 352 |  |
| 127 | /privacy | 11 | -7 |  |  | 351 |  |
| 128 | /third-party-notices | 11 | -5 | 7/28 | 46 | 355 |  |
| 129 | /node | 22292 | +20017 | 18/31 | 129 | 720 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 12 | -11 | 25/57 | 69 | 716 |  |
| 131 | /calculation-receipt | 13 | -6 | 10/27 | 48 | 606 |  |
| 132 | /rate-receipt | 11 | -6 | 5/12 | 48 | 725 |  |
| 133 | warm resume | 827 | +501 | 4/5 | 65 | 715 | start 460ms |
| 134 | cold relaunch | 1105 | -3626 | 28/55 | 109 | 333 | 1 errors; start 920ms |
| 135 | about | 11 | -7 | 6/25 | 36 | 321 |  |
| 136 | audit screen | 27 | -12 | 56/261 | 38 | 321 |  |
| 137 | audit 0 min | 0 | 0 | 16/24 | 85 | 784 |  |
| 138 | audit 2 min | 0 | 0 | 1162/1592 | 81 | 1181 | 80 errors |
| 139 | audit 3 min | 0 |  | 871/1142 | 85 | 1241 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 304/427 | 73 | 1330 | 57 errors |
| 141 | audit 6 min | 0 |  | 987/1303 | 85 | 1286 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 726/963 | 85 | 1423 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 318/445 | 73 | 1558 | 76 errors |
| 144 | audit 10 min | 0 | 0 | 764/1040 | 85 | 1502 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 201/274 | 28 | 1530 |  |
| 146 | audit 13 min | 0 | 0 | 55/86 | 48 | 1348 |  |
| 147 | audit 14 min | 0 |  | 30/49 | 48 | 1528 |  |
| 148 | audit 15 min | 0 | 0 |  |  | 1552 |  |
| 149 | audit 16 min | 0 | 0 |  |  | 1563 |  |
| 150 | audit 17 min | 0 |  |  |  | 1357 |  |
| 151 | audit 18 min | 0 |  |  |  | 1374 |  |
| 152 | audit 19 min | 0 |  |  |  | 1388 |  |
| 153 | audit 21 min | 0 |  |  |  | 1400 |  |
| 154 | audit 22 min | 0 |  |  |  | 1403 |  |
| 155 | audit 23 min | 0 |  |  |  | 1416 |  |
| 156 | audit 24 min | 0 |  |  |  | 1447 |  |
| 157 | audit 25 min | 0 |  |  |  | 1453 |  |
| 158 | audit stalled | 0 |  |  |  | 1461 | stalled at 2,853 / 2,854 |
| 159 | audit finished | 0 | 0 |  |  | 1464 | no uploaded log URL (stalled at 2,853 / 2,854) |
| 160 | about for debug log | 10 | -7 | 13/30 | 48 | 1495 |  |
| 161 | debug log screen | 11 | -12 | 51/256 | 34 | 1487 |  |
| 162 | debug log uploaded | 0 | 0 | 25/35 | 73 | 1505 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21459): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 01:53:12.112 E/australianrates(15623): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 02:00:41.243 E/australianrates(21459): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 02:02:24.600 E/FrameTracker(21459): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 02:02:26.643 E/FrameTracker(21459): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	... 19 more
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at B3.h.doFrame(SourceFile:1)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.os.Looper.loop(Looper.java:294)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 02:02:45.518 E/unknown:MountItemDispatcher(21459): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 02:03:51.967 E/australianrates(24195): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-19 02:07:07.680 E/FrameTracker(24195): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-19 02:07:41.467 E/australianrates(27477): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold start
```
12-19 02:07:58.576 E/australianrates(27740): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-19 02:08:35.678 E/australianrates(28316): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-19 02:10:32.037 E/australianrates(29866): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-19 02:10:47.725 E/australianrates(30123): Not starting debugger since process cannot load the jdwp agent.
12-19 02:10:48.597 E/unknown:StateWrapperImpl(30123): Race between StateWrapperImpl destruction and updateState
12-19 02:10:48.598 E/unknown:StateWrapperImpl(30123): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-19 02:13:48.356 E/australianrates(32529): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-19 02:14:57.402 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8626.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":238.7,"liveStage:revision:verified:ms":52.3,"liveStage:Core asset:downloaded:ms":247.1,"liveStage:Core asset:hash-verified:ms":16.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":287.2,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":144.1,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":404.5,"liveStage:Details asset:downloaded:ms":1383.5,"liveStage:Details asset:hash-verified:ms":72.4,"liveStage:Details asset:native-inflated-and…
12-19 02:14:57.403 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:14:57.403 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:14:57.403 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:14:57.403 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:14:57.403 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:14:57.403 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:14:57.403 E/unknown:ReactNative(32529): _next@1:598254
```

### 139 audit 3 min
```
12-19 02:17:22.747 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1415.5,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-52","actionMs":323.8,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-19 02:17:22.747 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:17:22.747 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:17:22.747 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:17:22.747 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:17:22.747 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:17:22.747 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:17:22.747 E/unknown:ReactNative(32529): _next@1:598254
```

### 140 audit 5 min
```
12-19 02:19:03.097 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1015.2,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":276.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":79.8,"forwardWorkMs":79.8,"navigationCommitMs":0,"firstReadyFrameMs":79.8,"firstReadyF…
12-19 02:19:03.098 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:19:03.098 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:19:03.098 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:19:03.098 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:19:03.098 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:19:03.098 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:19:03.098 E/unknown:ReactNative(32529): _next@1:598254
```

### 141 audit 6 min
```
12-19 02:19:46.591 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1216.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bank%20of%20us%7CTerm_Investment%7CTERM_DEPOSITS%7CFIXED%20TERM%20INVESTMENT","expectedPath":"/product/Bank%20of%20us%7CTerm_Investment%7CTERM_DEPOSITS%7CFIXED%20TERM%20INVESTMENT","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/produ…
12-19 02:19:46.592 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:19:46.592 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:19:46.592 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:19:46.592 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:19:46.592 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:19:46.592 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:19:46.592 E/unknown:ReactNative(32529): _next@1:598254
```

### 142 audit 8 min
```
12-19 02:21:39.789 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":4039.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-13","actionMs":63.4,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQu…
12-19 02:21:39.790 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:21:39.790 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:21:39.790 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:21:39.790 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:21:39.790 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:21:39.790 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:21:39.790 E/unknown:ReactNative(32529): _next@1:598254
```

### 143 audit 9 min
```
12-19 02:23:08.197 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":1051.5,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-19:d38217486a1e…:state-13","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":256.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,…
12-19 02:23:08.198 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:23:08.198 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:23:08.198 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:23:08.198 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:23:08.198 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:23:08.198 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:23:08.198 E/unknown:ReactNative(32529): _next@1:598254
```

### 144 audit 10 min
```
12-19 02:23:59.897 E/ReactNativeJS(32529): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtsayy2-f6ee9b2d8988bca2","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":6282.3,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":108.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
12-19 02:23:59.898 E/unknown:ReactNative(32529): ?anon_0_@1:3956718
12-19 02:23:59.898 E/unknown:ReactNative(32529): ?anon_0_@1:3962523
12-19 02:23:59.898 E/unknown:ReactNative(32529): SyntheticError@1:166251
12-19 02:23:59.898 E/unknown:ReactNative(32529): Wrapper@1:166766
12-19 02:23:59.898 E/unknown:ReactNative(32529): _callSuper@1:151630
12-19 02:23:59.898 E/unknown:ReactNative(32529): _construct@1:167114
12-19 02:23:59.898 E/unknown:ReactNative(32529): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 9 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 58, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 342
CDR values within rate type and published term: value present 5184, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 358, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

