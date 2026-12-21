# App explorer: 1.0.594 (650)

**Real-use session ATTENTION vs 1.0.575: 0 broken, 9 friction, 4 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.4 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: "return from savings quote" content 2.3 s to 7.5 s
- Slower: Dropped frames 77% to 93% on "verify fixed was not applied"
- Slower: "start compare from rates" content 0.0 s to 3.0 s
- Slower: "return from two-rate comparison" content 2.6 s to 6.5 s

**Initial Rates readiness:** 34.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 14.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-21

Mode full | 168 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 22
Baseline 1.0.575
**Audit live: outcome failed | 1224 s | audit log 897398 bytes (audit-log.txt) https://paste.c-net.org/94097350-d24b-b197-991b-232b9d56b3e3 | debug log 6018306 bytes read from host https://paste.c-net.org/e975daa2-a9f6-5bb8-532b-c3c34c9bda19**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11157 | -8353 | 127/235 | 73 | 652 | 1 errors; start 2394ms |
| 2 | open Rates from Market | 11922 | +5629 | 208/396 | 65 | 721 | boot js-start 845607, layout-mounted 846175, cache-read 846449, hydrated 846590, splash-hide 846590, manifest 847453, resolved 847524, core-fetched 852124, core-saved 852734, browse-ready 852781, market-core 852858, details-start 855874, rows-prepared 866855, search-index-idle 866855, detail-filters-idle 866855, leading-requested 866855, last-intent 866855, last-pricing 867235, leading-scoped 877522, leading-page 877522, pricing-ready 878653, last-rows 878653, rates-ready 879572, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 57, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10637, filter-runs 2, filter-rows 37458, filter-yields 17, filter-ms 616, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 197 |
| 3 | open product | 56 | +10 | 12/28 | 97 | 742 |  |
| 4 | scroll product | 781 | -35 | 28/62 | 65 | 741 |  |
| 5 | scroll open fees and features | 703 | -47 | 31/57 | 65 | 818 |  |
| 6 | scroll open eligibility and constraints | 764 | +12 | 33/71 | 65 | 802 |  |
| 7 | scroll product sources | 767 | -21 | 23/60 | 73 | 959 |  |
| 8 | scroll past attributes to history | 765 | +27 | 26/61 | 65 | 689 |  |
| 9 | back to rates | 44 | +1 | 40/75 | 65 | 654 |  |
| 10 | scroll rates 1 | 785 | +27 | 31/58 | 77 | 671 |  |
| 11 | scroll rates 2 | 749 | -6 | 30/58 | 65 | 777 |  |
| 12 | scroll rates back | 701 | +5 |  |  | 805 |  |
| 13 | restore rates list after scrolls | 19 | -1 | 23/36 | 57 | 854 |  |
| 14 | open lenders | 42 | -7 | 23/29 | 150 | 811 |  |
| 15 | scroll lenders | 778 | -112 | 23/26 | 101 | 806 |  |
| 16 | back from lenders | 36 | -6 | 6/8 | 150 | 810 |  |
| 17 | switch to savings and see a priced account | 44 | -11 | 23/45 | 65 | 816 |  |
| 18 | open savings published catalogue from rates | 33 | -29 | 17/36 | 97 | 818 |  |
| 19 | back from savings catalogue | 36 | -12 | 19/35 | 81 | 831 |  |
| 20 | switch to term deposits and see a priced offer | 2868 | +2807 | 45/86 | 65 | 876 |  |
| 21 | open td published catalogue from rates | 4647 | +4597 | 19/41 | 73 | 861 |  |
| 22 | back from td catalogue | 40 | -5 | 23/33 | 73 | 895 |  |
| 23 | switch to home loans | 2325 | -60 | 9/12 | 101 | 936 |  |
| 24 | open filters | 37 | -13 | 23/30 | 109 | 925 |  |
| 25 | close filters | 33 | -16 | 7/10 | 105 | 923 |  |
| 26 | open market from rates changes | 38 | -26 | 29/64 | 53 | 930 |  |
| 27 | return to rates after changes | 35 | -10 | 17/29 | 101 | 932 |  |
| 28 | open market | 35 | -12 | 18/38 | 81 | 933 |  |
| 29 | open bank behaviour | 35 | -22 | 19/38 | 81 | 947 |  |
| 30 | compare responses to cuts | 40 | -8 | 7/16 | 48 | 944 |  |
| 31 | return from bank behaviour | 29 | -22 | 17/35 | 65 | 944 |  |
| 32 | open bank response fact sheet | 38 | -22 | 26/63 | 61 | 948 |  |
| 33 | verify and dismiss native bank response share | 13 | -3 | 11/16 | 121 | 946 |  |
| 34 | return from bank response fact sheet | 37 | -9 | 12/25 | 57 | 948 |  |
| 35 | open rba | 5047 | +2215 | 96/166 | 48 | 966 |  |
| 36 | scroll rba | 728 | -108 | 25/60 | 61 | 958 |  |
| 37 | back from rba | 71 | +26 | 9/21 | 53 | 961 |  |
| 38 | collapse market movers before sharing | 35 | -39 | 7/13 | 69 | 957 |  |
| 39 | open customer benefit ranks | 38 | -21 | 7/14 | 61 | 960 |  |
| 40 | collapse customer benefit before sharing | 35 | -14 | 5/14 | 40 | 958 |  |
| 41 | verify and dismiss native Market changes share | 13 | -7 | 22/41 | 81 | 961 |  |
| 42 | scroll market | 747 | -58 | 26/59 | 65 | 959 |  |
| 43 | open saved | 37 | -10 | 17/41 | 65 | 961 |  |
| 44 | open saved bonus planner | 42 | -40 | 8/13 | 65 | 960 |  |
| 45 | inspect savings switch costs | 35 | -89 | 7/14 | 48 | 963 |  |
| 46 | collapse savings switch costs | 47 | -65 | 7/12 | 48 | 961 |  |
| 47 | return to rates | 38 | -12 | 16/22 | 73 | 968 |  |
| 48 | verify Income Plus rate history | 46 | -64 | 21/36 | 150 | 658 | 1 errors |
| 49 | start category switch | 49 | -39 | 106/217 | 61 | 463 | boot js-start 1319922, layout-mounted 1320263, hydrated 1321324, splash-hide 1321324, cache-read 1322858, core-ready 1322876, manifest 1327002, resolved 1327019, rows-prepared 1328986, search-index-idle 1328986, detail-filters-idle 1328986, leading-requested 1328987, last-intent 1328987, last-pricing 1329807, leading-scoped 1333992, leading-page 1333992, pricing-ready 1334597, last-rows 1334597, rates-ready 1334940, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4297, filter-runs 2, filter-rows 37458, filter-yields 4, filter-ms 219, sort-runs 1, sort-rows 2128, sort-yields 1, sort-ms 71 |
| 50 | open term deposits | 5670 | -601 | 131/251 | 65 | 501 |  |
| 51 | verify term deposit rates | 747 | -40 | 30/49 | 77 | 498 |  |
| 52 | inspect term deposit quote | 43 | -2339 | 20/31 | 65 | 505 |  |
| 53 | return from term deposit quote | 37 | -14 | 14/24 | 69 | 509 |  |
| 54 | restore home loans | 44 | -4030 | 14/27 | 65 | 555 |  |
| 55 | start search from rates | 16 | 0 | 13/25 | 53 | 578 |  |
| 56 | open savings search | 3583 | +3532 | 77/153 | 61 | 723 |  |
| 57 | inspect savings quote | 69 | +14 | 37/77 | 69 | 559 |  |
| 58 | return from savings quote | 4369 | +4315 | 11/25 | 65 | 625 |  |
| 59 | search Macquarie | 163 | +39 | 36/50 | 109 | 643 |  |
| 60 | verify Macquarie result | 14 | -6 | 12/15 | 16 | 633 | 1 errors |
| 61 | clear query and restore results | 39 | -10 | 20/36 | 73 | 624 |  |
| 62 | return from savings search | 2793 | +2739 | 60/107 | 61 | 625 |  |
| 63 | start filter rollback | 13 | -5 | 12/25 | 48 | 656 | 29 errors |
| 64 | open mortgage filter draft | 3449 | +3390 | 24/28 | 250 | 649 |  |
| 65 | select fixed in draft | 36 | -6 | 11/14 | 89 | 641 |  |
| 66 | discard unsaved filter draft | 41 | -4 | 8/8 | 150 | 652 |  |
| 67 | verify fixed was not applied | 41 | -9 | 26/28 | 113 | 667 |  |
| 68 | close verified filter draft | 34 | -18 | 9/11 | 101 | 664 |  |
| 69 | start save from rates | 17 | -1 | 1/1 | 17 | 669 |  |
| 70 | open unsaved rate | 36 | -20 | 13/30 | 57 | 674 |  |
| 71 | save a rate | 48 | -5 | 19/21 | 150 | 668 |  |
| 72 | keep alerts off | 34 | -16 | 5/6 | 121 | 668 |  |
| 73 | leave saved product | 37 | -20 | 16/22 | 113 | 674 |  |
| 74 | restart with a saved rate | 9383 | -1453 | 99/194 | 85 | 333 | 1 errors; start 2047ms |
| 75 | verify saved rate after restart | 34 | -16 | 22/48 | 93 | 326 |  |
| 76 | dismiss update before saved product | 12 | -5 |  |  | 325 |  |
| 77 | open product from saved rates | 33 | -24 | 15/26 | 69 | 693 |  |
| 78 | remove saved rate | 34 | -14 | 6/13 | 61 | 679 |  |
| 79 | leave removed product | 40 | -6884 | 10/23 | 61 | 680 |  |
| 80 | follow browse rates recovery | 12408 | +7465 | 232/465 | 61 | 711 | boot js-start 1521856, layout-mounted 1522256, hydrated 1522490, splash-hide 1522490, cache-read 1526317, core-ready 1526382, market-core 1526642, manifest 1527884, resolved 1527903, post-refresh-wait 1528804, rows-prepared 1582900, search-index-idle 1582900, detail-filters-idle 1582900, leading-requested 1582900, last-intent 1582900, last-pricing 1583822, leading-scoped 1594829, leading-page 1594829, pricing-ready 1595830, last-rows 1595830, rates-ready 1596844, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 52, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11359, filter-runs 2, filter-rows 37458, filter-yields 19, filter-ms 692, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 204 |
| 81 | start compare from rates | 3107 | +3087 | 20/32 | 48 | 760 |  |
| 82 | enter selection mode | 39 | -1 | 10/18 | 48 | 739 |  |
| 83 | select first comparison rate | 42 | -2433 | 9/18 | 42 | 745 |  |
| 84 | select second comparison rate | 32 | -11 | 8/16 | 42 | 675 |  |
| 85 | open two-rate comparison | 40 | -6 | 19/34 | 89 | 817 |  |
| 86 | return from two-rate comparison | 4441 | +4394 | 19/34 | 65 | 883 |  |
| 87 | open savings profile | 13 | -4 | 11/29 | 61 | 660 |  |
| 88 | open savings features | 34 | -43 | 23/27 | 121 | 640 |  |
| 89 | require Card access | 39 | -45 | 11/16 | 61 | 637 |  |
| 90 | require PayID | 8805 | +2137 | 11/16 | 73 | 650 |  |
| 91 | require Unlimited transactions | 8887 | -2359 | 10/16 | 65 | 692 |  |
| 92 | require Bill payment | 8712 | -2622 | 11/16 | 65 | 776 |  |
| 93 | save four savings features | 8638 | -2563 | 10/15 | 93 | 778 |  |
| 94 | open savings rate kinds | 50 | +1 | 21/25 | 133 | 778 |  |
| 95 | choose ongoing savings | 37 | -50 | 13/21 | 65 | 796 |  |
| 96 | reconcile saved savings matches | 17 | +1 | 24/50 | 65 | 798 |  |
| 97 | narrow saved accounts to an empty search | 72 | -6692 | 83/125 | 117 | 802 |  |
| 98 | reset empty savings view | 37 | -20 | 14/33 | 53 | 802 | 1 errors |
| 99 | open a priced matching account | 34 | -15 | 17/35 | 48 | 812 | 1 errors |
| 100 | restore audit profile | 13 | -3 | 12/28 | 53 | 821 |  |
| 101 | clear audit requirements | 42 | 0 | 24/69 | 53 | 814 |  |
| 102 | leave savings profile | 8674 | -2485 | 14/25 | 65 | 792 |  |
| 103 | restore home loans rates | 59 | -37 | 91/176 | 69 | 825 |  |
| 104 | cold start | 1563 | -3096 | 31/60 | 129 | 324 | 1 errors; start 1123ms |
| 105 | /browse | 16 | -4 | 18/31 | 61 | 703 | boot js-start 1818388, layout-mounted 1818546, hydrated 1818547, splash-hide 1818547, cache-read 1820308, core-ready 1820320, market-core 1820360, manifest 1821484, resolved 1821495, post-refresh-wait 1821955, rows-prepared 1831921, search-index-idle 1831921, detail-filters-idle 1831921, leading-requested 1831921, last-intent 1831921, last-pricing 1832184, leading-scoped 1832916, leading-page 1832916, pricing-ready 1833379, last-rows 1833379, rates-ready 1833604, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 890, filter-runs 2, filter-rows 37458, filter-yields 21, filter-ms 116, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 37 |
| 106 | /watchlist | 14 | -3 | 12/21 | 57 | 756 |  |
| 107 | /market | 15 | -2198 | 13/21 | 53 | 737 |  |
| 108 | /tools | 16 | -2753 | 15/26 | 61 | 744 |  |
| 109 | /trends | 13 | -2 | 19/36 | 48 | 754 |  |
| 110 | /search | 14 | -13 | 22/36 | 133 | 677 |  |
| 111 | /banks | 17 | -2 | 34/50 | 85 | 780 |  |
| 112 | /bank-behaviour | 14 | -2 | 22/36 | 85 | 878 |  |
| 113 | /bank-rates | 14 | -21 | 17/34 | 61 | 917 |  |
| 114 | /categories | 18 | -2 | 24/45 | 77 | 678 |  |
| 115 | /catalogue | 13 | -3 | 29/50 | 85 | 672 |  |
| 116 | /compare | 16 | -2305 | 12/19 | 97 | 696 |  |
| 117 | /matches | 14 | -4 | 34/56 | 73 | 701 |  |
| 118 | /calculator | 14 | -173 | 12/27 | 53 | 708 |  |
| 119 | /projections | 15 | -8019 | 19/36 | 73 | 697 |  |
| 120 | /profile | 14 | -2 | 12/29 | 53 | 700 |  |
| 121 | /research | 15 | -2256 | 17/32 | 57 | 709 |  |
| 122 | /rba | 15 | +1 | 13/28 | 57 | 716 |  |
| 123 | /rba-response | 15 | 0 | 14/34 | 48 | 720 |  |
| 124 | /settings | 13 | -4 | 19/47 | 48 | 736 |  |
| 125 | /about | 14 | -4 | 9/29 | 46 | 731 |  |
| 126 | /terms | 12 | -6 | 12/28 | 44 | 746 |  |
| 127 | /privacy | 13 | -5 | 2/2 | 16 | 732 |  |
| 128 | /third-party-notices | 13 | -3 | 12/26 | 48 | 757 |  |
| 129 | /node | 14 | -2261 | 25/43 | 69 | 747 |  |
| 130 | /passthrough | 12 | -11 | 32/57 | 69 | 741 |  |
| 131 | /calculation-receipt | 13 | -6 | 11/29 | 48 | 742 |  |
| 132 | /rate-receipt | 12 | -5 | 6/11 | 73 | 741 |  |
| 133 | warm resume | 1007 | +681 | 4/6 | 300 | 739 | start 602ms |
| 134 | cold relaunch | 1477 | -3254 | 34/63 | 150 | 334 | 1 errors; start 1173ms |
| 135 | about | 14 | -4 | 13/23 | 65 | 331 |  |
| 136 | audit screen | 37 | -2 | 78/251 | 48 | 332 |  |
| 137 | audit 0 min | 0 | 0 | 19/27 | 85 | 811 |  |
| 138 | audit 1 min | 0 |  | 764/990 | 93 | 833 | 80 errors |
| 139 | audit 3 min | 0 |  | 445/542 | 89 | 1184 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 547/669 | 97 | 1123 | 80 errors |
| 141 | audit 6 min | 0 |  | 532/672 | 85 | 1134 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 347/432 | 85 | 1259 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 631/797 | 93 | 1213 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 256/317 | 93 | 1169 | 80 errors |
| 145 | audit 11 min | 0 |  | 141/157 | 89 | 1232 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 552/662 | 97 | 1294 | 80 errors |
| 147 | audit 14 min | 0 |  | 388/502 | 85 | 1278 | 80 errors |
| 148 | audit 15 min | 0 | 0 | 375/494 | 85 | 1433 | 80 errors |
| 149 | audit 16 min | 0 | 0 | 351/450 | 93 | 1451 | 80 errors |
| 150 | audit 17 min | 0 |  | 539/668 | 89 | 1382 | 80 errors |
| 151 | audit 19 min | 0 |  | 97/131 | 32 | 1398 |  |
| 152 | audit 20 min | 0 |  | 96/202 | 57 | 1439 |  |
| 153 | audit finished | 0 | 0 | 42/120 | 53 | 1439 |  |
| 154 | audit result 1 | 0 | 0 | 87/218 | 53 | 1443 |  |
| 155 | audit result 2 | 0 | 0 | 19/58 | 53 | 1434 |  |
| 156 | audit result 3 | 0 | 0 | 21/60 | 61 | 1437 |  |
| 157 | audit result 4 | 0 | 0 | 21/60 | 53 | 1435 |  |
| 158 | audit result 5 | 0 | 0 | 22/57 | 61 | 1438 |  |
| 159 | audit result 6 | 0 | 0 | 25/57 | 57 | 1439 |  |
| 160 | audit result 7 | 0 | 0 | 20/57 | 61 | 1437 |  |
| 161 | audit result 8 | 0 | 0 | 11/26 | 57 | 1437 |  |
| 162 | audit result 9 | 0 | 0 | 11/32 | 44 | 1441 |  |
| 163 | audit result 10 | 0 | 0 | 11/29 | 65 | 1438 |  |
| 164 | audit result 11 | 0 | 0 | 12/29 | 48 | 1441 |  |
| 165 | audit result 12 | 0 | 0 | 13/27 | 53 | 1442 |  |
| 166 | about for debug log | 17 | 0 | 26/59 | 57 | 1449 |  |
| 167 | debug log screen | 16 | -7 | 83/242 | 46 | 1463 |  |
| 168 | debug log uploaded | 0 | 0 | 23/33 | 77 | 1519 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22572): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8402 for commandId: blur
```

## Errors

### 1 open app
```
12-21 05:59:07.922 E/australianrates(16674): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-21 06:07:02.392 E/australianrates(22572): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-21 06:08:51.373 E/FrameTracker(22572): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	... 19 more
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at B3.h.doFrame(SourceFile:1)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.os.Handler.handleCallback(Handler.java:958)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.os.Looper.loop(Looper.java:294)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.os.Looper.loopOnce(Looper.java:205)
12-21 06:09:11.834 E/unknown:MountItemDispatcher(22572): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-21 06:10:24.390 E/australianrates(25352): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-21 06:14:25.328 E/FrameTracker(25352): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 99 open a priced matching account
```
12-21 06:14:29.416 E/FrameTracker(25352): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-21 06:15:21.467 E/australianrates(29239): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-21 06:20:50.015 E/australianrates( 1720): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 1 min
```
12-21 06:22:02.222 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9710.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":398.7,"liveStage:revision:verified:ms":100.3,"liveStage:Core asset:downloaded:ms":216.4,"liveStage:Core asset:hash-verified:ms":16.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":238.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":152.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":457.9,"liveStage:Details asset:downloaded:ms":1499.1,"liveStage:Details asset:hash-verified:ms":42.3,"liveStage:Details asset:native-inflated-an…
12-21 06:22:02.224 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:22:02.224 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:22:02.224 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:22:02.224 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:22:02.224 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:22:02.224 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:22:02.224 E/unknown:ReactNative( 1720): _next@1:598286
```

### 139 audit 3 min
```
12-21 06:23:50.699 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":2406.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1248.8,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1248.8,"firstReadyFrameObserved":true,"firstReadyFrameMs":304.9824629998766,"backgroundSettleMs":764,"destinationReadinessMs":305,"backgroundTasks":"Product details, Search index availability","backMs":175,"firstBackMs":127.9,"firstBackD…
12-21 06:23:50.733 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:23:50.733 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:23:50.733 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:23:50.733 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:23:50.733 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:23:50.733 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:23:50.733 E/unknown:ReactNative( 1720): _next@1:598286
```

### 140 audit 5 min
```
12-21 06:24:45.215 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":3406.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-26","actionMs":0.2,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-21 06:24:45.216 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:24:45.216 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:24:45.216 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:24:45.216 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:24:45.216 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:24:45.216 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:24:45.216 E/unknown:ReactNative( 1720): _next@1:598286
```

### 141 audit 6 min
```
12-21 06:26:57.456 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-first-pass.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":10026.6,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-21:3#BOQ Specialist|8b906e88-5c03-ee11-8f6e-00224814d330|RESIDENTIAL_MORTGAGES|Home Loan Banking Package|2#Connective Athena|connective-special-purpose-litedoc|RESIDENTIAL_MORTGAGES|Connective Athena Special Purpose (Lite Doc)","actionMs":441…
12-21 06:26:57.457 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:26:57.457 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:26:57.457 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:26:57.457 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:26:57.457 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:26:57.457 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:26:57.457 E/unknown:ReactNative( 1720): _next@1:598286
```

### 142 audit 7 min
```
12-21 06:27:55.276 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":978.2,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":190.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":124.5,"forwardWorkMs":124.5,"navigationCommitMs":0.1,"firstReadyFrameMs":124.5,"firstRe…
12-21 06:27:55.277 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:27:55.277 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:27:55.277 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:27:55.277 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:27:55.277 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:27:55.277 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:27:55.277 E/unknown:ReactNative( 1720): _next@1:598286
```

### 143 audit 8 min
```
12-21 06:28:52.292 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1383.7,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/BOQ%20Specialist%7C8b906e88-5c03-ee11-8f6e-00224814d330%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan%20Banking%20Package","expectedPath":"/product/BOQ%20Specialist%7C8b906e88-5c03-ee11-8f6e-00224814d330%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan%20Banking%20Package","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderR…
12-21 06:28:52.294 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:28:52.294 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:28:52.294 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:28:52.294 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:28:52.294 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:28:52.294 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:28:52.294 E/unknown:ReactNative( 1720): _next@1:598286
```

### 144 audit 10 min
```
12-21 06:30:43.325 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-first-pass.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (first-pass)","kind":"journey","status":"fail","durationMs":1929.8,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":742.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":280.3,"forwardWo…
12-21 06:30:43.326 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:30:43.326 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:30:43.326 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:30:43.326 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:30:43.326 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:30:43.326 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:30:43.326 E/unknown:ReactNative( 1720): _next@1:598286
```

### 145 audit 11 min
```
12-21 06:31:45.866 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10018.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":670.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-21 06:31:45.867 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:31:45.867 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:31:45.867 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:31:45.867 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:31:45.867 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:31:45.867 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:31:45.867 E/unknown:ReactNative( 1720): _next@1:598286
```

### 146 audit 12 min
```
12-21 06:32:49.603 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":10017.1,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":32,"actionRevisionAfter":33,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.1,"preActionWaitMs":670.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActi…
12-21 06:32:49.604 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:32:49.604 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:32:49.604 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:32:49.604 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:32:49.604 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:32:49.604 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:32:49.604 E/unknown:ReactNative( 1720): _next@1:598286
```

### 147 audit 14 min
```
12-21 06:34:54.426 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.route.receipt.receipt.back-to-product","label":"route.receipt: receipt.back-to-product (repeat)","kind":"journey","status":"fail","durationMs":1316,"metrics":{"journeyId":"route.receipt.receipt.back-to-product","journeyLabel":"route.receipt: receipt.back-to-product","iteration":"warm","passId":"repeat","scenarioId":"route.receipt","semanticActionId":"receipt.back-to-product","depth":1,"plannedExpectedPath":"/product/BOQ%20Specialist%7C8b906e88-5c03-ee11-8f6e-00224814d330%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan%20Banking%20Package","expectedPath":"/product/BOQ%20Specialist%7C8b906e88-5c03-ee11-8f6e-00224814d330%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan%20Banking%20Package","expectedSurface":"product.details","actionSource":"receipt.evidence","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisio…
12-21 06:34:54.427 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:34:54.427 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:34:54.427 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:34:54.427 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:34:54.427 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:34:54.427 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:34:54.427 E/unknown:ReactNative( 1720): _next@1:598286
```

### 148 audit 15 min
```
12-21 06:35:38.276 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1263.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BOQ%20Specialist%7C8b906e88-5c03-ee11-8f6e-00224814d330%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan%20Banking%20Package","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevis…
12-21 06:35:38.277 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:35:38.277 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:35:38.277 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:35:38.277 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:35:38.277 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:35:38.277 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:35:38.277 E/unknown:ReactNative( 1720): _next@1:598286
```

### 149 audit 16 min
```
12-21 06:36:39.692 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":8590.3,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":208.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
12-21 06:36:39.694 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:36:39.694 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:36:39.694 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:36:39.694 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:36:39.694 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:36:39.694 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:36:39.694 E/unknown:ReactNative( 1720): _next@1:598286
```

### 150 audit 17 min
```
12-21 06:37:51.579 E/ReactNativeJS( 1720): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxww0e84-ffcbde311529b2d4","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10019.6,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":126.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":904.9,"firstReadyFrameObserved":false,"re…
12-21 06:37:51.580 E/unknown:ReactNative( 1720): ?anon_0_@1:3961079
12-21 06:37:51.580 E/unknown:ReactNative( 1720): ?anon_0_@1:3966884
12-21 06:37:51.580 E/unknown:ReactNative( 1720): SyntheticError@1:166283
12-21 06:37:51.580 E/unknown:ReactNative( 1720): Wrapper@1:166798
12-21 06:37:51.580 E/unknown:ReactNative( 1720): _callSuper@1:151662
12-21 06:37:51.580 E/unknown:ReactNative( 1720): _construct@1:167146
12-21 06:37:51.580 E/unknown:ReactNative( 1720): _next@1:598286
```
**Rate evidence: findings** · Published edition app-payload-2026-12-21-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 137 | 8 / 1859 |
| Savings | 6 / 98 | 6 / 726 |
| TD | 9 / 84 | 9 / 626 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 343
CDR values within rate type and published term: value present 5038, source unit unverified 3, retail scope differs 9, retail scope unverified 15, source payment conflict 17, retail payment corroborated 26, source payment unverified 623, unmatched scope 11, value absent 9
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

