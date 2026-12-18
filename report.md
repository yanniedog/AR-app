# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.575: 3 broken, 9 friction, 7 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 20.1 s after "start save from rates"
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 6.8 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "return from savings quote" content 2.3 s to 7.6 s
- Slower: "start save from rates" content 0.0 s to 22.3 s
- Slower: "start save from rates" reaction from 2.1 s to at least 20.1 s
- Slower: Dropped frames 62% to 86% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 22.4 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.2 s
- Slower: "reconcile saved savings matches" content 2.3 s to 5.4 s

**Initial Rates readiness:** 41.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 17.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #109 /node: 17.7 s loading capture window · loading samples at least 15.7 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #109 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 144 steps | crashes 0 | step failures 5 | settle timeouts 4 | steps with JS/native errors 18
Baseline 1.0.575
**Audit live: outcome unverified | runner: result upload uncertain | 943 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13347 | -6163 | 151/267 | 73 | 652 | 1 errors; start 2466ms |
| 2 | open Rates from Market | 15337 | +9044 | 304/478 | 77 | 710 | boot js-start 850148, layout-mounted 850554, cache-read 850713, hydrated 851151, splash-hide 851151, manifest 852134, resolved 852185, core-fetched 857091, core-saved 857917, browse-ready 857992, market-core 858247, details-start 861507, rows-prepared 874525, search-index-idle 874525, detail-filters-idle 874525, leading-requested 874525, last-intent 874525, last-pricing 874718, leading-scoped 889083, leading-page 889083, pricing-ready 890203, last-rows 890203, rates-ready 891309, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14383, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 763, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 214 |
| 3 | open product | 62 | +16 | 15/24 | 77 | 734 |  |
| 4 | scroll product | 779 | -37 | 31/51 | 65 | 735 |  |
| 5 | scroll open fees and features | 7709 | +6959 | 44/88 | 69 | 823 |  |
| 6 | scroll open eligibility and constraints | 6515 | +5763 | 45/74 | 73 | 903 |  |
| 7 | scroll product sources | 755 | -33 | 29/59 | 73 | 890 |  |
| 8 | scroll past attributes to history | 780 | +42 | 32/60 | 65 | 925 |  |
| 9 | back to rates | 44 | +1 | 37/72 | 73 | 652 |  |
| 10 | scroll rates 1 | 751 | -7 | 32/48 | 81 | 668 |  |
| 11 | scroll rates 2 | 726 | -29 | 18/27 | 109 | 788 |  |
| 12 | scroll rates back | 704 | +8 |  |  | 787 |  |
| 13 | restore rates list after scrolls | 15 | -5 | 25/38 | 69 | 792 |  |
| 14 | open lenders | 46 | -3 | 22/25 | 200 | 812 |  |
| 15 | scroll lenders | 840 | -50 | 21/22 | 117 | 786 |  |
| 16 | back from lenders | 39 | -3 | 6/9 | 150 | 780 |  |
| 17 | switch to savings and see a priced account | 44 | -11 | 26/50 | 77 | 788 |  |
| 18 | open savings published catalogue from rates | 42 | -20 | 20/36 | 97 | 789 |  |
| 19 | back from savings catalogue | 42 | -6 | 19/30 | 117 | 802 |  |
| 20 | switch to term deposits and see a priced offer | 2974 | +2913 | 41/73 | 69 | 847 |  |
| 21 | open td published catalogue from rates | 43 | -7 | 21/38 | 85 | 829 |  |
| 22 | back from td catalogue | 43 | -2 | 20/30 | 89 | 862 |  |
| 23 | switch to home loans | 46 | -2339 | 7/9 | 133 | 919 |  |
| 24 | open filters | 43 | -7 | 22/26 | 150 | 901 |  |
| 25 | close filters | 40 | -9 | 6/8 | 150 | 872 |  |
| 26 | open market from rates changes | 47 | -17 | 33/58 | 85 | 877 |  |
| 27 | return to rates after changes | 42 | -3 | 20/28 | 105 | 891 |  |
| 28 | open market | 46 | -1 | 19/29 | 101 | 900 |  |
| 29 | open bank behaviour | 40 | -17 | 22/33 | 105 | 905 |  |
| 30 | compare responses to cuts | 41 | -7 | 8/14 | 46 | 903 |  |
| 31 | return from bank behaviour | 37 | -14 | 18/30 | 77 | 902 |  |
| 32 | open bank response fact sheet | 39 | -21 | 26/51 | 69 | 905 |  |
| 33 | verify and dismiss native bank response share | 15 | -1 | 8/13 | 200 | 903 |  |
| 34 | return from bank response fact sheet | 41 | -5 | 12/24 | 65 | 905 |  |
| 35 | open rba | 2719 | -113 | 72/111 | 48 | 918 |  |
| 36 | scroll rba | 769 | -67 | 29/59 | 61 | 912 |  |
| 37 | back from rba | 42 | -3 | 11/20 | 69 | 915 |  |
| 38 | collapse market movers before sharing | 46 | -28 | 8/14 | 61 | 911 |  |
| 39 | open customer benefit ranks | 40 | -19 | 8/15 | 48 | 914 |  |
| 40 | collapse customer benefit before sharing | 42 | -7 | 8/15 | 48 | 912 |  |
| 41 | verify and dismiss native Market changes share | 15 | -5 | 22/41 | 101 | 916 |  |
| 42 | scroll market | 754 | -51 | 27/54 | 61 | 913 |  |
| 43 | open saved | 43 | -4 | 16/32 | 77 | 916 |  |
| 44 | open saved bonus planner | 43 | -39 | 9/13 | 61 | 915 |  |
| 45 | inspect savings switch costs | 45 | -79 | 8/12 | 61 | 916 |  |
| 46 | collapse savings switch costs | 41 | -71 | 7/14 | 57 | 916 |  |
| 47 | return to rates | 41 | -9 | 13/18 | 101 | 879 |  |
| 48 | verify Income Plus rate history | 63 | -47 | 22/38 | 150 | 634 | 1 errors |
| 49 | start category switch | 56 | -32 | 112/179 | 73 | 463 | boot js-start 1352711, layout-mounted 1353133, hydrated 1354260, splash-hide 1354260, cache-read 1356020, core-ready 1356040, manifest 1359903, resolved 1359995, rows-prepared 1364836, search-index-idle 1364836, detail-filters-idle 1364836, leading-requested 1364836, last-intent 1364836, last-pricing 1365966, leading-scoped 1370044, leading-page 1370044, pricing-ready 1370685, last-rows 1370685, rates-ready 1371139, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4262, filter-runs 2, filter-rows 37409, filter-yields 4, filter-ms 252, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 82 |
| 50 | open term deposits | 6265 | -6 | 157/243 | 73 | 486 |  |
| 51 | verify term deposit rates | 832 | +45 | 31/47 | 81 | 491 |  |
| 52 | inspect term deposit quote | 45 | -2337 | 21/31 | 73 | 501 |  |
| 53 | return from term deposit quote | 42 | -9 | 17/23 | 65 | 508 |  |
| 54 | restore home loans | 49 | -4025 | 20/27 | 69 | 551 |  |
| 55 | start search from rates | 19 | +3 | 14/22 | 57 | 580 |  |
| 56 | open savings search | 2968 | +2917 | 78/124 | 73 | 681 |  |
| 57 | inspect savings quote | 44 | -11 | 20/28 | 250 | 764 |  |
| 58 | return from savings quote | 4540 | +4486 | 14/20 | 65 | 585 |  |
| 59 | search Macquarie | 131 | +7 | 52/66 | 129 | 591 |  |
| 60 | verify Macquarie result | 16 | -4 | 8/15 | 16 | 584 | 2 errors |
| 61 | clear query and restore results | 46 | -3 | 24/35 | 65 | 594 |  |
| 62 | return from savings search | 3057 | +3003 | 56/91 | 73 | 622 |  |
| 63 | start filter rollback | 18 | 0 | 15/22 | 57 | 672 | 29 errors |
| 64 | open mortgage filter draft | 22370 | +22311 | 22/23 | 150 | 750 | no settle; 1 UI dump failures |
| 65 | start save from rates | 22334 | +22316 | 7/7 | 44 | 723 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 66 | start compare from rates | 22354 | +22334 | 36/42 | 150 | 721 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | open savings profile | 14 | -3 | 19/31 | 105 | 722 |  |
| 68 | open savings features | 47 | -30 | 19/23 | 150 | 709 |  |
| 69 | require Card access | 43 | -41 | 11/14 | 65 | 715 |  |
| 70 | require PayID | 4539 | -2129 | 13/15 | 89 | 718 |  |
| 71 | require Unlimited transactions | 8761 | -2485 | 9/14 | 81 | 701 |  |
| 72 | require Bill payment | 6630 | -4704 | 13/15 | 73 | 702 |  |
| 73 | save four savings features | 9033 | -2168 | 9/16 | 85 | 707 |  |
| 74 | open savings rate kinds | 46 | -3 | 21/23 | 150 | 702 |  |
| 75 | choose ongoing savings | 42 | -45 | 12/19 | 89 | 706 |  |
| 76 | reconcile saved savings matches | 2234 | +2218 | 18/38 | 69 | 717 |  |
| 77 | narrow saved accounts to an empty search | 60 | -6704 | 78/86 | 150 | 722 |  |
| 78 | reset empty savings view | 57 | 0 | 17/27 | 65 | 723 |  |
| 79 | open a priced matching account | 37 | -12 | 21/34 | 65 | 732 | 1 errors |
| 80 | restore audit profile | 15 | -1 | 9/23 | 48 | 730 |  |
| 81 | clear audit requirements | 39 | -3 | 28/63 | 65 | 732 |  |
| 82 | leave savings profile | 6656 | -4503 | 13/25 | 61 | 738 |  |
| 83 | restore home loans rates | 22 | -74 | 51/85 | 73 | 740 |  |
| 84 | cold start | 3923 | -736 | 34/50 | 200 | 322 | 1 errors; start 1137ms |
| 85 | /browse | 23 | +3 | 15/23 | 81 | 707 | boot js-start 1763055, layout-mounted 1763231, hydrated 1763295, splash-hide 1763295, cache-read 1765432, core-ready 1765445, market-core 1765495, manifest 1766771, resolved 1766798, post-refresh-wait 1767262, rows-prepared 1777350, search-index-idle 1777350, detail-filters-idle 1777350, leading-requested 1777350, last-intent 1777350, last-pricing 1777636, leading-scoped 1778292, leading-page 1778292, pricing-ready 1778706, last-rows 1778706, rates-ready 1778928, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 791, filter-runs 2, filter-rows 37409, filter-yields 19, filter-ms 113, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 36 |
| 86 | /watchlist | 16 | -1 | 11/17 | 61 | 706 |  |
| 87 | /market | 17 | -2196 | 11/19 | 65 | 710 |  |
| 88 | /tools | 2612 | -157 | 18/24 | 250 | 276 | 1 errors |
| 89 | /trends | 15 | 0 | 17/30 | 133 | 245 |  |
| 90 | /search | 16 | -11 | 30/42 | 125 | 568 | boot js-start 1804125, layout-mounted 1804262, hydrated 1804368, splash-hide 1804368, cache-read 1806226, core-ready 1806241, rows-prepared 1806531, search-index-idle 1806531, detail-filters-idle 1806531, last-intent 1806531, manifest 1809585, resolved 1809609, post-refresh-wait 1810067, leading-requested 1830029, last-pricing 1830210, leading-scoped 1831399, leading-page 1831399, pricing-ready 1831962, last-rows 1831962, rates-ready 1832309, pricing-starts 3, pricing-cand-ms 7, pricing-resolve-ms 0, pricing-scope-ms 1121, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 5, filter-ms 171, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 53 |
| 91 | /banks | 18 | -1 | 26/38 | 85 | 524 |  |
| 92 | /bank-behaviour | 19 | +3 | 19/32 | 97 | 531 |  |
| 93 | /bank-rates | 18 | -17 | 22/34 | 65 | 552 |  |
| 94 | /categories | 18 | -2 | 27/44 | 117 | 585 |  |
| 95 | /catalogue | 10986 | +10970 | 25/38 | 81 | 737 |  |
| 96 | /compare | 4457 | +2136 | 10/16 | 101 | 548 |  |
| 97 | /matches | 14 | -4 | 29/49 | 77 | 543 |  |
| 98 | /calculator | 2479 | +2292 | 18/26 | 200 | 276 | 1 errors |
| 99 | /projections | 7392 | -642 | 17/27 | 250 | 249 | 1 errors |
| 100 | /profile | 14 | -2 | 10/24 | 73 | 283 |  |
| 101 | /research | 2258 | -13 | 16/32 | 61 | 339 |  |
| 102 | /rba | 14 | 0 | 12/26 | 101 | 349 |  |
| 103 | /rba-response | 15 | 0 | 20/35 | 65 | 348 |  |
| 104 | /settings | 14 | -3 | 12/24 | 65 | 358 |  |
| 105 | /about | 15 | -3 | 11/24 | 53 | 355 |  |
| 106 | /terms | 15 | -3 | 11/26 | 57 | 357 |  |
| 107 | /privacy | 14 | -4 |  |  | 356 |  |
| 108 | /third-party-notices | 13 | -3 | 10/24 | 53 | 360 |  |
| 109 | /node | 22351 | +20076 | 24/36 | 109 | 702 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 110 | /passthrough | 15 | -8 | 33/55 | 93 | 712 |  |
| 111 | /calculation-receipt | 15 | -4 | 11/24 | 61 | 718 |  |
| 112 | /rate-receipt | 15 | -2 | 6/10 | 65 | 644 |  |
| 113 | warm resume | 244 | -82 | 3/4 | 73 | 733 |  |
| 114 | cold relaunch | 4212 | -519 | 33/49 | 200 | 333 | 1 errors; start 1173ms |
| 115 | about | 15 | -3 | 10/23 | 65 | 329 |  |
| 116 | audit screen | 43 | +4 | 95/227 | 53 | 333 |  |
| 117 | audit 0 min | 0 | 0 | 22/28 | 65 | 809 |  |
| 118 | audit 1 min | 0 |  | 349/406 | 97 | 1025 | 80 errors |
| 119 | audit 2 min | 0 | 0 | 976/1182 | 101 | 1109 | 80 errors |
| 120 | audit 4 min | 0 | 0 | 714/860 | 101 | 1293 | 80 errors |
| 121 | audit 6 min | 0 |  | 524/637 | 93 | 1487 | 80 errors |
| 122 | audit 7 min | 0 | 0 | 924/1115 | 105 | 1331 | 80 errors |
| 123 | audit 9 min | 0 | 0 | 737/904 | 101 | 1453 | 80 errors |
| 124 | audit 10 min | 0 | 0 | 378/480 | 85 | 1549 | 80 errors |
| 125 | audit 12 min | 0 | 0 | 749/924 | 97 | 1478 | 80 errors |
| 126 | audit 13 min | 0 | 0 | 196/255 | 42 | 1331 |  |
| 127 | audit 14 min | 0 |  | 24/34 | 69 | 1481 |  |
| 128 | audit 15 min | 0 | 0 | 24/64 | 57 | 1489 |  |
| 129 | audit finished | 0 | 0 | 46/121 | 57 | 1486 | no uploaded log URL (result upload uncertain) |
| 130 | audit result 1 | 0 | 0 | 76/181 | 61 | 1488 |  |
| 131 | audit result 2 | 0 | 0 | 25/61 | 61 | 1484 |  |
| 132 | audit result 3 | 0 | 0 | 23/63 | 57 | 1487 |  |
| 133 | audit result 4 | 0 | 0 | 26/61 | 61 | 1485 |  |
| 134 | audit result 5 | 0 | 0 | 27/58 | 65 | 1485 |  |
| 135 | audit result 6 | 0 | 0 | 17/44 | 53 | 1488 |  |
| 136 | audit result 7 | 0 | 0 | 12/29 | 48 | 1486 |  |
| 137 | audit result 8 | 0 | 0 | 11/28 | 57 | 1486 |  |
| 138 | audit result 9 | 0 | 0 | 9/28 | 48 | 1490 |  |
| 139 | audit result 10 | 0 | 0 | 11/29 | 57 | 1488 |  |
| 140 | audit result 11 | 0 | 0 | 11/28 | 53 | 1491 |  |
| 141 | audit result 12 | 0 | 0 | 10/27 | 53 | 1493 |  |
| 142 | about for debug log | 13 | -4 | 26/55 | 61 | 1325 |  |
| 143 | debug log screen | 17 | -6 | 90/236 | 48 | 1332 |  |
| 144 | debug log uploaded | 0 | 0 | 19/27 | 93 | 1566 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21944): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-18 22:41:13.317 E/australianrates(15886): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-18 22:49:35.695 E/australianrates(21944): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-18 22:51:31.422 E/FrameTracker(21944): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-18 22:51:33.316 E/FrameTracker(21944): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	... 19 more
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at B3.h.doFrame(SourceFile:1)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.os.Handler.handleCallback(Handler.java:958)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.os.Looper.loop(Looper.java:294)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.os.Looper.loopOnce(Looper.java:205)
12-18 22:51:54.781 E/unknown:MountItemDispatcher(21944): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 79 open a priced matching account
```
12-18 22:55:38.117 E/FrameTracker(21944): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 84 cold start
```
12-18 22:56:26.948 E/australianrates(27012): Not starting debugger since process cannot load the jdwp agent.
```

### 88 /tools
```
12-18 22:57:07.889 E/australianrates(27619): Not starting debugger since process cannot load the jdwp agent.
```

### 98 /calculator
```
12-18 22:59:12.200 E/australianrates(29165): Not starting debugger since process cannot load the jdwp agent.
```

### 99 /projections
```
12-18 22:59:29.526 E/australianrates(29447): Not starting debugger since process cannot load the jdwp agent.
```

### 114 cold relaunch
```
12-18 23:02:47.291 E/australianrates(31968): Not starting debugger since process cannot load the jdwp agent.
```

### 118 audit 1 min
```
12-18 23:04:02.366 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10920.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":210.2,"liveStage:revision:verified:ms":49.9,"liveStage:Core asset:downloaded:ms":261,"liveStage:Core asset:hash-verified:ms":19.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":361.1,"liveStage:Core asset:inflated:ms":0.6,"liveStage:Core asset:text-decoded:ms":0.9,"liveStage:Core asset:decoded:ms":174.2,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":633.8,"liveStage:Details asset:downloaded:ms":1471.6,"liveStage:Details asset:hash-verified:ms":46.7,"liveStage:Details asset:native-inflated-an…
12-18 23:04:02.368 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:04:02.368 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:04:02.368 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:04:02.368 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:04:02.368 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:04:02.368 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:04:02.368 E/unknown:ReactNative(31968): _next@1:598254
```

### 119 audit 2 min
```
12-18 23:05:13.259 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":3332.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2068.8,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2068.8,"firstReadyFrameObserved":true,"firstReadyFrameMs":1076.3340199999511,"backgroundSettleMs":821.9,"destinationReadinessMs":1076.3,"backgroundTasks":"Product details, Search index availability","backMs":278.6,"firstBackMs"…
12-18 23:05:13.260 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:05:13.260 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:05:13.260 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:05:13.260 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:05:13.260 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:05:13.260 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:05:13.260 E/unknown:ReactNative(31968): _next@1:598254
```

### 120 audit 4 min
```
12-18 23:06:49.887 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1383.6,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-48","actionMs":369.1,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-18 23:06:49.888 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:06:49.888 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:06:49.888 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:06:49.888 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:06:49.888 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:06:49.888 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:06:49.888 E/unknown:ReactNative(31968): _next@1:598254
```

### 121 audit 6 min
```
12-18 23:08:31.127 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-first-pass.sample.catalogue.2.product.open","label":"sample.catalogue.2: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1717.3,"metrics":{"journeyId":"sample.catalogue.2.product.open","journeyLabel":"sample.catalogue.2: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.2","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Qantas%20Money%20Basic_Offset%20Home%20Loans%7C40a80249-5ea9-402d-9d43-218a7fd62546%7CRESIDENTIAL_MORTGAGES%7CQANTAS%20Money%20Basic%20Home%20Loan","expectedPath":"/product/Qantas%20Money%20Basic_Offset%20Home%20Loans%7C40a80249-5ea9-402d-9d43-218a7fd62546%7CRESIDENTIAL_MORTGAGES%7CQANTAS%20Money%20Basic%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":645.6,"avoid…
12-18 23:08:31.128 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:08:31.128 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:08:31.128 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:08:31.128 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:08:31.128 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:08:31.128 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:08:31.128 E/unknown:ReactNative(31968): _next@1:598254
```

### 122 audit 7 min
```
12-18 23:09:44.504 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-18 23:09:44.505 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:09:44.505 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:09:44.505 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:09:44.505 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:09:44.505 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:09:44.505 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:09:44.505 E/unknown:ReactNative(31968): _next@1:598254
```

### 123 audit 9 min
```
12-18 23:11:46.556 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10012.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":660.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":364.2,"firstReadyFrameObserved":false,"readinessMs":8985.6,"backgroundSettleMs":0…
12-18 23:11:46.557 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:11:46.557 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:11:46.557 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:11:46.557 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:11:46.557 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:11:46.557 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:11:46.557 E/unknown:ReactNative(31968): _next@1:598254
```

### 124 audit 10 min
```
12-18 23:13:19.862 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-repeat.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1925.5,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/AMP%20-%20My%20AMP","expectedPath":"/bank/AMP%20-%20My%20AMP","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":24,"actionRevisionAfter":25,"renderRevisionBefore":"AMP - My AMP|AMP_CASH_MANAGER|TRANS_AND_SAVINGS_ACCOUNTS|AMP Cash Manager:2:settled:history-deferred","renderRevisionAfter":"AMP - My AMP|AMP_CASH_MANAGER|TRANS_AND_SAVINGS_ACCOUN…
12-18 23:13:19.866 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:13:19.866 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:13:19.866 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:13:19.866 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:13:19.866 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:13:19.866 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:13:19.866 E/unknown:ReactNative(31968): _next@1:598254
```

### 125 audit 12 min
```
12-18 23:14:19.904 E/ReactNativeJS(31968): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtlhe8t-7db9dc580600487a","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-18 23:14:19.908 E/unknown:ReactNative(31968): ?anon_0_@1:3956718
12-18 23:14:19.908 E/unknown:ReactNative(31968): ?anon_0_@1:3962523
12-18 23:14:19.908 E/unknown:ReactNative(31968): SyntheticError@1:166251
12-18 23:14:19.908 E/unknown:ReactNative(31968): Wrapper@1:166766
12-18 23:14:19.908 E/unknown:ReactNative(31968): _callSuper@1:151630
12-18 23:14:19.908 E/unknown:ReactNative(31968): _construct@1:167114
12-18 23:14:19.908 E/unknown:ReactNative(31968): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 66, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5188, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

