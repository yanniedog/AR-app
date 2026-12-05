# App explorer: 1.0.499 (555)

**Real-use session FAIL vs 1.0.498: 4 broken, 12 friction, 6 slower**

- Broken: Nothing to read for 103.2 s on "open app"
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 6.7 s after "scroll product eligibility"
- Friction: No reaction for at least 5.5 s after "scroll product sources"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 5.3 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.5 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand visible fees" content 0.0 s to 2.4 s
- Slower: "scroll product eligibility" reaction from 3.6 s to at least 6.7 s
- Slower: "inspect term deposit quote" content 0.0 s to 2.9 s
- Slower: "start search from rates" reaction from 3.0 s to at least 5.3 s
- Slower: Dropped frames 48% to 67% on "inspect savings quote"
- Slower: "select second comparison rate" content 0.0 s to 2.5 s

**Initial Rates readiness:** no complete boot trace captured

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 137 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.498
**Audit live: outcome failed | 1037 s | audit log 875173 bytes (audit-log.txt) https://paste.c-net.org/9f509d22-eb74-c298-6d2c-fb2aa8ac213d | debug log 5703003 bytes read from host https://paste.c-net.org/e123fb6c-b5f3-b965-fa0c-4cca4ee2721e**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 116247 | +12732 | 2126/2850 | 93 | 486 | 2 UI dump failures; 6 errors; start 3436ms; boot js-start 87603, layout-mounted 88107, cache-read 88305, hydrated 88638, splash-hide 88638, manifest 89928, resolved 90663, core-fetched 99438, load-failed 101964 |
| 2 | scroll rates 1 | 3755 | -2363 | 45/61 | 73 | 673 |  |
| 3 | scroll rates 2 | 792 | -67 | 21/27 | 85 | 577 |  |
| 4 | scroll rates back | 694 | -5 |  |  | 572 |  |
| 5 | open product | 39 | -16 | 18/29 | 77 | 581 |  |
| 6 | scroll product | 833 | +110 | 53/78 | 77 | 593 |  |
| 7 | expand visible fees | 41 | +24 | 7/13 | 65 | 686 |  |
| 8 | expand product facts | 16 | -2594 | 241/341 | 81 | 674 |  |
| 9 | scroll product fees | 790 | -44 | 21/34 | 77 | 662 |  |
| 10 | scroll product eligibility | 867 | +85 | 31/50 | 81 | 662 |  |
| 11 | expand eligibility | 15 | 0 | 211/304 | 77 | 678 |  |
| 12 | expand constraints | 14 | -2 | 207/300 | 77 | 666 |  |
| 13 | scroll product sources | 799 | +51 | 24/32 | 73 | 655 |  |
| 14 | back to rates | 50 | -27 | 14/24 | 69 | 704 |  |
| 15 | open lenders | 41 | -1 | 20/23 | 250 | 660 |  |
| 16 | scroll lenders | 860 | +67 | 20/22 | 150 | 658 |  |
| 17 | back from lenders | 45 | +1 | 3/5 | 200 | 660 |  |
| 18 | switch to savings and see a priced account | 56 | +9 | 60/78 | 77 | 673 |  |
| 19 | switch to term deposits and see a priced offer | 46 | -1 | 83/114 | 81 | 682 |  |
| 20 | switch to home loans | 50 | -4 | 15/27 | 65 | 694 |  |
| 21 | open filters | 35 | -13 | 22/25 | 150 | 692 |  |
| 22 | close filters | 36 | -4 | 9/9 | 200 | 690 |  |
| 23 | open market | 45 | -5 | 14/29 | 73 | 701 |  |
| 24 | open bank response | 50 | -3 | 26/44 | 73 | 707 |  |
| 25 | back from bank response | 40 | -5 | 15/25 | 65 | 702 |  |
| 26 | open rba | 2441 | +11 | 16/29 | 65 | 720 |  |
| 27 | scroll rba | 831 | +22 | 30/52 | 77 | 716 |  |
| 28 | back from rba | 51 | +4 | 11/19 | 61 | 717 |  |
| 29 | scroll market | 756 | -23 | 30/52 | 69 | 714 |  |
| 30 | open saved | 42 | -2 | 13/21 | 69 | 718 |  |
| 31 | return to rates | 45 | -4 | 19/32 | 73 | 719 |  |
| 32 | verify Income Plus rate history | 54 | +4 | 15/24 | 73 | 746 |  |
| 33 | start category switch | 53 | +2 | 14/25 | 77 | 746 |  |
| 34 | open term deposits | 41 | -41 | 13/28 | 65 | 743 |  |
| 35 | verify term deposit rates | 794 | +34 | 32/53 | 69 | 746 |  |
| 36 | inspect term deposit quote | 77 | +38 | 16/28 | 65 | 748 |  |
| 37 | return from term deposit quote | 43 |  | 17/22 | 81 | 747 |  |
| 38 | restore home loans | 38 |  | 15/26 | 61 | 765 |  |
| 39 | start search from rates | 49 | -2 | 2/2 | 16 | 775 |  |
| 40 | open savings search | 56 | +9 | 16/27 | 53 | 774 |  |
| 41 | inspect savings quote | 53 | +10 | 20/30 | 69 | 771 |  |
| 42 | return from savings quote | 51 | +4 | 15/23 | 65 | 769 |  |
| 43 | search Macquarie | 1561 | -697 | 64/77 | 133 | 798 |  |
| 44 | verify Macquarie result | 15 | -1 | 14/16 | 32 | 780 |  |
| 45 | clear query and restore results | 49 | -17 | 40/47 | 150 | 795 |  |
| 46 | return from savings search | 79 | +33 | 27/41 | 89 | 808 |  |
| 47 | start filter rollback | 49 | -8 | 18/21 | 16 | 809 |  |
| 48 | open mortgage filter draft | 38 | -10 | 25/26 | 250 | 805 |  |
| 49 | select fixed in draft | 45 | +5 | 8/11 | 101 | 803 |  |
| 50 | discard unsaved filter draft | 38 | -1 | 9/13 | 113 | 806 |  |
| 51 | verify fixed was not applied | 42 | +5 | 22/27 | 200 | 809 |  |
| 52 | close verified filter draft | 37 | -5 | 12/13 | 125 | 808 |  |
| 53 | start save from rates | 54 | +9 | 18/20 | 32 | 826 | 1 errors |
| 54 | open unsaved rate | 37 | -3 | 3/4 | 81 | 805 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 49 | -2 | 1/2 | 16 | 828 | 1 errors |
| 56 | enter selection mode | 40 | -7 | 7/13 | 61 | 820 |  |
| 57 | select first comparison rate | 44 | +5 | 9/15 | 46 | 814 |  |
| 58 | select second comparison rate | 37 | +23 | 8/16 | 65 | 819 |  |
| 59 | open two-rate comparison | 44 |  | 22/32 | 89 | 831 |  |
| 60 | return from two-rate comparison | 43 |  | 22/30 | 97 | 830 |  |
| 61 | open savings profile | 45 | -8 | 18/26 | 77 | 842 |  |
| 62 | open savings features | 50 | -6 | 22/25 | 200 | 827 |  |
| 63 | require Card access | 55 | +13 | 11/15 | 85 | 874 |  |
| 64 | require PayID | 38 | -3 |  |  | 769 |  |
| 65 | require Unlimited transactions | 47 | -44 | 25/29 | 97 | 782 |  |
| 66 | require Bill payment | 61 | +11 |  |  | 797 |  |
| 67 | save four savings features | 51 | -6 | 25/29 | 101 | 786 |  |
| 68 | open savings rate kinds | 42 | +3 |  |  | 792 |  |
| 69 | choose ongoing savings | 46 | -7 | 48/54 | 150 | 792 |  |
| 70 | reconcile saved savings matches | 4455 | -57 | 68/102 | 81 | 794 |  |
| 71 | narrow saved accounts to an empty search | 6754 | +1549 | 58/69 | 105 | 811 | UI assertion failed: missing ["No matching products"], still visible []; 2 errors |
| 72 | restore audit profile | 103 | -16 | 43/56 | 61 | 808 |  |
| 73 | clear audit requirements | 36 | 0 | 18/37 | 61 | 785 |  |
| 74 | leave savings profile | 43 | -6 |  |  | 793 |  |
| 75 | cold start | 13912 | -1779 | 27/36 | 300 | 347 | 3 errors; start 5599ms; boot js-start 1087258, layout-mounted 1087500, hydrated 1087592, cache-read 1088971, core-ready 1089779, rows-prepared 1089909, search-index-idle 1089909, detail-filters-idle 1089909, leading-requested 1089909, last-pricing 1089909, splash-hide 1089911, manifest 1091874, resolved 1092242, leading-scoped 1092671, leading-page 1092671, pricing-ready 1094144, last-rows 1094144, rates-ready 1094563, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2128, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 247, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 57 |
| 76 | /browse | 3251 | +3205 | 4/4 | 32 | 369 |  |
| 77 | /watchlist | 46 | -17 | 6/6 | 53 | 421 |  |
| 78 | /market | 47 | -9 |  |  | 425 |  |
| 79 | /tools | 42 | -7 |  |  | 421 |  |
| 80 | /trends | 40 | -20 | 31/43 | 85 | 449 |  |
| 81 | /search | 53 | +6 | 6/7 | 550 | 485 |  |
| 82 | /banks | 70 | -36 | 35/43 | 105 | 494 |  |
| 83 | /bank-rates | 42 | -3 | 21/28 | 73 | 478 |  |
| 84 | /categories | 41 | -10 | 32/49 | 93 | 481 |  |
| 85 | /catalogue | 46 | -2 | 27/42 | 93 | 509 |  |
| 86 | /compare | 2625 | +66 | 14/16 | 105 | 503 |  |
| 87 | /matches | 3291 | +209 | 35/47 | 89 | 506 |  |
| 88 | /calculator | 42 | -5 | 15/21 | 73 | 495 |  |
| 89 | /projections | 40 | -4 | 21/31 | 81 | 501 |  |
| 90 | /profile | 42 | -1 | 16/27 | 73 | 506 |  |
| 91 | /research | 47 | 0 | 19/29 | 89 | 517 |  |
| 92 | /rba | 45 | +4 | 19/27 | 61 | 512 |  |
| 93 | /rba-response | 46 | +3 | 23/33 | 69 | 542 |  |
| 94 | /settings | 43 | -7 | 26/38 | 73 | 537 |  |
| 95 | /about | 47 | -5 | 19/26 | 61 | 554 |  |
| 96 | /terms | 48 | +2 | 18/25 | 65 | 545 |  |
| 97 | /privacy | 41 | +2 | 1/2 | 16 | 556 |  |
| 98 | /third-party-notices | 41 | -12 | 15/23 | 65 | 557 |  |
| 99 | /node | 46 | +2 | 39/49 | 97 | 576 |  |
| 100 | /passthrough | 3905 | +3862 | 38/50 | 93 | 577 |  |
| 101 | /calculation-receipt | 44 | -3 | 19/29 | 77 | 538 |  |
| 102 | /rate-receipt | 46 | -3 | 10/12 | 65 | 519 |  |
| 103 | warm resume | 1150 | +527 | 5/6 | 150 | 518 | start 314ms |
| 104 | cold relaunch | 12929 | -1138 | 27/33 | 300 | 349 | 3 errors; start 4520ms; boot js-start 1349303, layout-mounted 1349526, hydrated 1349590, cache-read 1350939, core-ready 1351761, rows-prepared 1351934, search-index-idle 1351934, detail-filters-idle 1351934, leading-requested 1351934, last-pricing 1351934, splash-hide 1351936, manifest 1354004, resolved 1354482, leading-scoped 1354703, leading-page 1354703, pricing-ready 1356225, last-rows 1356225, rates-ready 1356823, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2251, filter-runs 2, filter-rows 36482, filter-yields 13, filter-ms 424, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 60 |
| 105 | about | 67 | +14 | 17/22 | 101 | 381 |  |
| 106 | audit screen | 40 | 0 | 104/200 | 65 | 423 |  |
| 107 | audit 0 min | 0 | 0 | 9/10 | 250 | 428 |  |
| 108 | audit 1 min | 0 |  | 1011/1186 | 109 | 832 | 80 errors |
| 109 | audit 3 min | 0 |  | 240/256 | 109 | 844 | 80 errors |
| 110 | audit 4 min | 0 | 0 | 144/156 | 113 | 810 | 80 errors |
| 111 | audit 5 min | 0 | 0 | 819/956 | 105 | 900 | 80 errors |
| 112 | audit 6 min | 0 |  | 447/530 | 105 | 898 | 80 errors |
| 113 | audit 7 min | 0 | 0 | 561/637 | 117 | 981 | 80 errors |
| 114 | audit 8 min | 0 |  | 333/365 | 109 | 1003 | 80 errors |
| 115 | audit 9 min | 0 | 0 | 177/193 | 109 | 931 | 80 errors |
| 116 | audit 11 min | 0 |  | 803/919 | 109 | 1094 | 80 errors |
| 117 | audit 12 min | 0 | 0 | 660/756 | 105 | 1141 | 80 errors |
| 118 | audit 13 min | 0 |  | 558/641 | 117 | 1035 | 80 errors |
| 119 | audit 15 min | 0 | 0 | 161/193 | 40 | 1058 |  |
| 120 | audit 16 min | 0 |  | 84/96 | 69 | 1095 |  |
| 121 | audit 17 min | 0 |  | 38/54 | 73 | 1169 |  |
| 122 | audit finished | 0 | 0 | 95/161 | 73 | 1158 |  |
| 123 | audit result 1 | 0 | 0 |  |  | 1155 |  |
| 124 | audit result 2 | 0 | 0 |  |  | 1153 |  |
| 125 | audit result 3 | 0 | 0 |  |  | 1153 |  |
| 126 | audit result 4 | 0 | 0 |  |  | 1156 |  |
| 127 | audit result 5 | 0 | 0 |  |  | 1153 |  |
| 128 | audit result 6 | 0 | 0 |  |  | 1157 |  |
| 129 | audit result 7 | 0 | 0 |  |  | 1154 |  |
| 130 | audit result 8 | 0 | 0 |  |  | 1157 |  |
| 131 | audit result 9 | 0 | 0 |  |  | 1158 |  |
| 132 | audit result 10 | 0 | 0 |  |  | 1155 |  |
| 133 | audit result 11 | 0 | 0 |  |  | 1155 |  |
| 134 | audit result 12 | 0 | 0 |  |  | 1158 |  |
| 135 | about for debug log | 54 | -1 | 25/37 | 61 | 1063 |  |
| 136 | debug log screen | 22 | +5 | 112/217 | 61 | 1002 |  |
| 137 | debug log uploaded | 0 | 0 | 28/33 | 93 | 1088 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4994): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
1 W/ReactNativeJS( 4994): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

## Errors

### 1 open app
```
12-05 21:01:40.332 E/australianrates( 4994): Not starting debugger since process cannot load the jdwp agent.
12-05 21:01:53.384 E/unknown:SurfaceMountingManager( 4994): Stopping surface [1]
12-05 21:01:53.386 E/unknown:SurfaceMountingManager( 4994): Surface [1] was stopped on SurfaceMountingManager.
12-05 21:01:53.390 E/unknown:IntBufferBatchMountItem( 4994): Skipping batch of MountItems; was stopped [1].
12-05 21:02:16.079 W/ReactNativeJS( 4994): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
12-05 21:02:16.079 W/ReactNativeJS( 4994): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

### 53 start save from rates
```
12-05 21:14:19.049 E/FrameTracker( 4994): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 21:14:31.127 E/FrameTracker( 4994): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-05 21:17:18.485 E/FrameTracker( 4994): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 21:17:20.604 E/FrameTracker( 4994): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-05 21:18:20.399 E/australianrates(17095): Not starting debugger since process cannot load the jdwp agent.
12-05 21:18:25.871 E/SurfaceSyncGroup(17095): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 21:18:25.872 E/SurfaceSyncGroup(17095): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 104 cold relaunch
```
12-05 21:22:43.518 E/australianrates(20424): Not starting debugger since process cannot load the jdwp agent.
12-05 21:22:47.904 E/SurfaceSyncGroup(20424): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 21:22:47.904 E/SurfaceSyncGroup(20424): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 108 audit 1 min
```
12-05 21:24:07.116 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8925,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":202.8,"liveStage:revision:verified:ms":49.3,"liveStage:Core asset:downloaded:ms":429,"liveStage:Core asset:hash-verified:ms":4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":161.2,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":231.4,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":578.9,"liveStage:Details asset:downloaded:ms":1412.2,"liveStage:Details asset:hash-verified:ms":27.8,"liveStage:Details asset:native-inflated-and-text…
12-05 21:24:07.118 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:24:07.118 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:24:07.118 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:24:07.118 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:24:07.118 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:24:07.118 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:24:07.118 E/unknown:ReactNative(20424): _next@1:595681
```

### 109 audit 3 min
```
12-05 21:26:05.370 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2829.7,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":406.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1693.7,"forwardWorkMs":1693.7,"navigationCommitMs":1313.7,"firstReadyFrameMs":380,"firstReadyFrameObserved":true,"readinessMs":380,"backgroundSettleMs":72…
12-05 21:26:05.372 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:26:05.372 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:26:05.372 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:26:05.372 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:26:05.372 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:26:05.372 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:26:05.372 E/unknown:ReactNative(20424): _next@1:595681
```

### 110 audit 4 min
```
12-05 21:27:02.625 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1862,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-30","actionMs":90.9,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries"…
12-05 21:27:02.626 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:27:02.626 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:27:02.626 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:27:02.626 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:27:02.626 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:27:02.626 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:27:02.626 E/unknown:ReactNative(20424): _next@1:595681
```

### 111 audit 5 min
```
12-05 21:27:37.841 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3751.3,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":143.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2943.4,"forwardWorkMs":2943.4,"navigationCommitMs":0,"firstReadyFrameMs":2943.4,"firstReadyFrameObserved":true,"readinessMs":2943.4,"backgroundSett…
12-05 21:27:37.843 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:27:37.843 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:27:37.843 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:27:37.843 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:27:37.843 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:27:37.843 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:27:37.843 E/unknown:ReactNative(20424): _next@1:595681
```

### 112 audit 6 min
```
12-05 21:29:13.875 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":977.6,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-06:6f712f6459ac…:state-10","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":265.9,"preActionWaitMs":6.1,"preActionQuietWindowReus…
12-05 21:29:13.876 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:29:13.876 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:29:13.876 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:29:13.876 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:29:13.876 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:29:13.876 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:29:13.876 E/unknown:ReactNative(20424): _next@1:595681
```

### 113 audit 7 min
```
12-05 21:30:24.759 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":8019.5,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":f…
12-05 21:30:24.760 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:30:24.760 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:30:24.760 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:30:24.760 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:30:24.760 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:30:24.760 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:30:24.760 E/unknown:ReactNative(20424): _next@1:595681
```

### 114 audit 8 min
```
12-05 21:31:30.158 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-first-pass.redirect.changes.redirect.changes.verify","label":"redirect.changes: redirect.changes.verify (first-pass)","kind":"journey","status":"fail","durationMs":3957.9,"metrics":{"journeyId":"redirect.changes.redirect.changes.verify","journeyLabel":"redirect.changes: redirect.changes.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.changes","semanticActionId":"redirect.changes.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":42.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":3250.7,"forwardWorkMs":3250.7,"navigationCommitMs":391.3,"firstReady…
12-05 21:31:30.160 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:31:30.160 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:31:30.160 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:31:30.160 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:31:30.160 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:31:30.160 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:31:30.160 E/unknown:ReactNative(20424): _next@1:595681
```

### 115 audit 9 min
```
12-05 21:32:28.477 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-repeat.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (repeat)","kind":"journey","status":"fail","durationMs":10014.3,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":103.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":289.5,"firstReadyFrameObserved":false,"readinessMs":9618.9,"backgroundSettleMs":0,"backgroundUnsettled":true,"stepLimitEx…
12-05 21:32:28.479 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:32:28.479 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:32:28.479 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:32:28.479 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:32:28.479 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:32:28.479 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:32:28.479 E/unknown:ReactNative(20424): _next@1:595681
```

### 116 audit 11 min
```
12-05 21:33:17.893 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":2335,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-05 21:33:17.896 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:33:17.896 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:33:17.896 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:33:17.896 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:33:17.896 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:33:17.896 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:33:17.896 E/unknown:ReactNative(20424): _next@1:595681
```

### 117 audit 12 min
```
12-05 21:34:49.041 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1080.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":360.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":57.1,"forwardWorkMs":57.1,"navigationCommitMs":0,"firstReadyFrameMs":57.1,"firstReadyFrameObserved…
12-05 21:34:49.050 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:34:49.050 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:34:49.050 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:34:49.050 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:34:49.050 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:34:49.050 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:34:49.050 E/unknown:ReactNative(20424): _next@1:595681
```

### 118 audit 13 min
```
12-05 21:36:37.978 E/ReactNativeJS(20424): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxax6n7r-3ce9b0635477fa72","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":9919.6,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":95.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 21:36:37.980 E/unknown:ReactNative(20424): ?anon_0_@1:3794246
12-05 21:36:37.980 E/unknown:ReactNative(20424): ?anon_0_@1:3800146
12-05 21:36:37.980 E/unknown:ReactNative(20424): SyntheticError@1:163828
12-05 21:36:37.980 E/unknown:ReactNative(20424): Wrapper@1:164343
12-05 21:36:37.980 E/unknown:ReactNative(20424): _callSuper@1:149216
12-05 21:36:37.980 E/unknown:ReactNative(20424): _construct@1:164691
12-05 21:36:37.980 E/unknown:ReactNative(20424): _next@1:595681
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 9 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 44
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 334, bank response unavailable 1
CDR values within rate type and published term: value present 4721, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

