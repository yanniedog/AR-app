# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.488: 1 broken, 11 friction, 5 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll product sources"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 5.3 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.6 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open product from saved rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand product facts" content 0.0 s to 2.4 s
- Slower: "scroll product fees" content 0.8 s to 3.0 s
- Slower: "scroll product eligibility" content 0.8 s to 3.2 s
- Slower: "scroll product sources" reaction from 3.1 s to at least 5.5 s
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 59.0 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 141 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 21
Baseline 1.0.488
**Audit live: outcome failed | 983 s | audit log 885602 bytes (audit-log.txt) https://paste.c-net.org/0d9de4b9-2eb0-c20e-dbdb-346050f7043b | debug log 5743319 bytes read from host https://paste.c-net.org/c2d1d05d-8e2c-ed2a-44fe-2d066d4b60da**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 51830 | +48837 | 1008/1344 | 85 | 508 | 1 UI dump failures; 1 errors; start 2943ms |
| 2 | scroll rates 1 | 857 | +73 | 36/56 | 73 | 483 | boot js-start 791499, layout-mounted 792045, cache-read 792208, hydrated 792477, splash-hide 792477, manifest 793581, resolved 793994, core-fetched 800411, core-saved 801235, pricing-wait-suitability 801750, search-index-idle 801750, details-start 802044, details-fetched 815173, rows-prepared 826789, detail-filters-idle 826789, leading-requested 826789, last-pricing 826789, suitability-built 829990, post-refresh-wait 832180, leading-scoped 840109, leading-page 840109, pricing-ready 849928, last-rows 849928, rates-ready 850462, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 2, pricing-yields 244, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20783, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 198, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 36 |
| 3 | scroll rates 2 | 831 | -72 | 26/35 | 81 | 656 |  |
| 4 | scroll rates back | 695 | -12 |  |  | 574 |  |
| 5 | open product | 40 | +1 | 14/27 | 93 | 590 |  |
| 6 | scroll product | 763 | -44 | 53/75 | 101 | 651 |  |
| 7 | expand visible fees | 50 | -4520 | 10/15 | 65 | 653 |  |
| 8 | expand product facts | 42 | +28 | 76/123 | 81 | 669 |  |
| 9 | scroll product fees | 706 | -113 | 12/25 | 73 | 648 |  |
| 10 | scroll product eligibility | 738 | -25 | 30/49 | 81 | 659 |  |
| 11 | expand eligibility | 13 | -25 | 219/299 | 81 | 640 |  |
| 12 | expand constraints | 15 | -18 | 210/296 | 77 | 649 |  |
| 13 | scroll product sources | 798 | +77 | 21/32 | 97 | 638 |  |
| 14 | back to rates | 44 | 0 | 14/25 | 69 | 636 |  |
| 15 | open lenders | 39 | -2310 | 19/22 | 250 | 645 |  |
| 16 | scroll lenders | 753 | -141 | 18/21 | 150 | 642 |  |
| 17 | back from lenders | 37 | +3 | 7/8 | 150 | 646 |  |
| 18 | switch to savings and see a priced account | 49 | -1 | 54/76 | 89 | 655 |  |
| 19 | switch to term deposits and see a priced offer | 42 | +5 | 63/82 | 85 | 665 |  |
| 20 | switch to home loans | 40 | -3 | 15/29 | 61 | 690 |  |
| 21 | open filters | 57 | +17 | 24/25 | 150 | 691 |  |
| 22 | close filters | 37 | -9 | 7/9 | 150 | 691 |  |
| 23 | open market | 41 | +4 | 17/29 | 69 | 697 |  |
| 24 | open rba | 2518 | -16 | 15/28 | 65 | 720 |  |
| 25 | scroll rba | 816 | +71 | 31/53 | 69 | 714 |  |
| 26 | back from rba | 44 | -6 | 9/20 | 77 | 714 |  |
| 27 | scroll market | 788 | +56 | 32/46 | 85 | 713 |  |
| 28 | open saved | 45 | -9 | 13/21 | 129 | 717 |  |
| 29 | return to rates | 41 | 0 | 27/49 | 65 | 722 |  |
| 30 | verify Income Plus rate history | 63 | +4 | 18/24 | 65 | 743 |  |
| 31 | start category switch | 49 | -25 | 18/26 | 73 | 753 |  |
| 32 | open term deposits | 42 | -1 | 18/30 | 61 | 757 |  |
| 33 | verify term deposit rates | 806 | -51 | 36/55 | 77 | 762 |  |
| 34 | inspect term deposit quote | 46 | +6 | 19/28 | 77 | 773 |  |
| 35 | return from term deposit quote | 42 | -189 | 14/23 | 77 | 775 |  |
| 36 | restore home loans | 53 | +11 | 16/28 | 65 | 802 |  |
| 37 | start search from rates | 47 | -1 | 2/2 | 16 | 806 |  |
| 38 | open savings search | 42 | -32 | 15/29 | 61 | 813 |  |
| 39 | inspect savings quote | 41 | -6 | 19/29 | 77 | 819 |  |
| 40 | return from savings quote | 40 | -201 | 15/22 | 65 | 808 |  |
| 41 | search Macquarie | 1516 | -82 | 63/67 | 150 | 767 |  |
| 42 | verify Macquarie result | 15 | 0 | 12/15 | 16 | 749 | 1 errors |
| 43 | clear query and restore results | 40 | +2 | 39/45 | 117 | 760 |  |
| 44 | return from savings search | 41 | +1 | 33/41 | 89 | 767 |  |
| 45 | start filter rollback | 49 | -6 | 18/21 | 16 | 774 |  |
| 46 | open mortgage filter draft | 40 | +2 | 24/27 | 150 | 768 |  |
| 47 | select fixed in draft | 39 | +2 | 11/12 | 97 | 766 |  |
| 48 | discard unsaved filter draft | 46 | +10 | 11/13 | 133 | 767 |  |
| 49 | verify fixed was not applied | 39 | -1 | 24/28 | 350 | 772 | 1 errors |
| 50 | close verified filter draft | 39 | -1 | 9/13 | 121 | 771 |  |
| 51 | start save from rates | 73 | +25 | 20/20 | 19 | 769 | 1 errors |
| 52 | open unsaved rate | 43 | -2 | 19/31 | 81 | 776 | 1 errors |
| 53 | save a rate | 38 | -10 | 9/14 | 73 | 773 | 1 errors |
| 54 | leave saved product | 44 | 0 | 16/25 | 85 | 775 |  |
| 55 | restart with a saved rate | 6516 | -14799 | 350/474 | 85 | 351 | 3 errors; start 6299ms; boot js-start 1411063, layout-mounted 1411640, hydrated 1412089, cache-read 1413620, core-ready 1414429, rows-prepared 1414595, search-index-idle 1414595, detail-filters-idle 1414595, leading-requested 1414595, last-pricing 1414595, splash-hide 1414596, manifest 1417055, resolved 1418214, leading-scoped 1420313, leading-page 1420313, pricing-ready 1425700, last-rows 1425700, rates-ready 1426094, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 103, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7993, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 223, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 83 |
| 56 | verify saved rate after restart | 78 | +35 | 21/30 | 89 | 439 |  |
| 57 | open product from saved rates | 57 | +14 |  |  | 448 |  |
| 58 | remove saved rate | 49 | +6 | 22/41 | 73 | 448 |  |
| 59 | leave removed product | 43 | -4447 | 6/9 | 81 | 441 |  |
| 60 | follow browse rates recovery | 39 | -3 | 15/24 | 81 | 446 |  |
| 61 | start compare from rates | 49 | 0 | 3/4 | 32 | 455 |  |
| 62 | enter selection mode | 41 | +1 | 8/14 | 61 | 486 |  |
| 63 | select first comparison rate | 40 | +2 | 8/13 | 53 | 469 |  |
| 64 | select second comparison rate | 41 | -1 | 11/16 | 48 | 471 |  |
| 65 | open two-rate comparison | 54 | +6 | 21/33 | 97 | 484 |  |
| 66 | return from two-rate comparison | 44 | +1 | 21/28 | 89 | 484 |  |
| 67 | open savings profile | 51 | 0 | 19/27 | 73 | 497 |  |
| 68 | open savings features | 39 | 0 | 18/19 | 250 | 481 |  |
| 69 | require Card access | 41 | -34 | 11/15 | 77 | 508 |  |
| 70 | require PayID | 49 | -1 |  |  | 511 |  |
| 71 | require Unlimited transactions | 38 |  | 22/30 | 97 | 549 |  |
| 72 | require Bill payment | 39 |  |  |  | 531 |  |
| 73 | save four savings features | 41 |  | 24/28 | 105 | 546 |  |
| 74 | open savings rate kinds | 49 |  |  |  | 550 |  |
| 75 | choose ongoing savings | 43 |  | 44/51 | 113 | 556 |  |
| 76 | reconcile saved savings matches | 4598 |  | 41/58 | 85 | 548 |  |
| 77 | narrow saved accounts to an empty search | 4546 |  | 81/89 | 150 | 551 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 96 | +52 | 47/56 | 65 | 576 | 1 errors |
| 79 | clear audit requirements | 47 | +29 | 37/61 | 69 | 565 |  |
| 80 | leave savings profile | 47 |  |  |  | 558 |  |
| 81 | cold start | 12709 | +2588 | 32/37 | 200 | 365 | 3 errors; start 4124ms; boot js-start 1703813, layout-mounted 1704007, hydrated 1704116, cache-read 1705393, core-ready 1706182, rows-prepared 1706306, search-index-idle 1706306, detail-filters-idle 1706306, leading-requested 1706306, last-pricing 1706307, splash-hide 1706308, manifest 1708426, leading-scoped 1709051, leading-page 1709051, resolved 1709086, pricing-ready 1710590, last-rows 1710590, rates-ready 1711075, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1988, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 334, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 77 |
| 82 | /browse | 3263 | +939 | 4/4 | 32 | 370 |  |
| 83 | /watchlist | 46 | +2 | 5/6 | 48 | 391 |  |
| 84 | /market | 59 | +7 |  |  | 449 |  |
| 85 | /tools | 5687 | +5643 | 22/30 | 150 | 451 |  |
| 86 | /trends | 52 | +11 | 27/40 | 93 | 454 |  |
| 87 | /search | 47 | +8 |  |  | 463 |  |
| 88 | /banks | 47 | -151 | 49/63 | 117 | 482 |  |
| 89 | /bank-rates | 48 | -3 | 20/29 | 65 | 489 |  |
| 90 | /categories | 48 | -3891 | 36/50 | 89 | 511 |  |
| 91 | /catalogue | 74 | +24 | 32/47 | 93 | 497 |  |
| 92 | /compare | 47 | +6 | 14/17 | 97 | 498 |  |
| 93 | /matches | 48 | -3042 | 34/46 | 89 | 503 |  |
| 94 | /calculator | 49 | +7 | 17/25 | 69 | 490 |  |
| 95 | /projections | 48 | 0 | 28/40 | 93 | 505 |  |
| 96 | /profile | 43 | -5 | 17/24 | 73 | 494 |  |
| 97 | /research | 48 | +8 | 18/28 | 81 | 524 |  |
| 98 | /rba | 45 | +4 | 17/27 | 57 | 511 |  |
| 99 | /rba-response | 44 | +2 | 21/36 | 69 | 535 |  |
| 100 | /settings | 43 | -4 | 29/42 | 65 | 543 |  |
| 101 | /about | 49 | +4 | 18/25 | 77 | 535 |  |
| 102 | /terms | 45 | -11 | 14/25 | 69 | 531 |  |
| 103 | /privacy | 42 | 0 | 2/2 | 57 | 531 |  |
| 104 | /third-party-notices | 44 | -5 | 16/25 | 81 | 548 |  |
| 105 | /node | 45 | -5 | 33/45 | 97 | 552 |  |
| 106 | /passthrough | 53 | -2905 | 33/45 | 101 | 533 |  |
| 107 | /calculation-receipt | 49 | 0 | 18/24 | 73 | 541 |  |
| 108 | /rate-receipt | 47 | +2 | 8/12 | 57 | 546 |  |
| 109 | warm resume | 1206 | +937 | 7/7 | 93 | 543 | start 681ms |
| 110 | cold relaunch | 13620 | +3334 | 28/35 | 200 | 364 | 3 errors; start 4170ms; boot js-start 1964762, layout-mounted 1964952, hydrated 1965074, cache-read 1966313, core-ready 1967160, rows-prepared 1967294, search-index-idle 1967294, detail-filters-idle 1967294, leading-requested 1967294, last-pricing 1967294, splash-hide 1967295, manifest 1969245, resolved 1969639, leading-scoped 1970015, leading-page 1970015, pricing-ready 1971504, last-rows 1971504, rates-ready 1971962, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2359, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 280, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 82 |
| 111 | about | 45 | -10 | 15/21 | 150 | 374 |  |
| 112 | audit screen | 41 | +1 | 111/203 | 69 | 438 |  |
| 113 | audit 0 min | 0 | 0 | 9/10 | 200 | 445 |  |
| 114 | audit 1 min | 0 | 0 | 877/973 | 113 | 848 | 80 errors |
| 115 | audit 2 min | 0 |  | 246/277 | 113 | 821 | 80 errors |
| 116 | audit 4 min | 0 | 0 | 949/1051 | 113 | 877 | 80 errors |
| 117 | audit 5 min | 0 | 0 | 165/192 | 101 | 866 | 80 errors |
| 118 | audit 6 min | 0 |  | 672/777 | 109 | 948 | 80 errors |
| 119 | audit 8 min | 0 |  | 616/677 | 121 | 993 | 80 errors |
| 120 | audit 9 min | 0 | 0 | 953/1066 | 109 | 1042 | 80 errors |
| 121 | audit 10 min | 0 | 0 | 172/206 | 101 | 971 | 80 errors |
| 122 | audit 11 min | 0 |  | 682/770 | 105 | 1160 | 80 errors |
| 123 | audit 13 min | 0 | 0 | 637/705 | 113 | 1041 | 80 errors |
| 124 | audit 14 min | 0 |  | 227/273 | 46 | 1085 |  |
| 125 | audit 16 min | 0 |  | 17/27 | 85 | 1094 |  |
| 126 | audit finished | 0 | 0 | 103/175 | 73 | 1154 |  |
| 127 | audit result 1 | 0 | 0 |  |  | 1156 |  |
| 128 | audit result 2 | 0 | 0 |  |  | 1156 |  |
| 129 | audit result 3 | 0 | 0 |  |  | 1154 |  |
| 130 | audit result 4 | 0 | 0 |  |  | 1157 |  |
| 131 | audit result 5 | 0 | 0 |  |  | 1155 |  |
| 132 | audit result 6 | 0 | 0 |  |  | 1155 |  |
| 133 | audit result 7 | 0 | 0 |  |  | 1158 |  |
| 134 | audit result 8 | 0 | 0 |  |  | 1156 |  |
| 135 | audit result 9 | 0 | 0 |  |  | 1159 |  |
| 136 | audit result 10 | 0 | 0 |  |  | 1157 |  |
| 137 | audit result 11 | 0 | 0 |  |  | 1157 |  |
| 138 | audit result 12 | 0 | 0 |  |  | 1160 |  |
| 139 | about for debug log | 3843 | -374 | 23/37 | 65 | 1011 |  |
| 140 | debug log screen | 17 | -3 | 113/214 | 61 | 1004 |  |
| 141 | debug log uploaded | 0 | 0 | 30/31 | 85 | 1069 |  |

## Errors

### 1 open app
```
12-05 12:24:48.650 E/australianrates(14943): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 12:33:30.008 E/FrameTracker(14943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 12:34:33.937 E/FrameTracker(14943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 12:34:46.722 E/FrameTracker(14943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:34:49.241 E/ImeBackDispatcher(14943): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 3268217
```

### 53 save a rate
```
12-05 12:34:59.707 E/FrameTracker(14943): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:35:08.887 E/australianrates(21670): Not starting debugger since process cannot load the jdwp agent.
12-05 12:35:14.545 E/SurfaceSyncGroup(21670): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 12:35:14.546 E/SurfaceSyncGroup(21670): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 77 narrow saved accounts to an empty search
```
12-05 12:39:05.077 E/FrameTracker(21670): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 12:39:09.570 E/FrameTracker(21670): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 12:40:02.252 E/australianrates(25021): Not starting debugger since process cannot load the jdwp agent.
12-05 12:40:06.258 E/SurfaceSyncGroup(25021): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 12:40:06.258 E/SurfaceSyncGroup(25021): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 110 cold relaunch
```
12-05 12:44:23.275 E/australianrates(28292): Not starting debugger since process cannot load the jdwp agent.
12-05 12:44:27.261 E/SurfaceSyncGroup(28292): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 12:44:27.262 E/SurfaceSyncGroup(28292): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 114 audit 1 min
```
12-05 12:45:47.703 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9068.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":103.3,"liveStage:revision:verified:ms":51.5,"liveStage:Core asset:downloaded:ms":416.2,"liveStage:Core asset:hash-verified:ms":11.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":205.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":225.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":617.8,"liveStage:Details asset:downloaded:ms":1564.1,"liveStage:Details asset:hash-verified:ms":32.2,"liveStage:Details asset:native-inflated-and…
12-05 12:45:47.705 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:45:47.705 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:45:47.705 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:45:47.705 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:45:47.705 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:45:47.705 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:45:47.705 E/unknown:ReactNative(28292): _next@1:595425
```

### 115 audit 2 min
```
12-05 12:47:23.876 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"journey-calculator-warm","label":"Switch and save calculator (warm)","kind":"journey","status":"fail","durationMs":1310.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":497.1,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"calculator","journeyLabel":"Switch and save calculator","iteration":"warm","expectedPath":"/calculator","expectedSurface":"calculator.results","navigationKind":"stack","forwardMs":497.1,"firstReadyFrameObserved":true,"firstReadyFrameMs":199.12287600012496,"backgroundSettleMs":431.1,"destinationReadinessMs":199.1,"backMs":88.5,"firstBackMs":88.5,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/performan…
12-05 12:47:23.881 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:47:23.881 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:47:23.881 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:47:23.881 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:47:23.881 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:47:23.881 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:47:23.881 E/unknown:ReactNative(28292): _next@1:595425
```

### 116 audit 4 min
```
12-05 12:47:57.184 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6842.5,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-21","renderRevisionAfter":"state-24","actionMs":0.2,"preActionWaitMs":1.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-05 12:47:57.186 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:47:57.186 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:47:57.186 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:47:57.186 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:47:57.186 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:47:57.186 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:47:57.186 E/unknown:ReactNative(28292): _next@1:595425
```

### 117 audit 5 min
```
12-05 12:50:02.748 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-first-pass.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1917.2,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Traditional%20Credit%20Union%7CTCU009%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS9%20Child%20account","expectedPath":"/product/Traditional%20Credit%20Union%7CTCU009%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS9%20Child%20account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":816.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"r…
12-05 12:50:02.750 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:50:02.750 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:50:02.750 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:50:02.750 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:50:02.750 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:50:02.750 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:50:02.750 E/unknown:ReactNative(28292): _next@1:595425
```

### 118 audit 6 min
```
12-05 12:50:31.849 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1191.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":306.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":218.4,"forwardWorkMs":218.4,"navigationCommitMs":0,"firstReadyFrameMs":218.4,"firstRea…
12-05 12:50:31.851 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:50:31.851 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:50:31.851 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:50:31.851 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:50:31.851 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:50:31.851 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:50:31.851 E/unknown:ReactNative(28292): _next@1:595425
```

### 119 audit 8 min
```
12-05 12:52:06.681 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-first-pass.route.notices.notices.open","label":"route.notices: notices.open (first-pass)","kind":"journey","status":"fail","durationMs":942.9,"metrics":{"journeyId":"route.notices.notices.open","journeyLabel":"route.notices: notices.open","iteration":"cold","passId":"first-pass","scenarioId":"route.notices","semanticActionId":"notices.open","depth":0,"plannedExpectedPath":"/third-party-notices","expectedPath":"/third-party-notices","expectedSurface":"notices.document","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":228.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":75.2,"forwardWorkMs":75.2,"navigationCommitMs":0.1,"firstReadyFrameMs":75.2,"firstReadyFrameObserved":true,"rea…
12-05 12:52:06.682 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:52:06.682 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:52:06.682 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:52:06.682 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:52:06.682 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:52:06.682 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:52:06.682 E/unknown:ReactNative(28292): _next@1:595425
```

### 120 audit 9 min
```
12-05 12:53:10.369 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":6480.2,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":26,"actionRevisionAfter":27,"renderRevisionBefore":"state-22","renderRevisionAfter":"state-25","actionMs":0.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-05 12:53:10.371 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:53:10.371 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:53:10.371 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:53:10.371 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:53:10.371 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:53:10.371 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:53:10.371 E/unknown:ReactNative(28292): _next@1:595425
```

### 121 audit 10 min
```
12-05 12:55:14.751 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-repeat.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (repeat)","kind":"journey","status":"fail","durationMs":1724.8,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Traditional%20Credit%20Union%7CTCU009%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS9%20Child%20account","expectedPath":"/product/Traditional%20Credit%20Union%7CTCU009%7CTRANS_AND_SAVINGS_ACCOUNTS%7CS9%20Child%20account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":592.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedField…
12-05 12:55:14.753 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:55:14.753 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:55:14.753 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:55:14.753 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:55:14.753 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:55:14.753 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:55:14.753 E/unknown:ReactNative(28292): _next@1:595425
```

### 122 audit 11 min
```
12-05 12:55:44.933 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1145.8,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":299.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":192.5,"forwardWorkMs":192.5,"navigationCommitMs":0,"firstReadyFrameMs":192.5,"firstReadyFrameObser…
12-05 12:55:44.935 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:55:44.935 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:55:44.935 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:55:44.935 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:55:44.935 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:55:44.935 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:55:44.935 E/unknown:ReactNative(28292): _next@1:595425
```

### 123 audit 13 min
```
12-05 12:57:21.265 E/ReactNativeJS(28292): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaeo2bl-b7585035e6c35f3d","check":{"id":"deep-repeat.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (repeat)","kind":"journey","status":"fail","durationMs":932.6,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"warm","passId":"repeat","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":219.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":45.6,"forwardWorkMs":45.6,"navigationCommitMs":0,"firstReadyFrameMs":45.6,"firstReadyFrameObserved":true,"readinessMs":45.…
12-05 12:57:21.267 E/unknown:ReactNative(28292): ?anon_0_@1:3768935
12-05 12:57:21.267 E/unknown:ReactNative(28292): ?anon_0_@1:3774835
12-05 12:57:21.267 E/unknown:ReactNative(28292): SyntheticError@1:163572
12-05 12:57:21.267 E/unknown:ReactNative(28292): Wrapper@1:164087
12-05 12:57:21.267 E/unknown:ReactNative(28292): _callSuper@1:148960
12-05 12:57:21.267 E/unknown:ReactNative(28292): _construct@1:164435
12-05 12:57:21.267 E/unknown:ReactNative(28292): _next@1:595425
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 8 / 85 | 8 / 595 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 330, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4722, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

