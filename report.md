# App explorer: 1.0.494 (550)

**Real-use session FAIL vs 1.0.493: 4 broken, 8 friction, 7 slower**

- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.5 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "select second comparison rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: Dropped frames 52% to 71% on "scroll product"
- Slower: "expand visible fees" content 0.0 s to 2.5 s
- Slower: Dropped frames 61% to 77% on "return from term deposit quote"
- Slower: "open unsaved rate" reaction from 2.8 s to at least 4.7 s
- Slower: "start compare from rates" content 0.1 s to 3.6 s
- Slower: "select second comparison rate" reaction from 2.5 s to at least 4.4 s
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.3 s

**Initial Rates readiness:** 124.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 3 passed, 1 failed, 2 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 121 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 14
Baseline 1.0.493
**Audit live: outcome failed | 898 s | audit log 859082 bytes (audit-log.txt) https://paste.c-net.org/b9fe5cfe-aff1-ed1f-3d8b-72211a1a5bc6 | debug log 5591118 bytes read from host https://paste.c-net.org/e38de3fa-5353-82f4-dba1-2ee1f38e3c7a**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 106459 | +1595 | 1978/2671 | 89 | 534 | 2 UI dump failures; 1 errors; start 5311ms |
| 2 | scroll rates 1 | 887 | -3270 | 20/23 | 101 | 557 | boot js-start 76434, layout-mounted 77344, cache-read 77893, hydrated 78610, splash-hide 78610, manifest 80437, resolved 81408, core-fetched 95111, core-saved 97799, pricing-wait-suitability 98940, search-index-idle 98940, details-start 99486, details-fetched 122002, rows-prepared 151437, detail-filters-idle 151437, leading-requested 151437, last-pricing 151437, suitability-built 153407, post-refresh-wait 158211, leading-scoped 177935, leading-page 177935, refresh-done 197317, pricing-ready 199308, last-rows 199308, rates-ready 200815, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 279, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 41948, filter-runs 2, filter-rows 36482, filter-yields 22, filter-ms 493, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 135 |
| 3 | scroll rates 2 | 841 | +15 | 14/24 | 81 | 612 |  |
| 4 | scroll rates back | 755 | -3 | 8/12 | 38 | 505 |  |
| 5 | open product | 47 | -12 | 17/29 | 69 | 585 |  |
| 6 | scroll product | 788 | +17 | 55/78 | 81 | 637 |  |
| 7 | expand visible fees | 55 | +36 | 10/14 | 89 | 650 |  |
| 8 | expand product facts | 50 | -3559 | 74/119 | 85 | 656 |  |
| 9 | scroll product fees | 754 | -106 | 35/56 | 81 | 659 |  |
| 10 | scroll product eligibility | 1037 | +252 | 16/32 | 81 | 642 |  |
| 11 | expand eligibility | 15 | -33 | 210/291 | 81 | 640 |  |
| 12 | expand constraints | 14 | -52 | 209/297 | 77 | 640 |  |
| 13 | scroll product sources | 810 | +32 | 24/35 | 73 | 632 |  |
| 14 | back to rates | 47 | -2332 | 16/24 | 69 | 639 |  |
| 15 | open lenders | 44 | -48 | 18/22 | 250 | 639 |  |
| 16 | scroll lenders | 782 | -122 | 21/23 | 150 | 636 |  |
| 17 | back from lenders | 46 | 0 | 5/6 | 150 | 639 |  |
| 18 | switch to savings and see a priced account | 55 | -77 | 57/80 | 85 | 651 |  |
| 19 | switch to term deposits and see a priced offer | 55 | +6 | 81/117 | 85 | 662 |  |
| 20 | switch to home loans | 59 | -4 | 16/28 | 65 | 691 |  |
| 21 | open filters | 40 | -31 | 22/25 | 150 | 687 |  |
| 22 | close filters | 48 | 0 | 8/9 | 113 | 688 |  |
| 23 | open market | 55 | -45 | 22/33 | 61 | 693 |  |
| 24 | open rba | 2532 | -54 | 15/30 | 61 | 716 |  |
| 25 | scroll rba | 713 | -28 | 13/26 | 73 | 709 |  |
| 26 | back from rba | 48 | -13 | 12/20 | 69 | 710 |  |
| 27 | scroll market | 708 | -7 | 15/26 | 53 | 709 |  |
| 28 | open saved | 43 | -6 | 13/20 | 85 | 714 |  |
| 29 | return to rates | 54 | +5 | 18/31 | 65 | 719 |  |
| 30 | verify Income Plus rate history | 61 | -8 | 16/23 | 65 | 744 |  |
| 31 | start category switch | 58 | -5 | 16/23 | 81 | 743 |  |
| 32 | open term deposits | 54 | +3 | 17/29 | 65 | 761 |  |
| 33 | verify term deposit rates | 805 | +29 | 35/55 | 77 | 764 |  |
| 34 | inspect term deposit quote | 41 | -16 | 18/27 | 81 | 775 |  |
| 35 | return from term deposit quote | 43 | -16 | 17/22 | 89 | 776 |  |
| 36 | restore home loans | 39 | -14 | 17/26 | 65 | 777 |  |
| 37 | start search from rates | 49 | -7 | 2/2 | 18 | 735 |  |
| 38 | open savings search | 41 | -81 | 16/27 | 65 | 742 |  |
| 39 | inspect savings quote | 50 | -3 | 21/29 | 77 | 738 |  |
| 40 | return from savings quote | 44 | -13 | 16/23 | 81 | 736 |  |
| 41 | search Macquarie | 2725 | +312 | 80/87 | 150 | 764 |  |
| 42 | verify Macquarie result | 15 | -5 | 14/15 | 16 | 744 |  |
| 43 | clear query and restore results | 44 | -10 | 48/55 | 129 | 757 |  |
| 44 | return from savings search | 44 | -13 | 34/41 | 85 | 765 |  |
| 45 | start filter rollback | 81 | +22 | 17/20 | 16 | 776 |  |
| 46 | open mortgage filter draft | 41 | -17 | 20/25 | 150 | 762 |  |
| 47 | select fixed in draft | 39 | -18 | 9/9 | 200 | 760 |  |
| 48 | discard unsaved filter draft | 42 | -4 | 12/13 | 97 | 762 |  |
| 49 | verify fixed was not applied | 37 | -12 | 25/29 | 150 | 766 | 1 errors |
| 50 | close verified filter draft | 43 | -7 | 11/14 | 105 | 764 |  |
| 51 | start save from rates | 58 | -1 | 19/20 | 42 | 773 | 1 errors |
| 52 | open unsaved rate | 38 | -3 | 3/4 | 46 | 761 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 53 | start compare from rates | 43 | -17 | 2/2 | 16 | 780 | 1 errors |
| 54 | enter selection mode | 40 | -7 | 7/13 | 61 | 776 |  |
| 55 | select first comparison rate | 37 | -8 | 7/14 | 61 | 768 |  |
| 56 | select second comparison rate | 14 | -31 |  |  | 769 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 57 | open savings profile | 51 | -5 | 15/23 | 69 | 784 |  |
| 58 | open savings features | 45 | -2 | 21/21 | 150 | 770 |  |
| 59 | require Card access | 53 | 0 | 14/16 | 65 | 785 |  |
| 60 | require PayID | 42 | -2 |  |  | 780 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 61 | restore audit profile | 44 | -70 | 14/18 | 89 | 814 |  |
| 62 | clear audit requirements | 15 | -35 | 45/56 | 93 | 774 | not found: {"contains":"Clear all saved requirements"} |
| 63 | cold start | 10122 | -4288 | 20/24 | 400 | 258 | 3 errors; start 4834ms |
| 64 | /browse | 3341 | +3280 | 8/11 | 121 | 359 | boot js-start 899151, layout-mounted 899379, hydrated 899424, cache-read 900772, core-ready 901740, pricing-wait-suitability 901878, search-index-idle 901878, splash-hide 901879, manifest 903576, resolved 904181, details-cache-read 907213, suitability-built 907297, rows-prepared 907323, detail-filters-idle 907323, last-pricing 907323, post-refresh-wait 907629, pricing-ready 916397, last-rows 916397, rates-ready 917544, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 174, pricing-scope-ms 8853, filter-runs 2, filter-rows 36482, filter-yields 16, filter-ms 339, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 89 |
| 65 | /watchlist | 49 | -7 | 4/6 | 48 | 385 |  |
| 66 | /market | 47 | -14 |  |  | 404 |  |
| 67 | /tools | 41 | -8454 |  |  | 399 |  |
| 68 | /trends | 5235 | +658 | 34/47 | 97 | 447 |  |
| 69 | /search | 42 | -17 | 17/24 | 150 | 450 |  |
| 70 | /banks | 81 | +17 | 35/48 | 97 | 449 |  |
| 71 | /bank-rates | 42 | -5 | 19/26 | 85 | 475 |  |
| 72 | /categories | 43 | -3880 | 38/49 | 93 | 471 |  |
| 73 | /catalogue | 45 | -7 | 33/45 | 85 | 471 |  |
| 74 | /compare | 43 | -5 | 13/16 | 113 | 477 |  |
| 75 | /matches | 43 | -15 | 31/48 | 89 | 503 |  |
| 76 | /calculator | 43 | -2671 | 19/26 | 77 | 492 |  |
| 77 | /projections | 48 | -8 | 28/36 | 89 | 505 |  |
| 78 | /profile | 43 | -12 | 15/26 | 65 | 496 |  |
| 79 | /research | 3188 | +3126 | 19/31 | 81 | 511 |  |
| 80 | /rba | 62 | -2 | 18/28 | 65 | 527 |  |
| 81 | /rba-response | 50 | -8 | 21/36 | 65 | 499 |  |
| 82 | /settings | 41 | -10 | 28/41 | 65 | 500 |  |
| 83 | /about | 51 | -8 | 16/24 | 81 | 513 |  |
| 84 | /terms | 44 | -16 | 17/25 | 77 | 521 |  |
| 85 | /privacy | 47 | -11 | 2/2 | 16 | 526 |  |
| 86 | /third-party-notices | 52 | -3 | 16/24 | 65 | 509 |  |
| 87 | /node | 47 | -8 | 34/50 | 97 | 520 |  |
| 88 | /passthrough | 2862 | +2806 | 26/45 | 85 | 518 |  |
| 89 | /calculation-receipt | 48 | -3 | 14/24 | 73 | 500 |  |
| 90 | /rate-receipt | 43 | -19 | 8/11 | 73 | 511 |  |
| 91 | warm resume | 986 | -158 | 4/5 | 105 | 514 | start 432ms |
| 92 | cold relaunch | 10030 | -2421 | 22/27 | 400 | 279 | 3 errors; start 4257ms |
| 93 | about | 108 | -2629 | 14/26 | 250 | 406 | boot js-start 1158495, layout-mounted 1158683, hydrated 1158819, cache-read 1160008, core-ready 1160815, pricing-wait-suitability 1160960, search-index-idle 1160960, splash-hide 1160961, manifest 1162332, resolved 1164747, details-cache-read 1166130, suitability-built 1166208, rows-prepared 1166232, detail-filters-idle 1166232, last-pricing 1166232, post-refresh-wait 1166615, pricing-ready 1173937, last-rows 1173937, rates-ready 1174892, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 163, pricing-scope-ms 7449, filter-runs 2, filter-rows 36482, filter-yields 15, filter-ms 308, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 78 |
| 94 | audit screen | 39 | -10 | 116/206 | 65 | 390 |  |
| 95 | audit 0 min | 0 |  | 31/36 | 89 | 671 |  |
| 96 | audit 2 min | 0 |  | 1034/1211 | 113 | 805 | 80 errors |
| 97 | audit 3 min | 0 | 0 | 224/251 | 101 | 825 | 80 errors |
| 98 | audit 4 min | 0 | 0 | 748/873 | 109 | 971 | 80 errors |
| 99 | audit 5 min | 0 | 0 | 634/729 | 109 | 1005 | 80 errors |
| 100 | audit 7 min | 0 | 0 | 713/791 | 117 | 950 | 80 errors |
| 101 | audit 8 min | 0 | 0 | 823/944 | 109 | 950 | 80 errors |
| 102 | audit 10 min | 0 |  | 650/740 | 105 | 1121 | 80 errors |
| 103 | audit 12 min | 0 |  | 587/682 | 117 | 977 | 80 errors |
| 104 | audit 13 min | 0 | 0 | 135/161 | 38 | 1013 |  |
| 105 | audit 14 min | 0 | 0 | 51/61 | 65 | 1009 |  |
| 106 | audit finished | 0 | 0 | 131/204 | 73 | 1094 |  |
| 107 | audit result 1 | 0 | 0 |  |  | 1089 |  |
| 108 | audit result 2 | 0 | 0 |  |  | 1088 |  |
| 109 | audit result 3 | 0 | 0 |  |  | 1088 |  |
| 110 | audit result 4 | 0 | 0 |  |  | 1091 |  |
| 111 | audit result 5 | 0 | 0 |  |  | 1088 |  |
| 112 | audit result 6 | 0 | 0 |  |  | 1088 |  |
| 113 | audit result 7 | 0 | 0 |  |  | 1092 |  |
| 114 | audit result 8 | 0 | 0 |  |  | 1090 |  |
| 115 | audit result 9 | 0 | 0 |  |  | 1093 |  |
| 116 | audit result 10 | 0 | 0 |  |  | 1091 |  |
| 117 | audit result 11 | 0 | 0 |  |  | 1091 |  |
| 118 | audit result 12 | 0 | 0 |  |  | 1094 |  |
| 119 | about for debug log | 61 | -4391 | 22/35 | 65 | 940 |  |
| 120 | debug log screen | 21 | -8 | 120/214 | 65 | 944 |  |
| 121 | debug log uploaded | 0 | 0 | 23/30 | 150 | 1028 |  |

## Errors

### 1 open app
```
12-05 16:57:49.472 E/australianrates( 4757): Not starting debugger since process cannot load the jdwp agent.
```

### 49 verify fixed was not applied
```
12-05 17:08:50.248 E/FrameTracker( 4757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 17:09:02.800 E/FrameTracker( 4757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start compare from rates
```
12-05 17:09:14.802 E/FrameTracker( 4757): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 cold start
```
12-05 17:11:34.152 E/australianrates(15055): Not starting debugger since process cannot load the jdwp agent.
12-05 17:11:38.843 E/SurfaceSyncGroup(15055): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 17:11:38.845 E/SurfaceSyncGroup(15055): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 92 cold relaunch
```
12-05 17:15:53.960 E/australianrates(18469): Not starting debugger since process cannot load the jdwp agent.
12-05 17:15:57.919 E/SurfaceSyncGroup(18469): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 17:15:57.923 E/SurfaceSyncGroup(18469): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 96 audit 2 min
```
12-05 17:17:07.166 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9258.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":205.5,"liveStage:revision:verified:ms":86.1,"liveStage:Core asset:downloaded:ms":354.6,"liveStage:Core asset:hash-verified:ms":8.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":181.1,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":271,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":651.8,"liveStage:Details asset:downloaded:ms":1362.1,"liveStage:Details asset:hash-verified:ms":25,"liveStage:Details asset:native-inflated-and-te…
12-05 17:17:07.168 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:17:07.168 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:17:07.168 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:17:07.168 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:17:07.168 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:17:07.168 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:17:07.168 E/unknown:ReactNative(18469): _next@1:595553
```

### 97 audit 3 min
```
12-05 17:19:14.060 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-first-pass.route.rates.search.query.product","label":"route.rates: search.query.product (first-pass)","kind":"journey","status":"fail","durationMs":1615.4,"metrics":{"journeyId":"route.rates.search.query.product","journeyLabel":"route.rates: search.query.product","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.product","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-15","actionMs":118.1,"preActionWaitMs":26.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"…
12-05 17:19:14.062 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:19:14.062 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:19:14.062 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:19:14.062 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:19:14.062 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:19:14.062 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:19:14.062 E/unknown:ReactNative(18469): _next@1:595553
```

### 98 audit 4 min
```
12-05 17:19:58.172 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":1489.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-21","renderRevisionAfter":"state-25","actionMs":587.9,"preActionWaitMs":3.8,"preActionQuietWindowReused":false,"preAct…
12-05 17:19:58.174 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:19:58.174 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:19:58.174 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:19:58.174 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:19:58.174 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:19:58.174 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:19:58.174 E/unknown:ReactNative(18469): _next@1:595553
```

### 99 audit 5 min
```
12-05 17:21:25.376 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1296.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bank%20of%20Melbourne%7CBOMTDTermDeposit%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBe…
12-05 17:21:25.377 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:21:25.377 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:21:25.377 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:21:25.377 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:21:25.377 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:21:25.377 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:21:25.377 E/unknown:ReactNative(18469): _next@1:595553
```

### 100 audit 7 min
```
12-05 17:23:03.320 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-first-pass.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (first-pass)","kind":"journey","status":"fail","durationMs":940.5,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":262.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0…
12-05 17:23:03.332 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:23:03.332 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:23:03.332 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:23:03.332 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:23:03.332 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:23:03.332 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:23:03.332 E/unknown:ReactNative(18469): _next@1:595553
```

### 101 audit 8 min
```
12-05 17:24:17.316 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10040.2,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-31","actionMs":137.3,"preActionWaitMs":1.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-05 17:24:17.317 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:24:17.317 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:24:17.317 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:24:17.317 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:24:17.317 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:24:17.317 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:24:17.317 E/unknown:ReactNative(18469): _next@1:595553
```

### 102 audit 10 min
```
12-05 17:26:05.030 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1397.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bank%20of%20Melbourne%7CBOMTDTermDeposit%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"202…
12-05 17:26:05.031 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:26:05.031 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:26:05.031 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:26:05.031 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:26:05.031 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:26:05.031 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:26:05.031 E/unknown:ReactNative(18469): _next@1:595553
```

### 103 audit 12 min
```
12-05 17:27:48.149 E/ReactNativeJS(18469): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaod5xu-4e79ec735d29d9c5","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":1837.7,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":122.7,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetour…
12-05 17:27:48.153 E/unknown:ReactNative(18469): ?anon_0_@1:3784672
12-05 17:27:48.153 E/unknown:ReactNative(18469): ?anon_0_@1:3790572
12-05 17:27:48.153 E/unknown:ReactNative(18469): SyntheticError@1:163700
12-05 17:27:48.153 E/unknown:ReactNative(18469): Wrapper@1:164215
12-05 17:27:48.153 E/unknown:ReactNative(18469): _callSuper@1:149088
12-05 17:27:48.153 E/unknown:ReactNative(18469): _construct@1:164563
12-05 17:27:48.153 E/unknown:ReactNative(18469): _next@1:595553
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 9 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 7 / 81 | 7 / 621 |

Visible tier observations: matched 39
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 7
Direct bank CDR product checks: read 336
CDR values within rate type and published term: value present 4723, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

