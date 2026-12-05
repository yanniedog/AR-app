# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.501: 5 broken, 9 friction, 7 slower**

- Broken: Nothing to read for 58.9 s on "open app"
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.8 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "back to rates"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.7 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: "back to rates" content 2.5 s to 9.1 s
- Slower: "back to rates" reaction from 2.5 s to at least 4.6 s
- Slower: Dropped frames 70% to 88% on "open filters"
- Slower: "start category switch" content 2.5 s to 4.6 s
- Slower: Dropped frames 52% to 84% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.3 s

**Initial Rates readiness:** 96.0 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 129 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 19
Baseline 1.0.501
**Audit live: outcome failed | 1195 s | audit log 865566 bytes (audit-log.txt) https://paste.c-net.org/c0d41b39-b910-4773-ce2a-10566451b0b8 | debug log 5547896 bytes read from host https://paste.c-net.org/ddb1da2c-e85e-ed99-0a93-cabc3542fc20**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 74472 | +19847 | 1393/1870 | 89 | 520 | 1 UI dump failures; 4 errors; start 3820ms |
| 2 | scroll rates 1 | 6506 | +2484 | 30/37 | 150 | 681 | boot js-start 84659, layout-mounted 85119, cache-read 85373, hydrated 85905, splash-hide 85905, manifest 87133, resolved 88208, core-fetched 97661, core-saved 99494, pricing-wait-suitability 99727, search-index-idle 99727, details-start 101642, details-fetched 117979, rows-prepared 140218, detail-filters-idle 140218, leading-requested 140218, last-pricing 140218, suitability-built 143246, post-refresh-wait 146606, leading-scoped 161175, leading-page 161175, refresh-done 178135, pricing-ready 179920, last-rows 179920, rates-ready 180703, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 267, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 34140, filter-runs 2, filter-rows 36482, filter-yields 15, filter-ms 279, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 152 |
| 3 | scroll rates 2 | 811 | +15 | 26/33 | 113 | 645 |  |
| 4 | scroll rates back | 736 | -15 |  |  | 563 |  |
| 5 | open product | 50 | -33 | 15/25 | 85 | 559 |  |
| 6 | scroll product | 698 | -54 | 16/25 | 77 | 557 |  |
| 7 | expand visible fees | 16 | -3 |  |  | 558 |  |
| 8 | expand product facts | 2694 | +2563 | 62/91 | 81 | 644 |  |
| 9 | scroll product fees | 851 | +32 | 18/23 | 81 | 654 |  |
| 10 | scroll product eligibility | 777 | -3 | 35/53 | 81 | 671 |  |
| 11 | expand eligibility | 47 | +28 | 40/66 | 81 | 667 |  |
| 12 | expand constraints | 112 | +62 | 8/14 | 57 | 633 |  |
| 13 | scroll product sources | 704 | -151 | 13/26 | 65 | 630 |  |
| 14 | back to rates | 6934 | +6878 | 10/22 | 65 | 639 |  |
| 15 | open lenders | 43 | -20 | 19/22 | 250 | 631 |  |
| 16 | scroll lenders | 851 | -153 | 21/22 | 125 | 629 |  |
| 17 | back from lenders | 41 | -5 | 6/8 | 150 | 631 |  |
| 18 | switch to savings and see a priced account | 82 | +6 | 54/69 | 97 | 648 |  |
| 19 | switch to term deposits and see a priced offer | 53 | -16 | 80/115 | 97 | 655 |  |
| 20 | switch to home loans | 65 | -1 | 17/28 | 73 | 674 |  |
| 21 | open filters | 45 | -6 | 22/25 | 150 | 665 |  |
| 22 | close filters | 39 | -13 | 8/9 | 150 | 664 |  |
| 23 | open market | 38 | -16 | 20/30 | 73 | 675 |  |
| 24 | open bank response | 49 | -9 | 23/38 | 89 | 680 |  |
| 25 | back from bank response | 42 | -11 | 12/22 | 65 | 675 |  |
| 26 | open rba | 2678 | -228 | 73/84 | 69 | 692 |  |
| 27 | scroll rba | 833 | +47 | 32/51 | 65 | 686 |  |
| 28 | back from rba | 49 | -7 | 11/20 | 65 | 687 |  |
| 29 | scroll market | 808 | +41 | 37/54 | 73 | 684 |  |
| 30 | open saved | 75 | +23 | 17/26 | 85 | 688 |  |
| 31 | return to rates | 50 | -4 | 21/31 | 69 | 712 |  |
| 32 | verify Income Plus rate history | 70 | -13 | 14/21 | 73 | 715 |  |
| 33 | start category switch | 2308 | +2247 | 13/23 | 69 | 734 |  |
| 34 | open term deposits | 50 | -1 | 16/28 | 65 | 748 |  |
| 35 | verify term deposit rates | 720 | -23 | 20/27 | 81 | 742 |  |
| 36 | inspect term deposit quote | 46 | -11 | 14/26 | 81 | 752 |  |
| 37 | return from term deposit quote | 43 | -8 | 14/24 | 81 | 755 |  |
| 38 | restore home loans | 44 | -7 | 14/26 | 81 | 794 |  |
| 39 | start search from rates | 53 | -10 | 1/1 | 16 | 782 |  |
| 40 | open savings search | 48 | -35 | 18/29 | 65 | 745 |  |
| 41 | inspect savings quote | 39 | -17 | 17/29 | 101 | 734 |  |
| 42 | return from savings quote | 50 | +1 | 16/22 | 77 | 733 |  |
| 43 | search Macquarie | 2897 | +807 | 89/98 | 150 | 746 | 1 errors |
| 44 | verify Macquarie result | 15 | -4 | 13/16 | 16 | 736 |  |
| 45 | clear query and restore results | 44 | -7 | 35/41 | 150 | 750 |  |
| 46 | return from savings search | 48 | -2 | 32/40 | 109 | 762 |  |
| 47 | start filter rollback | 50 | -7 | 15/16 | 16 | 753 |  |
| 48 | open mortgage filter draft | 41 | -8 | 22/27 | 300 | 757 |  |
| 49 | select fixed in draft | 76 | +29 | 11/12 | 150 | 758 |  |
| 50 | discard unsaved filter draft | 36 | -9 | 10/11 | 150 | 759 |  |
| 51 | verify fixed was not applied | 41 | -8 | 23/25 | 150 | 764 | 1 errors |
| 52 | close verified filter draft | 42 | -4 | 13/13 | 105 | 762 |  |
| 53 | start save from rates | 50 | -16 | 17/17 | 16 | 760 |  |
| 54 | open unsaved rate | 38 | -6 | 2/3 | 46 | 759 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 53 | -1 | 1/1 | 16 | 762 | 1 errors |
| 56 | enter selection mode | 44 | -22 | 7/13 | 61 | 773 |  |
| 57 | select first comparison rate | 69 | +19 | 9/15 | 69 | 766 |  |
| 58 | select second comparison rate | 47 | +5 | 10/16 | 65 | 770 |  |
| 59 | open two-rate comparison | 47 | -17 | 21/33 | 101 | 780 |  |
| 60 | return from two-rate comparison | 40 | -8 | 20/28 | 85 | 780 |  |
| 61 | open savings profile | 61 | +1 | 17/25 | 73 | 777 |  |
| 62 | open savings features | 45 | +1 | 19/25 | 150 | 776 |  |
| 63 | require Card access | 42 | -22 | 10/14 | 97 | 790 |  |
| 64 | require PayID | 59 | +11 |  |  | 789 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 65 | restore audit profile | 51 | -53 | 14/16 | 105 | 824 |  |
| 66 | clear audit requirements | 15 | -36 | 48/57 | 109 | 792 | not found: {"contains":"Clear all saved requirements"} |
| 67 | cold start | 9469 | -3792 | 16/21 | 450 | 261 | 3 errors; start 5176ms |
| 68 | /browse | 2342 | +2268 | 5/6 | 350 | 362 | boot js-start 826561, layout-mounted 826785, hydrated 826881, cache-read 828225, core-ready 829080, pricing-wait-suitability 829243, search-index-idle 829244, splash-hide 829245, manifest 831402, resolved 831678, details-cache-read 833951, suitability-built 834035, rows-prepared 834062, detail-filters-idle 834062, last-pricing 834062, post-refresh-wait 834334, pricing-ready 841869, last-rows 841869, rates-ready 842820, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 168, pricing-scope-ms 7628, filter-runs 2, filter-rows 36482, filter-yields 12, filter-ms 218, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 76 |
| 69 | /watchlist | 42 | -20 | 4/5 | 36 | 359 |  |
| 70 | /market | 60 | -1 |  |  | 422 |  |
| 71 | /tools | 43 | -11 |  |  | 420 |  |
| 72 | /trends | 5912 | +5854 | 30/40 | 93 | 437 |  |
| 73 | /search | 44 | -4 | 4/5 | 250 | 465 |  |
| 74 | /banks | 134 | +46 | 40/52 | 101 | 471 |  |
| 75 | /bank-rates | 44 | -13 | 21/30 | 93 | 476 |  |
| 76 | /categories | 52 | +1 | 37/48 | 81 | 504 |  |
| 77 | /catalogue | 54 | +2 | 30/40 | 117 | 518 |  |
| 78 | /compare | 43 | -14 | 12/13 | 133 | 499 |  |
| 79 | /matches | 42 | -15 | 34/46 | 101 | 518 |  |
| 80 | /calculator | 48 | +1 | 14/22 | 81 | 506 |  |
| 81 | /projections | 54 | +1 | 29/41 | 85 | 501 |  |
| 82 | /profile | 42 | -7 | 18/26 | 69 | 460 |  |
| 83 | /research | 43 | -12 | 18/31 | 69 | 464 |  |
| 84 | /rba | 77 | -5 | 12/23 | 93 | 474 |  |
| 85 | /rba-response | 43 | -12 | 17/32 | 69 | 477 |  |
| 86 | /settings | 48 | -6 | 18/24 | 117 | 480 |  |
| 87 | /about | 48 | -9 | 15/23 | 81 | 480 |  |
| 88 | /terms | 53 | +4 | 16/25 | 93 | 481 |  |
| 89 | /privacy | 50 | +1 |  |  | 481 |  |
| 90 | /third-party-notices | 61 | +2 | 19/26 | 73 | 484 |  |
| 91 | /node | 44 | -11 | 31/42 | 101 | 500 |  |
| 92 | /passthrough | 44 | -7 | 30/47 | 89 | 482 |  |
| 93 | /calculation-receipt | 48 | -6 | 16/24 | 77 | 474 |  |
| 94 | /rate-receipt | 50 | -3 | 9/9 | 105 | 475 |  |
| 95 | warm resume | 464 | -62 | 5/5 | 101 | 474 |  |
| 96 | cold relaunch | 8382 | -7664 | 11/14 | 1150 | 262 | 3 errors; start 4379ms |
| 97 | about | 133 | +63 | 13/21 | 97 | 252 |  |
| 98 | audit screen | 43 | -6 | 111/197 | 69 | 370 |  |
| 99 | audit 0 min | 0 | 0 | 29/29 | 89 | 576 |  |
| 100 | audit 1 min | 0 |  | 1003/1158 | 113 | 755 | 80 errors |
| 101 | audit 3 min | 0 | 0 | 281/316 | 101 | 879 | 80 errors |
| 102 | audit 5 min | 0 | 0 | 304/332 | 121 | 864 | 80 errors |
| 103 | audit 6 min | 0 |  | 609/710 | 109 | 895 | 80 errors |
| 104 | audit 7 min | 0 | 0 | 594/687 | 105 | 950 | 80 errors |
| 105 | audit 9 min | 0 | 0 | 322/369 | 113 | 948 | 76 errors |
| 106 | audit 10 min | 0 | 0 | 489/539 | 113 | 871 | 80 errors |
| 107 | audit 11 min | 0 | 0 | 111/116 | 89 | 909 | 80 errors |
| 108 | audit 12 min | 0 | 0 | 801/911 | 117 | 985 | 80 errors |
| 109 | audit 14 min | 0 | 0 | 451/523 | 105 | 974 | 80 errors |
| 110 | audit 15 min | 0 |  | 400/444 | 109 | 1066 | 80 errors |
| 111 | audit 17 min | 0 |  | 535/616 | 109 | 1065 | 80 errors |
| 112 | audit 18 min | 0 |  | 134/158 | 48 | 971 |  |
| 113 | audit 19 min | 0 |  | 21/29 | 97 | 952 |  |
| 114 | audit finished | 0 | 0 | 92/145 | 69 | 988 |  |
| 115 | audit result 1 | 0 | 0 |  |  | 984 |  |
| 116 | audit result 2 | 0 | 0 |  |  | 988 |  |
| 117 | audit result 3 | 0 | 0 |  |  | 986 |  |
| 118 | audit result 4 | 0 | 0 |  |  | 988 |  |
| 119 | audit result 5 | 0 | 0 |  |  | 986 |  |
| 120 | audit result 6 | 0 | 0 |  |  | 986 |  |
| 121 | audit result 7 | 0 | 0 |  |  | 989 |  |
| 122 | audit result 8 | 0 | 0 |  |  | 987 |  |
| 123 | audit result 9 | 0 | 0 |  |  | 990 |  |
| 124 | audit result 10 | 0 | 0 |  |  | 988 |  |
| 125 | audit result 11 | 0 | 0 |  |  | 991 |  |
| 126 | audit result 12 | 0 | 0 |  |  | 993 |  |
| 127 | about for debug log | 3171 | -70 | 21/33 | 77 | 1003 |  |
| 128 | debug log screen | 18 | -3 | 119/215 | 65 | 1022 |  |
| 129 | debug log uploaded | 0 | 0 | 29/32 | 93 | 1140 |  |

## Errors

### 1 open app
```
12-05 22:31:44.875 E/australianrates( 4877): Not starting debugger since process cannot load the jdwp agent.
12-05 22:32:05.949 E/unknown:SurfaceMountingManager( 4877): Stopping surface [1]
12-05 22:32:05.959 E/unknown:IntBufferBatchMountItem( 4877): Skipping batch of MountItems; was stopped [1].
12-05 22:32:05.959 E/unknown:SurfaceMountingManager( 4877): Surface [1] was stopped on SurfaceMountingManager.
```

### 43 search Macquarie
```
12-05 22:40:15.044 E/FrameTracker( 4877): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-05 22:41:21.760 E/FrameTracker( 4877): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 22:41:34.373 E/FrameTracker( 4877): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 22:41:45.746 E/FrameTracker( 4877): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 67 cold start
```
12-05 22:44:07.788 E/australianrates(14493): Not starting debugger since process cannot load the jdwp agent.
12-05 22:44:12.854 E/SurfaceSyncGroup(14493): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 22:44:12.855 E/SurfaceSyncGroup(14493): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 96 cold relaunch
```
12-05 22:48:01.977 E/australianrates(17969): Not starting debugger since process cannot load the jdwp agent.
12-05 22:48:06.237 E/SurfaceSyncGroup(17969): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 22:48:06.238 E/SurfaceSyncGroup(17969): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 100 audit 1 min
```
12-05 22:49:14.011 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9234.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":164,"liveStage:revision:verified:ms":50.1,"liveStage:Core asset:downloaded:ms":400.8,"liveStage:Core asset:hash-verified:ms":19.7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":194.4,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":241.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":657.2,"liveStage:Details asset:downloaded:ms":1421.3,"liveStage:Details asset:hash-verified:ms":27.3,"liveStage:Details asset:native-inflated-and…
12-05 22:49:14.013 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:49:14.013 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:49:14.013 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:49:14.013 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:49:14.013 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:49:14.013 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:49:14.013 E/unknown:ReactNative(17969): _next@1:595681
```

### 101 audit 3 min
```
12-05 22:51:24.806 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10018.5,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":76.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1058.9,"firstReadyFrameObserved":false,"readinessMs":8880.1,"backgroundSettleMs":0,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimit…
12-05 22:51:24.807 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:51:24.807 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:51:24.807 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:51:24.807 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:51:24.807 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:51:24.807 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:51:24.807 E/unknown:ReactNative(17969): _next@1:595681
```

### 102 audit 5 min
```
12-05 22:52:52.609 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.cancel","label":"route.rates-sheets: search.filters.cancel (first-pass)","kind":"journey","status":"fail","durationMs":10014.6,"metrics":{"journeyId":"route.rates-sheets.search.filters.cancel","journeyLabel":"route.rates-sheets: search.filters.cancel","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.cancel","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.3,"preActionWaitMs":9.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedAction…
12-05 22:52:52.611 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:52:52.611 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:52:52.611 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:52:52.611 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:52:52.611 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:52:52.611 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:52:52.611 E/unknown:ReactNative(17969): _next@1:595681
```

### 103 audit 6 min
```
12-05 22:54:02.106 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":10006.4,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":162.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1320.2,"firstReadyFrameObserved":false,"readinessMs":8518.2,"backgroundSettleMs":0,"backg…
12-05 22:54:02.107 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:54:02.107 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:54:02.107 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:54:02.107 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:54:02.107 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:54:02.107 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:54:02.107 E/unknown:ReactNative(17969): _next@1:595681
```

### 104 audit 7 min
```
12-05 22:55:15.972 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1334.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Geelong%20Bank%7CS8%7CTRANS_AND_SAVINGS_ACCOUNTS%7CAffinity%20Savers","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore"…
12-05 22:55:15.973 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:55:15.973 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:55:15.973 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:55:15.973 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:55:15.973 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:55:15.973 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:55:15.973 E/unknown:ReactNative(17969): _next@1:595681
```

### 105 audit 9 min
```
12-05 22:57:17.073 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":10018.3,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":319.3,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,…
12-05 22:57:17.074 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:57:17.074 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:57:17.074 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:57:17.074 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:57:17.074 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:57:17.074 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:57:17.074 E/unknown:ReactNative(17969): _next@1:595681
```

### 106 audit 10 min
```
12-05 22:57:58.339 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-first-pass.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (first-pass)","kind":"journey","status":"fail","durationMs":10002.7,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":48.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":395.5,"firstReadyFrameObserved":false,"readinessMs":9553.7,"…
12-05 22:57:58.341 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:57:58.341 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:57:58.341 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:57:58.341 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:57:58.341 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:57:58.341 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:57:58.341 E/unknown:ReactNative(17969): _next@1:595681
```

### 107 audit 11 min
```
12-05 22:59:55.106 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-repeat.route.rates-sheets.search.filters.cancel","label":"route.rates-sheets: search.filters.cancel (repeat)","kind":"journey","status":"fail","durationMs":10008.3,"metrics":{"journeyId":"route.rates-sheets.search.filters.cancel","journeyLabel":"route.rates-sheets: search.filters.cancel","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.cancel","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":31,"actionRevisionAfter":32,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.1,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-05 22:59:55.108 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 22:59:55.108 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 22:59:55.108 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 22:59:55.108 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 22:59:55.108 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 22:59:55.108 E/unknown:ReactNative(17969): _construct@1:164691
12-05 22:59:55.108 E/unknown:ReactNative(17969): _next@1:595681
```

### 108 audit 12 min
```
12-05 23:00:37.884 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":10051.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":36,"actionRevisionAfter":37,"renderRevisionBefore":"state-15","renderRevisionAfter":"state-20","actionMs":92.3,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preAction…
12-05 23:00:37.886 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 23:00:37.886 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 23:00:37.886 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 23:00:37.886 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 23:00:37.886 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 23:00:37.886 E/unknown:ReactNative(17969): _construct@1:164691
12-05 23:00:37.886 E/unknown:ReactNative(17969): _next@1:595681
```

### 109 audit 14 min
```
12-05 23:02:18.122 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1283.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Geelong%20Bank%7CS8%7CTRANS_AND_SAVINGS_ACCOUNTS%7CAffinity%20Savers","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-…
12-05 23:02:18.123 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 23:02:18.123 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 23:02:18.123 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 23:02:18.123 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 23:02:18.123 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 23:02:18.123 E/unknown:ReactNative(17969): _construct@1:164691
12-05 23:02:18.123 E/unknown:ReactNative(17969): _next@1:595681
```

### 110 audit 15 min
```
12-05 23:03:35.795 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":8003.1,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-05 23:03:35.797 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 23:03:35.797 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 23:03:35.797 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 23:03:35.797 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 23:03:35.797 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 23:03:35.797 E/unknown:ReactNative(17969): _construct@1:164691
12-05 23:03:35.797 E/unknown:ReactNative(17969): _next@1:595681
```

### 111 audit 17 min
```
12-05 23:04:38.572 E/ReactNativeJS(17969): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxb089td-c4e6ca338ed3aa1e","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10012.3,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":54.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1544.4,"firstReadyFrameObserved":false,"re…
12-05 23:04:38.574 E/unknown:ReactNative(17969): ?anon_0_@1:3794246
12-05 23:04:38.574 E/unknown:ReactNative(17969): ?anon_0_@1:3800146
12-05 23:04:38.574 E/unknown:ReactNative(17969): SyntheticError@1:163828
12-05 23:04:38.574 E/unknown:ReactNative(17969): Wrapper@1:164343
12-05 23:04:38.574 E/unknown:ReactNative(17969): _callSuper@1:149216
12-05 23:04:38.574 E/unknown:ReactNative(17969): _construct@1:164691
12-05 23:04:38.574 E/unknown:ReactNative(17969): _next@1:595681
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 7 / 81 | 7 / 621 |

Visible tier observations: matched 55
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 335, bank response unavailable 3
CDR values within rate type and published term: value present 4709, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 24, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

