# App explorer: 1.0.507 (563)

**Real-use session FAIL vs 1.0.505: 3 broken, 10 friction, 7 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.9 s after "scroll rates back"
- Friction: No reaction for at least 5.9 s after "scroll lenders"
- Friction: No reaction for at least 4.7 s after "start search from rates"
- Friction: No reaction for at least 4.8 s after "start filter rollback"
- Friction: No reaction for at least 4.8 s after "start save from rates"
- Friction: No reaction for at least 5.0 s after "open unsaved rate"
- Friction: No reaction for at least 4.7 s after "require PayID"
- Friction: No reaction for at least 4.8 s after "require Bill payment"
- Friction: No reaction for at least 4.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: "expand constraints" content 0.0 s to 2.5 s
- Slower: "scroll product sources" content 0.8 s to 3.2 s
- Slower: Dropped frames 59% to 75% on "open bank response"
- Slower: Dropped frames 58% to 90% on "open rba"
- Slower: "start search from rates" reaction from 3.0 s to at least 4.7 s
- Slower: "start filter rollback" reaction from 3.0 s to at least 4.8 s
- Slower: "start save from rates" reaction from 2.2 s to at least 4.8 s

**Initial Rates readiness:** 108.2 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 136 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 14
Baseline 1.0.505
**Audit live: outcome unverified | runner: stalled at 126 / 2,769 | 1016 s | audit log not uploaded | debug log Debug log row not found**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 55002 | -49109 | 1660/2091 | 93 | 517 | 1 UI dump failures; 1 errors; start 4853ms |
| 2 | scroll rates 1 | 7032 | +6153 | 19/24 | 101 | 606 | boot js-start 96556, layout-mounted 97042, cache-read 97306, hydrated 97796, splash-hide 97796, manifest 99855, resolved 101103, core-fetched 113979, core-saved 115651, pricing-wait-suitability 116409, search-index-idle 116409, details-start 117923, details-fetched 143923, rows-prepared 160435, detail-filters-idle 160435, leading-requested 160435, last-pricing 160435, suitability-built 162385, post-refresh-wait 166283, leading-scoped 182948, leading-page 182948, refresh-done 201021, pricing-ready 203992, last-rows 203992, rates-ready 204753, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 288, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 38533, filter-runs 2, filter-rows 36482, filter-yields 14, filter-ms 278, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 89 |
| 3 | scroll rates 2 | 812 | -17 | 23/30 | 150 | 482 |  |
| 4 | scroll rates back | 751 | +39 |  |  | 560 |  |
| 5 | open product | 94 | +36 | 18/26 | 97 | 587 |  |
| 6 | scroll product | 830 | -86 | 39/50 | 101 | 640 |  |
| 7 | expand visible fees | 20 | -40 |  |  | 661 |  |
| 8 | expand product facts | 54 | +5 | 77/108 | 97 | 649 |  |
| 9 | scroll product fees | 775 | +16 | 29/47 | 101 | 663 |  |
| 10 | scroll product eligibility | 772 | -18 | 23/29 | 101 | 640 |  |
| 11 | expand eligibility | 20 | +3 | 200/252 | 97 | 640 |  |
| 12 | expand constraints | 63 | +46 | 12/14 | 85 | 635 |  |
| 13 | scroll product sources | 809 | +7 | 25/29 | 93 | 634 |  |
| 14 | back to rates | 63 | +12 | 17/22 | 101 | 635 |  |
| 15 | open lenders | 62 | +12 | 18/22 | 250 | 639 |  |
| 16 | scroll lenders | 833 | +57 | 19/19 | 150 | 636 |  |
| 17 | back from lenders | 60 | +15 | 5/6 | 200 | 641 |  |
| 18 | switch to savings and see a priced account | 78 | +30 | 60/78 | 97 | 651 |  |
| 19 | switch to term deposits and see a priced offer | 59 | +7 | 80/108 | 89 | 662 |  |
| 20 | switch to home loans | 67 | +11 | 16/26 | 77 | 691 |  |
| 21 | open filters | 55 | +1 | 23/25 | 250 | 687 |  |
| 22 | close filters | 56 | +11 | 8/9 | 129 | 687 |  |
| 23 | open market | 66 | +8 | 17/27 | 69 | 703 |  |
| 24 | open bank response | 55 | +5 | 33/44 | 85 | 711 |  |
| 25 | back from bank response | 52 | +5 | 14/22 | 85 | 707 |  |
| 26 | open rba | 2966 | +454 | 57/63 | 81 | 730 |  |
| 27 | scroll rba | 872 | +52 | 35/49 | 85 | 723 |  |
| 28 | back from rba | 53 | +7 | 11/18 | 81 | 724 |  |
| 29 | scroll market | 786 | -4 | 34/48 | 81 | 723 |  |
| 30 | open saved | 61 | +11 | 20/28 | 97 | 727 |  |
| 31 | return to rates | 60 | +8 | 19/33 | 77 | 733 |  |
| 32 | verify Income Plus rate history | 71 | +17 | 13/22 | 113 | 749 |  |
| 33 | start category switch | 61 | +8 | 18/23 | 109 | 753 |  |
| 34 | open term deposits | 106 | +55 | 20/28 | 73 | 777 |  |
| 35 | verify term deposit rates | 767 |  | 38/44 | 85 | 782 |  |
| 36 | inspect term deposit quote | 83 |  | 14/25 | 81 | 761 |  |
| 37 | return from term deposit quote | 50 |  | 17/22 | 85 | 721 |  |
| 38 | restore home loans | 55 |  | 14/23 | 77 | 734 |  |
| 39 | start search from rates | 57 | -26 |  |  | 727 |  |
| 40 | open savings search | 57 | +1 | 16/25 | 77 | 743 |  |
| 41 | inspect savings quote | 55 |  | 16/25 | 77 | 738 |  |
| 42 | return from savings quote | 57 |  | 16/21 | 93 | 736 |  |
| 43 | search Macquarie | 1984 |  | 78/85 | 150 | 761 | 1 errors |
| 44 | verify Macquarie result | 17 |  | 13/16 | 27 | 746 |  |
| 45 | clear query and restore results | 63 |  | 41/46 | 150 | 758 |  |
| 46 | return from savings search | 68 |  | 33/40 | 97 | 768 |  |
| 47 | start filter rollback | 90 | +29 | 14/17 | 22 | 757 |  |
| 48 | open mortgage filter draft | 55 | +6 | 25/28 | 150 | 761 |  |
| 49 | select fixed in draft | 50 |  | 12/13 | 150 | 760 |  |
| 50 | discard unsaved filter draft | 52 |  | 10/11 | 89 | 761 |  |
| 51 | verify fixed was not applied | 51 |  | 23/27 | 150 | 766 | 1 errors |
| 52 | close verified filter draft | 56 |  | 10/13 | 101 | 764 |  |
| 53 | start save from rates | 77 | +22 | 15/16 | 22 | 763 | 1 errors |
| 54 | open unsaved rate | 49 |  | 4/4 | 101 | 761 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 63 | +6 |  |  | 764 | 1 errors |
| 56 | enter selection mode | 89 |  | 8/10 | 109 | 774 |  |
| 57 | select first comparison rate | 87 |  | 11/16 | 69 | 768 |  |
| 58 | select second comparison rate | 79 |  | 10/14 | 113 | 771 |  |
| 59 | open two-rate comparison | 49 |  | 21/26 | 121 | 786 |  |
| 60 | return from two-rate comparison | 50 |  | 21/22 | 121 | 784 |  |
| 61 | open savings profile | 63 | -126 | 16/21 | 85 | 784 |  |
| 62 | open savings features | 52 | 0 | 21/22 | 200 | 780 |  |
| 63 | require Card access | 76 | +27 | 11/14 | 121 | 792 |  |
| 64 | require PayID | 55 | +6 |  |  | 799 |  |
| 65 | require Unlimited transactions | 66 | +5 | 19/25 | 85 | 781 |  |
| 66 | require Bill payment | 53 | +5 |  |  | 795 |  |
| 67 | save four savings features | 53 | -3 | 25/28 | 150 | 778 |  |
| 68 | open savings rate kinds | 63 | +5 |  |  | 789 |  |
| 69 | choose ongoing savings | 56 | +11 | 39/42 | 150 | 793 |  |
| 70 | reconcile saved savings matches | 4686 | -63 | 28/36 | 89 | 785 |  |
| 71 | narrow saved accounts to an empty search | 6157 | -760 | 131/150 | 150 | 789 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 59 | -48 | 42/53 | 61 | 791 | 1 errors |
| 73 | clear audit requirements | 61 | +17 | 37/55 | 73 | 798 |  |
| 74 | leave savings profile | 58 | +10 |  |  | 809 |  |
| 75 | cold start | 15965 | +2085 | 31/37 | 500 | 360 | 3 errors; start 6430ms; boot js-start 1002932, layout-mounted 1003242, hydrated 1004120, cache-read 1005086, core-ready 1005889, rows-prepared 1006118, search-index-idle 1006118, detail-filters-idle 1006118, leading-requested 1006118, last-pricing 1006118, splash-hide 1006121, manifest 1008613, resolved 1008961, leading-scoped 1009340, leading-page 1009340, pricing-ready 1011198, last-rows 1011198, rates-ready 1011708, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2409, filter-runs 2, filter-rows 36482, filter-yields 13, filter-ms 301, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 98 |
| 76 | /browse | 2381 | +2322 | 2/2 | 28 | 366 |  |
| 77 | /watchlist | 68 | +22 | 3/5 | 48 | 381 |  |
| 78 | /market | 64 | +6 |  |  | 435 |  |
| 79 | /tools | 61 | -7560 |  |  | 433 |  |
| 80 | /trends | 5292 | +5240 | 36/47 | 121 | 466 |  |
| 81 | /search | 60 | -4563 | 10/12 | 250 | 471 |  |
| 82 | /banks | 121 | -3708 | 41/48 | 150 | 502 |  |
| 83 | /bank-rates | 80 | +31 | 22/31 | 85 | 496 |  |
| 84 | /categories | 63 | -4002 | 33/39 | 121 | 497 |  |
| 85 | /catalogue | 73 | +24 | 32/40 | 129 | 505 |  |
| 86 | /compare | 76 | +24 | 12/14 | 150 | 477 |  |
| 87 | /matches | 59 | -3038 | 34/43 | 101 | 500 |  |
| 88 | /calculator | 57 | -3462 | 15/24 | 85 | 488 |  |
| 89 | /projections | 69 | +21 | 27/33 | 117 | 489 |  |
| 90 | /profile | 63 | +11 | 18/24 | 89 | 488 |  |
| 91 | /research | 65 | +13 | 20/27 | 81 | 496 |  |
| 92 | /rba | 69 | +6 | 20/26 | 121 | 508 |  |
| 93 | /rba-response | 68 | +24 | 24/31 | 93 | 509 |  |
| 94 | /settings | 61 | +6 | 19/26 | 109 | 514 |  |
| 95 | /about | 61 | +16 | 17/24 | 73 | 513 |  |
| 96 | /terms | 70 | +21 | 16/20 | 113 | 514 |  |
| 97 | /privacy | 8660 | +8610 | 12/13 | 40 | 535 |  |
| 98 | /third-party-notices | 55 | +6 | 16/19 | 93 | 541 |  |
| 99 | /node | 57 | +9 | 35/43 | 93 | 528 |  |
| 100 | /passthrough | 4048 | +4005 | 47/55 | 105 | 531 |  |
| 101 | /calculation-receipt | 68 | +21 | 18/24 | 85 | 531 |  |
| 102 | /rate-receipt | 60 | +14 | 6/8 | 89 | 530 |  |
| 103 | warm resume | 1170 | +649 | 6/7 | 250 | 525 | start 439ms |
| 104 | cold relaunch | 10341 | +692 | 19/23 | 400 | 336 | 3 errors; start 4847ms; boot js-start 1275766, layout-mounted 1275997, hydrated 1276089, cache-read 1277643, core-ready 1278456, rows-prepared 1278621, pricing-ready 1278621, search-index-idle 1278621, detail-filters-idle 1278621, last-catalogue 1278621, splash-hide 1278622, manifest 1280299, resolved 1281017, details-cache-read 1284533, suitability-built 1284534, rates-ready 1284651 |
| 105 | about | 61 | -13 |  |  | 386 |  |
| 106 | audit screen | 51 | -1 | 164/239 | 85 | 393 |  |
| 107 | audit 0 min | 0 | 0 | 33/35 | 77 | 652 |  |
| 108 | audit 1 min | 0 |  | 985/1093 | 125 | 730 | 80 errors |
| 109 | audit 3 min | 0 | 0 | 307/323 | 117 | 763 | 80 errors |
| 110 | audit 4 min | 0 | 0 | 808/899 | 125 | 881 | 80 errors |
| 111 | audit 5 min | 0 | 0 | 163/180 | 109 | 913 | 76 errors |
| 112 | audit 7 min | 0 |  |  |  | 905 |  |
| 113 | audit 8 min | 0 | 0 |  |  | 903 |  |
| 114 | audit 9 min | 0 | 0 |  |  | 903 |  |
| 115 | audit 10 min | 0 | 0 |  |  | 903 |  |
| 116 | audit 11 min | 0 | 0 |  |  | 902 |  |
| 117 | audit 12 min | 0 |  |  |  | 903 |  |
| 118 | audit 13 min | 0 | 0 |  |  | 903 |  |
| 119 | audit 14 min | 0 | 0 |  |  | 903 |  |
| 120 | audit 15 min | 0 |  |  |  | 903 |  |
| 121 | audit 17 min | 0 |  |  |  | 903 |  |
| 122 | audit stalled | 0 |  |  |  | 902 | stalled at 126 / 2,769 |
| 123 | audit finished | 0 | 0 |  |  | 902 | no uploaded log URL (stalled at 126 / 2,769) |
| 124 | audit result 1 | 0 | 0 |  |  | 902 |  |
| 125 | audit result 2 | 0 | 0 |  |  | 902 |  |
| 126 | audit result 3 | 0 | 0 |  |  | 902 |  |
| 127 | audit result 4 | 0 | 0 |  |  | 902 |  |
| 128 | audit result 5 | 0 | 0 |  |  | 902 |  |
| 129 | audit result 6 | 0 | 0 |  |  | 902 |  |
| 130 | audit result 7 | 0 | 0 |  |  | 902 |  |
| 131 | audit result 8 | 0 | 0 |  |  | 902 |  |
| 132 | audit result 9 | 0 | 0 |  |  | 902 |  |
| 133 | audit result 10 | 0 | 0 |  |  | 902 |  |
| 134 | audit result 11 | 0 | 0 |  |  | 902 |  |
| 135 | audit result 12 | 0 | 0 |  |  | 902 |  |
| 136 | about for debug log | 47332 | +47279 | 306/335 | 117 | 847 | no settle; 1 UI dump failures; 80 errors |

## Errors

### 1 open app
```
12-06 09:58:45.893 E/australianrates( 5008): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-06 10:08:24.540 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 10:09:33.623 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-06 10:09:47.336 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 10:09:59.142 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 10:12:50.418 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 10:12:56.800 E/FrameTracker( 5008): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-06 10:13:53.499 E/australianrates(15765): Not starting debugger since process cannot load the jdwp agent.
12-06 10:13:59.669 E/SurfaceSyncGroup(15765): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-06 10:13:59.670 E/SurfaceSyncGroup(15765): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 104 cold relaunch
```
12-06 10:18:27.453 E/australianrates(19204): Not starting debugger since process cannot load the jdwp agent.
12-06 10:18:32.173 E/SurfaceSyncGroup(19204): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-06 10:18:32.177 E/SurfaceSyncGroup(19204): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 108 audit 1 min
```
12-06 10:19:42.002 E/ReactNativeJS(19204): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbow7fw-3e2220d3b4633ab2","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9434.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":225.1,"liveStage:revision:verified:ms":66.9,"liveStage:Core asset:downloaded:ms":402.1,"liveStage:Core asset:hash-verified:ms":14.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":195.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":236.4,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":788.1,"liveStage:Details asset:downloaded:ms":1287.3,"liveStage:Details asset:hash-verified:ms":33.8,"liveStage:Details asset:native-inflated-and…
12-06 10:19:42.005 E/unknown:ReactNative(19204): ?anon_0_@1:3809272
12-06 10:19:42.005 E/unknown:ReactNative(19204): ?anon_0_@1:3815172
12-06 10:19:42.005 E/unknown:ReactNative(19204): SyntheticError@1:164048
12-06 10:19:42.005 E/unknown:ReactNative(19204): Wrapper@1:164563
12-06 10:19:42.005 E/unknown:ReactNative(19204): _callSuper@1:149436
12-06 10:19:42.005 E/unknown:ReactNative(19204): _construct@1:164911
12-06 10:19:42.005 E/unknown:ReactNative(19204): _next@1:595900
```

### 109 audit 3 min
```
12-06 10:21:37.992 E/ReactNativeJS(19204): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbow7fw-3e2220d3b4633ab2","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2384.4,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":461.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1274.5,"forwardWorkMs":1274.5,"navigationCommitMs":938.4,"firstReadyFrameMs":336.1,"firstReadyFrameObserved":true,"readinessMs":336.1,"backgroundSettleMs"…
12-06 10:21:37.993 E/unknown:ReactNative(19204): ?anon_0_@1:3809272
12-06 10:21:37.993 E/unknown:ReactNative(19204): ?anon_0_@1:3815172
12-06 10:21:37.993 E/unknown:ReactNative(19204): SyntheticError@1:164048
12-06 10:21:37.993 E/unknown:ReactNative(19204): Wrapper@1:164563
12-06 10:21:37.993 E/unknown:ReactNative(19204): _callSuper@1:149436
12-06 10:21:37.993 E/unknown:ReactNative(19204): _construct@1:164911
12-06 10:21:37.993 E/unknown:ReactNative(19204): _next@1:595900
```

### 110 audit 4 min
```
12-06 10:22:40.426 E/ReactNativeJS(19204): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbow7fw-3e2220d3b4633ab2","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3806.4,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":300.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2851.6,"forwardWorkMs":2851.6,"navigationCommitMs":0,"firstReadyFrameMs":2851.6,"firstReadyFrameObserved":true,"readinessMs":2851.6,"backgroundSett…
12-06 10:22:40.428 E/unknown:ReactNative(19204): ?anon_0_@1:3809272
12-06 10:22:40.428 E/unknown:ReactNative(19204): ?anon_0_@1:3815172
12-06 10:22:40.428 E/unknown:ReactNative(19204): SyntheticError@1:164048
12-06 10:22:40.428 E/unknown:ReactNative(19204): Wrapper@1:164563
12-06 10:22:40.428 E/unknown:ReactNative(19204): _callSuper@1:149436
12-06 10:22:40.428 E/unknown:ReactNative(19204): _construct@1:164911
12-06 10:22:40.428 E/unknown:ReactNative(19204): _next@1:595900
```

### 111 audit 5 min
```
12-06 10:24:13.809 E/ReactNativeJS(19204): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbow7fw-3e2220d3b4633ab2","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1382.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/bankWAW%7CI2_6%7CTERM_DEPOSITS%7CLimited%20Offer%206%20months","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2026-…
12-06 10:24:13.810 E/unknown:ReactNative(19204): ?anon_0_@1:3809272
12-06 10:24:13.810 E/unknown:ReactNative(19204): ?anon_0_@1:3815172
12-06 10:24:13.810 E/unknown:ReactNative(19204): SyntheticError@1:164048
12-06 10:24:13.810 E/unknown:ReactNative(19204): Wrapper@1:164563
12-06 10:24:13.810 E/unknown:ReactNative(19204): _callSuper@1:149436
12-06 10:24:13.810 E/unknown:ReactNative(19204): _construct@1:164911
12-06 10:24:13.810 E/unknown:ReactNative(19204): _next@1:595900
```

### 136 about for debug log
```
12-06 10:37:23.425 E/ReactNativeJS(19204): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbow7fw-3e2220d3b4633ab2","check":{"id":"deep-first-pass.route.moves.moves.bank-rates.open","label":"route.moves: moves.bank-rates.open (first-pass)","kind":"journey","status":"fail","durationMs":1911.3,"metrics":{"journeyId":"route.moves.moves.bank-rates.open","journeyLabel":"route.moves: moves.bank-rates.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.bank-rates.open","depth":2,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"moves.response-chart","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"2026-12-06:TD:2026-11-03:","renderRevisionAfter":"2026-12-06:TD:2026-11-03:","actionMs":85.3,"preActionWaitMs":225.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAction…
12-06 10:37:23.426 E/unknown:ReactNative(19204): ?anon_0_@1:3809272
12-06 10:37:23.426 E/unknown:ReactNative(19204): ?anon_0_@1:3815172
12-06 10:37:23.426 E/unknown:ReactNative(19204): SyntheticError@1:164048
12-06 10:37:23.426 E/unknown:ReactNative(19204): Wrapper@1:164563
12-06 10:37:23.426 E/unknown:ReactNative(19204): _callSuper@1:149436
12-06 10:37:23.426 E/unknown:ReactNative(19204): _construct@1:164911
12-06 10:37:23.426 E/unknown:ReactNative(19204): _next@1:595900
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 135 | 12 / 1806 |
| Savings | 6 / 95 | 6 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 51
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 338
CDR values within rate type and published term: value present 4728, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

