# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.575: 3 broken, 10 friction, 7 slower**

- Broken: 15.5 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "return from savings quote"
- Friction: No reaction for at least 20.0 s after "start save from rates"
- Friction: No reaction for at least 20.1 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "return from savings quote" content 2.3 s to 9.7 s
- Slower: "return from savings quote" reaction from 2.3 s to at least 4.5 s
- Slower: "start save from rates" content 0.0 s to 22.3 s
- Slower: "start save from rates" reaction from 2.1 s to at least 20.0 s
- Slower: Dropped frames 62% to 90% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 23.0 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.1 s

**Initial Rates readiness:** 37.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 15.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #109 /node: 17.5 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #93 /bank-rates: 19.9 s loading capture window · loading samples at least 17.8 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #109 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 148 steps | crashes 0 | step failures 5 | settle timeouts 5 | steps with JS/native errors 22
Baseline 1.0.575
**Audit live: outcome unverified | runner: result upload uncertain | 1240 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12996 | -6514 | 179/322 | 69 | 650 | 1 errors; start 2097ms |
| 2 | open Rates from Market | 12946 | +6653 | 253/438 | 69 | 713 | boot js-start 834874, layout-mounted 835203, cache-read 835450, hydrated 835544, splash-hide 835544, manifest 837489, resolved 837531, core-fetched 843098, core-saved 843815, browse-ready 843860, market-core 844020, details-start 847186, rows-prepared 858481, search-index-idle 858481, detail-filters-idle 858481, leading-requested 858481, last-intent 858481, last-pricing 858617, leading-scoped 870457, leading-page 870457, pricing-ready 871616, last-rows 871616, rates-ready 872680, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12481, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 699, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 251 |
| 3 | open product | 36 | -10 | 13/26 | 61 | 735 |  |
| 4 | scroll product | 729 | -87 | 25/58 | 65 | 737 |  |
| 5 | scroll open fees and features | 7811 | +7061 | 47/89 | 73 | 831 |  |
| 6 | scroll open eligibility and constraints | 6036 | +5284 | 47/81 | 69 | 914 |  |
| 7 | scroll product sources | 724 | -64 | 24/61 | 69 | 885 |  |
| 8 | scroll past attributes to history | 730 | -8 | 14/27 | 57 | 901 |  |
| 9 | back to rates | 40 | -3 | 35/65 | 69 | 665 |  |
| 10 | scroll rates 1 | 820 | +62 | 32/52 | 69 | 680 |  |
| 11 | scroll rates 2 | 708 | -47 | 17/31 | 65 | 784 |  |
| 12 | scroll rates back | 697 | +1 |  |  | 786 |  |
| 13 | restore rates list after scrolls | 14 | -6 | 29/48 | 65 | 792 |  |
| 14 | open lenders | 44 | -5 | 23/26 | 150 | 819 |  |
| 15 | scroll lenders | 843 | -47 | 22/23 | 117 | 789 |  |
| 16 | back from lenders | 39 | -3 | 7/9 | 200 | 787 |  |
| 17 | switch to savings and see a priced account | 42 | -13 | 31/53 | 77 | 799 |  |
| 18 | open savings published catalogue from rates | 38 | -24 | 19/37 | 81 | 801 |  |
| 19 | back from savings catalogue | 37 | -11 | 19/28 | 97 | 815 |  |
| 20 | switch to term deposits and see a priced offer | 43 | -18 | 41/65 | 73 | 858 |  |
| 21 | open td published catalogue from rates | 36 | -14 | 21/36 | 81 | 840 |  |
| 22 | back from td catalogue | 34 | -11 | 20/30 | 101 | 874 |  |
| 23 | switch to home loans | 42 | -2343 | 8/10 | 125 | 931 |  |
| 24 | open filters | 45 | -5 | 24/27 | 150 | 909 |  |
| 25 | close filters | 42 | -7 | 8/10 | 133 | 883 |  |
| 26 | open market from rates changes | 48 | -16 | 33/65 | 57 | 889 |  |
| 27 | return to rates after changes | 35 | -10 | 15/23 | 109 | 904 |  |
| 28 | open market | 50 | +3 | 22/33 | 77 | 866 |  |
| 29 | open bank behaviour | 36 | -21 | 20/32 | 97 | 869 |  |
| 30 | compare responses to cuts | 37 | -11 | 9/14 | 65 | 870 |  |
| 31 | return from bank behaviour | 42 | -9 | 18/33 | 77 | 866 |  |
| 32 | open bank response fact sheet | 33 | -27 | 29/60 | 65 | 869 |  |
| 33 | verify and dismiss native bank response share | 13 | -3 | 13/19 | 150 | 866 |  |
| 34 | return from bank response fact sheet | 39 | -7 | 12/23 | 69 | 867 |  |
| 35 | open rba | 2527 | -305 | 39/70 | 53 | 882 |  |
| 36 | scroll rba | 776 | -60 | 27/62 | 61 | 875 |  |
| 37 | back from rba | 37 | -8 | 8/21 | 57 | 877 |  |
| 38 | collapse market movers before sharing | 38 | -36 | 7/15 | 48 | 873 |  |
| 39 | open customer benefit ranks | 34 | -25 | 6/13 | 48 | 876 |  |
| 40 | collapse customer benefit before sharing | 36 | -13 | 8/15 | 48 | 875 |  |
| 41 | verify and dismiss native Market changes share | 13 | -7 | 27/61 | 61 | 877 |  |
| 42 | scroll market | 768 | -37 | 23/48 | 69 | 875 |  |
| 43 | open saved | 41 | -6 | 16/28 | 65 | 878 |  |
| 44 | open saved bonus planner | 40 | -42 | 9/14 | 53 | 876 |  |
| 45 | inspect savings switch costs | 37 | -87 | 10/15 | 69 | 878 |  |
| 46 | collapse savings switch costs | 39 | -73 | 7/12 | 53 | 878 |  |
| 47 | return to rates | 37 | -13 | 15/21 | 89 | 898 |  |
| 48 | verify Income Plus rate history | 133 | +23 | 21/35 | 150 | 659 | 1 errors |
| 49 | start category switch | 88 | 0 | 134/239 | 69 | 455 |  |
| 50 | open term deposits | 6089 | -182 | 148/248 | 69 | 491 | boot js-start 1322573, layout-mounted 1322981, hydrated 1324190, splash-hide 1324190, cache-read 1325637, core-ready 1325656, manifest 1329386, resolved 1329477, rows-prepared 1334372, search-index-idle 1334372, detail-filters-idle 1334372, leading-requested 1334372, last-intent 1334372, last-pricing 1335194, leading-scoped 1340998, leading-page 1340998, pricing-ready 1341832, last-rows 1341832, rates-ready 1342202, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6223, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 241, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 77 |
| 51 | verify term deposit rates | 764 | -23 | 32/50 | 73 | 490 |  |
| 52 | inspect term deposit quote | 45 | -2337 | 19/31 | 61 | 500 |  |
| 53 | return from term deposit quote | 39 | -12 | 16/23 | 65 | 505 |  |
| 54 | restore home loans | 43 | -4031 | 17/30 | 77 | 550 |  |
| 55 | start search from rates | 14 | -2 | 16/25 | 69 | 577 |  |
| 56 | open savings search | 3576 | +3525 | 62/103 | 69 | 470 |  |
| 57 | inspect savings quote | 40 | -15 | 16/26 | 61 | 524 |  |
| 58 | return from savings quote | 6757 | +6703 | 15/24 | 57 | 623 |  |
| 59 | search Macquarie | 72 | -52 | 36/45 | 133 | 642 |  |
| 60 | verify Macquarie result | 16 | -4 | 12/15 | 16 | 633 | 1 errors |
| 61 | clear query and restore results | 45 | -4 | 21/35 | 69 | 624 |  |
| 62 | return from savings search | 3270 | +3216 | 53/85 | 69 | 630 |  |
| 63 | start filter rollback | 16 | -2 | 16/25 | 65 | 658 | 29 errors |
| 64 | open mortgage filter draft | 22350 | +22291 | 24/27 | 250 | 652 | no settle; 1 UI dump failures |
| 65 | start save from rates | 22288 | +22270 | 2/2 | 32 | 677 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 66 | start compare from rates | 23015 | +22995 | 36/40 | 200 | 722 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | open savings profile | 14 | -3 | 18/30 | 129 | 717 |  |
| 68 | open savings features | 38 | -39 | 19/24 | 150 | 706 |  |
| 69 | require Card access | 37 | -47 | 10/15 | 57 | 669 |  |
| 70 | require PayID | 4550 | -2118 | 14/15 | 69 | 666 |  |
| 71 | require Unlimited transactions | 6674 | -4572 | 12/15 | 77 | 672 |  |
| 72 | require Bill payment | 6668 | -4666 | 13/15 | 85 | 707 |  |
| 73 | save four savings features | 6619 | -4582 | 10/16 | 109 | 707 |  |
| 74 | open savings rate kinds | 36 | -13 | 23/26 | 129 | 705 |  |
| 75 | choose ongoing savings | 46 | -41 | 15/23 | 65 | 710 |  |
| 76 | reconcile saved savings matches | 14 | -2 | 27/45 | 69 | 721 |  |
| 77 | narrow saved accounts to an empty search | 2329 | -4435 | 48/66 | 85 | 715 |  |
| 78 | reset empty savings view | 39 | -18 | 18/28 | 73 | 715 | 2 errors |
| 79 | open a priced matching account | 40 | -9 | 18/34 | 65 | 720 |  |
| 80 | restore audit profile | 14 | -2 | 11/26 | 53 | 719 |  |
| 81 | clear audit requirements | 41 | -1 | 29/67 | 61 | 721 |  |
| 82 | leave savings profile | 6638 | -4521 | 10/26 | 57 | 725 |  |
| 83 | restore home loans rates | 14 | -82 | 56/87 | 73 | 756 |  |
| 84 | cold start | 3754 | -905 | 30/52 | 150 | 330 | 1 errors; start 1030ms |
| 85 | /browse | 16 | -4 | 17/26 | 101 | 699 | boot js-start 1729142, layout-mounted 1729335, hydrated 1729336, splash-hide 1729336, cache-read 1731228, core-ready 1731240, market-core 1731285, manifest 1732515, resolved 1732579, post-refresh-wait 1732873, rows-prepared 1743021, search-index-idle 1743021, detail-filters-idle 1743021, leading-requested 1743021, last-intent 1743021, last-pricing 1743297, leading-scoped 1743908, leading-page 1743908, pricing-ready 1744287, last-rows 1744287, rates-ready 1744508, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 732, filter-runs 2, filter-rows 37409, filter-yields 21, filter-ms 128, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 35 |
| 86 | /watchlist | 15 | -2 | 13/20 | 65 | 706 |  |
| 87 | /market | 19 | -2194 | 10/17 | 69 | 709 |  |
| 88 | /tools | 2693 | -76 | 19/31 | 250 | 278 | 1 errors |
| 89 | /trends | 14 | -1 | 20/33 | 65 | 246 |  |
| 90 | /search | 17 | -10 | 29/47 | 150 | 601 | boot js-start 1769530, layout-mounted 1769701, hydrated 1769701, splash-hide 1769701, cache-read 1771737, core-ready 1771759, rows-prepared 1772001, search-index-idle 1772001, detail-filters-idle 1772001, last-intent 1772001, manifest 1775299, resolved 1775324, post-refresh-wait 1775676, leading-requested 1795567, last-pricing 1795700, leading-scoped 1796687, leading-page 1796687, pricing-ready 1797062, last-rows 1797062, rates-ready 1797199, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 931, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 60, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 19 |
| 91 | /banks | 15 | -4 | 28/42 | 89 | 627 |  |
| 92 | /bank-behaviour | 15 | -1 | 24/33 | 85 | 634 |  |
| 93 | /bank-rates | 22056 | +22021 | 15/25 | 69 | 646 | no settle |
| 94 | /categories | 17 | -3 | 35/53 | 77 | 672 |  |
| 95 | /catalogue | 15 | -1 | 29/48 | 93 | 739 |  |
| 96 | /compare | 4530 | +2209 | 14/17 | 101 | 544 |  |
| 97 | /matches | 14 | -4 | 27/52 | 81 | 543 |  |
| 98 | /calculator | 98 | -89 | 20/30 | 250 | 291 | 1 errors |
| 99 | /projections | 7338 | -696 | 16/26 | 300 | 274 | 1 errors |
| 100 | /profile | 13 | -3 | 9/23 | 61 | 284 |  |
| 101 | /research | 2270 | -1 | 15/29 | 77 | 337 |  |
| 102 | /rba | 14 | 0 | 13/24 | 105 | 355 |  |
| 103 | /rba-response | 15 | 0 | 17/30 | 85 | 349 |  |
| 104 | /settings | 14 | -3 | 11/25 | 69 | 360 |  |
| 105 | /about | 14 | -4 | 11/25 | 61 | 356 |  |
| 106 | /terms | 13 | -5 | 10/24 | 57 | 358 |  |
| 107 | /privacy | 14 | -4 |  |  | 357 |  |
| 108 | /third-party-notices | 14 | -2 | 11/25 | 46 | 361 |  |
| 109 | /node | 22357 | +20082 | 22/35 | 117 | 559 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 110 | /passthrough | 14 | -9 | 32/52 | 89 | 557 |  |
| 111 | /calculation-receipt | 14 | -5 | 13/24 | 57 | 563 |  |
| 112 | /rate-receipt | 15 | -2 | 6/12 | 61 | 667 |  |
| 113 | warm resume | 744 | +418 | 4/5 | 57 | 486 | start 328ms |
| 114 | cold relaunch | 4104 | -627 | 28/49 | 150 | 321 | 1 errors; start 1212ms |
| 115 | about | 14 | -4 | 10/24 | 65 | 321 |  |
| 116 | audit screen | 33 | -6 | 84/237 | 48 | 329 |  |
| 117 | audit 0 min | 0 | 0 | 20/24 | 85 | 820 |  |
| 118 | audit 1 min | 0 |  | 857/1018 | 93 | 1205 | 80 errors |
| 119 | audit 3 min | 0 |  | 528/613 | 93 | 1071 | 80 errors |
| 120 | audit 4 min | 0 | 0 | 75/85 | 109 | 1121 | 19 errors |
| 121 | audit 6 min | 0 |  | 915/1089 | 101 | 1180 | 80 errors |
| 122 | audit 7 min | 0 | 0 | 389/475 | 81 | 1253 | 57 errors |
| 123 | audit 9 min | 0 | 0 | 700/834 | 97 | 1154 | 80 errors |
| 124 | audit 10 min | 0 | 0 | 289/327 | 97 | 1211 | 80 errors |
| 125 | audit 11 min | 0 |  | 171/181 | 81 | 1221 | 80 errors |
| 126 | audit 13 min | 0 | 0 | 617/715 | 97 | 1211 | 80 errors |
| 127 | audit 14 min | 0 |  | 641/815 | 89 | 1454 | 80 errors |
| 128 | audit 15 min | 0 | 0 | 92/111 | 101 | 1351 | 57 errors |
| 129 | audit 16 min | 0 | 0 | 738/918 | 97 | 1340 | 80 errors |
| 130 | audit 18 min | 0 |  | 231/302 | 32 | 1381 |  |
| 131 | audit 19 min | 0 |  | 52/76 | 77 | 1476 |  |
| 132 | audit 20 min | 0 |  | 6/6 | 32 | 1377 |  |
| 133 | audit finished | 0 | 0 | 76/183 | 57 | 1377 | no uploaded log URL (result upload uncertain) |
| 134 | audit result 1 | 0 | 0 | 91/208 | 57 | 1381 |  |
| 135 | audit result 2 | 0 | 0 | 25/62 | 57 | 1377 |  |
| 136 | audit result 3 | 0 | 0 | 24/60 | 57 | 1379 |  |
| 137 | audit result 4 | 0 | 0 | 25/62 | 61 | 1376 |  |
| 138 | audit result 5 | 0 | 0 | 25/61 | 57 | 1376 |  |
| 139 | audit result 6 | 0 | 0 | 15/42 | 48 | 1379 |  |
| 140 | audit result 7 | 0 | 0 | 8/27 | 48 | 1377 |  |
| 141 | audit result 8 | 0 | 0 | 10/27 | 48 | 1380 |  |
| 142 | audit result 9 | 0 | 0 | 12/30 | 65 | 1382 |  |
| 143 | audit result 10 | 0 | 0 | 11/30 | 48 | 1380 |  |
| 144 | audit result 11 | 0 | 0 | 12/29 | 48 | 1384 |  |
| 145 | audit result 12 | 0 | 0 | 13/30 | 48 | 1381 |  |
| 146 | about for debug log | 14 | -3 | 23/56 | 48 | 1398 |  |
| 147 | debug log screen | 19 | -4 | 84/233 | 46 | 1406 |  |
| 148 | debug log uploaded | 0 | 0 | 20/28 | 93 | 1467 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21771): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 02:32:45.148 E/australianrates(15844): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 02:40:52.902 E/australianrates(21771): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 02:42:50.004 E/FrameTracker(21771): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	... 19 more
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at B3.h.doFrame(SourceFile:1)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.os.Looper.loop(Looper.java:294)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 02:43:11.167 E/unknown:MountItemDispatcher(21771): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 78 reset empty savings view
```
12-19 02:46:45.664 E/FrameTracker(21771): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 02:46:48.041 E/FrameTracker(21771): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 84 cold start
```
12-19 02:47:40.110 E/australianrates(26818): Not starting debugger since process cannot load the jdwp agent.
```

### 88 /tools
```
12-19 02:48:20.553 E/australianrates(27428): Not starting debugger since process cannot load the jdwp agent.
```

### 98 /calculator
```
12-19 02:50:25.805 E/australianrates(28998): Not starting debugger since process cannot load the jdwp agent.
```

### 99 /projections
```
12-19 02:50:42.716 E/australianrates(29258): Not starting debugger since process cannot load the jdwp agent.
```

### 114 cold relaunch
```
12-19 02:53:59.646 E/australianrates(31746): Not starting debugger since process cannot load the jdwp agent.
```

### 118 audit 1 min
```
12-19 02:55:13.909 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10542.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":344.2,"liveStage:revision:verified:ms":50.2,"liveStage:Core asset:downloaded:ms":148.6,"liveStage:Core asset:hash-verified:ms":18.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":420.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":183.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":603.4,"liveStage:Details asset:downloaded:ms":1402.6,"liveStage:Details asset:hash-verified:ms":36.4,"liveStage:Details asset:native-inflated-an…
12-19 02:55:13.911 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 02:55:13.911 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 02:55:13.911 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 02:55:13.911 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 02:55:13.911 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 02:55:13.911 E/unknown:ReactNative(31746): _construct@1:167114
12-19 02:55:13.911 E/unknown:ReactNative(31746): _next@1:598254
```

### 119 audit 3 min
```
12-19 02:57:08.132 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"journey-rates-savings-warm","label":"Rates: Savings accounts (warm)","kind":"journey","status":"fail","durationMs":2523.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1429.6,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1429.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":239.3917140001431,"backgroundSettleMs":741.4,"destinationReadinessMs":239.4,"backgroundTasks":"Product details, Search index availability","backMs":180.6,"firstBackMs":1…
12-19 02:57:08.134 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 02:57:08.134 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 02:57:08.134 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 02:57:08.134 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 02:57:08.134 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 02:57:08.134 E/unknown:ReactNative(31746): _construct@1:167114
12-19 02:57:08.134 E/unknown:ReactNative(31746): _next@1:598254
```

### 120 audit 4 min
```
12-19 02:58:59.065 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10019.9,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":341.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":396.5,"firstReadyFrameObserved":false,"readinessMs":9279.6,"backgroundSettleMs":0,"backgroundUnsettled":true,…
12-19 02:58:59.066 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 02:58:59.066 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 02:58:59.066 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 02:58:59.066 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 02:58:59.066 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 02:58:59.066 E/unknown:ReactNative(31746): _construct@1:167114
12-19 02:58:59.066 E/unknown:ReactNative(31746): _next@1:598254
```

### 121 audit 6 min
```
12-19 02:59:09.924 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10104.2,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.1,"preActionWaitMs":683.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-19 02:59:09.926 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 02:59:09.926 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 02:59:09.926 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 02:59:09.926 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 02:59:09.926 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 02:59:09.926 E/unknown:ReactNative(31746): _construct@1:167114
12-19 02:59:09.926 E/unknown:ReactNative(31746): _next@1:598254
```

### 122 audit 7 min
```
12-19 03:01:20.609 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-first-pass.route.calculator.calculator.open","label":"route.calculator: calculator.open (first-pass)","kind":"journey","status":"fail","durationMs":1138.9,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":264.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":17.7,"forwardWorkMs":17.7,"navigationCommitMs":0,"firstReadyFrameMs":17.6,"firstReadyFrameObserv…
12-19 03:01:20.611 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:01:20.611 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:01:20.611 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:01:20.611 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:01:20.611 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:01:20.611 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:01:20.611 E/unknown:ReactNative(31746): _next@1:598254
```

### 123 audit 9 min
```
12-19 03:02:28.509 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1550.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"s…
12-19 03:02:28.511 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:02:28.511 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:02:28.511 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:02:28.511 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:02:28.511 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:02:28.511 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:02:28.511 E/unknown:ReactNative(31746): _next@1:598254
```

### 124 audit 10 min
```
12-19 03:04:16.793 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-first-pass.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (first-pass)","kind":"journey","status":"fail","durationMs":1594.3,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":763.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":93.2,"forwardWor…
12-19 03:04:16.794 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:04:16.794 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:04:16.794 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:04:16.794 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:04:16.794 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:04:16.794 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:04:16.794 E/unknown:ReactNative(31746): _next@1:598254
```

### 125 audit 11 min
```
12-19 03:05:18.762 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10018,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-17","actionMs":0.2,"preActionWaitMs":669.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-19 03:05:18.763 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:05:18.763 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:05:18.763 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:05:18.763 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:05:18.763 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:05:18.763 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:05:18.763 E/unknown:ReactNative(31746): _next@1:598254
```

### 126 audit 13 min
```
12-19 03:06:20.214 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-repeat.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":10019.2,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":28,"actionRevisionAfter":29,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.1,"preActionWaitMs":675.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActi…
12-19 03:06:20.216 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:06:20.216 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:06:20.216 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:06:20.216 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:06:20.216 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:06:20.216 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:06:20.216 E/unknown:ReactNative(31746): _next@1:598254
```

### 127 audit 14 min
```
12-19 03:08:21.409 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-repeat.route.lender.product.open","label":"route.lender: product.open (repeat)","kind":"journey","status":"fail","durationMs":1736,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":736.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedField…
12-19 03:08:21.411 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:08:21.411 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:08:21.411 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:08:21.411 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:08:21.411 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:08:21.411 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:08:21.411 E/unknown:ReactNative(31746): _next@1:598254
```

### 128 audit 15 min
```
12-19 03:09:48.393 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1329.6,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedPath":"/product/Connective%20Complete%7C31806359-6740-4493-a06b-57abe31e8601%7CRESIDENTIAL_MORTGAGES%7CResidential%20SMSF","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","act…
12-19 03:09:48.394 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:09:48.394 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:09:48.394 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:09:48.394 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:09:48.394 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:09:48.394 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:09:48.394 E/unknown:ReactNative(31746): _next@1:598254
```

### 129 audit 16 min
```
12-19 03:10:07.176 E/ReactNativeJS(31746): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxttqpy5-4b8260bad16ff8d1","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":7566.9,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"2026-12-19:3#Connective Complete|31806359-6740-4493-a06b-57abe31e8601|RESIDENTIAL_MORTGAGES|Residential SMSF|1#Liberty Financial|8bbae52f-72b8-480e-8e6e-0a9137f862e0|RESIDENTIAL_MORTGAGES|Low deposit home loan","actionMs":83.8,"preActionWai…
12-19 03:10:07.177 E/unknown:ReactNative(31746): ?anon_0_@1:3956718
12-19 03:10:07.177 E/unknown:ReactNative(31746): ?anon_0_@1:3962523
12-19 03:10:07.177 E/unknown:ReactNative(31746): SyntheticError@1:166251
12-19 03:10:07.177 E/unknown:ReactNative(31746): Wrapper@1:166766
12-19 03:10:07.177 E/unknown:ReactNative(31746): _callSuper@1:151630
12-19 03:10:07.177 E/unknown:ReactNative(31746): _construct@1:167114
12-19 03:10:07.177 E/unknown:ReactNative(31746): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 64, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5193, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

