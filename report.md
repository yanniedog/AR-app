# App explorer: 1.0.401 (457)

**Real-use session FAIL vs 1.0.400: 5 broken, 20 friction, 13 slower**

- Broken: "inspect term deposit quote" failed: UI assertion failed: app hierarchy unavailable
- Broken: "inspect savings quote" failed: UI assertion failed: app hierarchy unavailable
- Broken: "open mortgage filter draft" failed: UI assertion failed: app hierarchy unavailable
- Broken: "start save from rates" failed: UI assertion failed: app hierarchy unavailable
- Broken: "start compare from rates" failed: UI assertion failed: app hierarchy unavailable
- Friction: No reaction for 3.7 s after "scroll rates 1"
- Friction: No reaction for 3.3 s after "scroll rates 2"
- Friction: No reaction for 3.2 s after "scroll product"
- Friction: No reaction for 3.3 s after "scroll product fees"
- Friction: No reaction for 3.2 s after "scroll product eligibility"
- Friction: No reaction for 4.2 s after "switch to savings and see a priced account"
- Friction: No reaction for 4.7 s after "switch to term deposits and see a priced offer"
- Friction: No reaction for 3.6 s after "switch to home loans"
- Friction: No reaction for 3.4 s after "open filters"
- Friction: No reaction for 3.1 s after "open market"
- Friction: No reaction for 3.4 s after "open rba"
- Friction: No reaction for 3.2 s after "scroll rba"
- Friction: No reaction for 3.3 s after "scroll market"
- Friction: "No saved rates" shown on "open saved"
- Friction: No reaction for 3.6 s after "verify term deposit rates"
- Friction: No reaction for 3.8 s after "inspect term deposit quote"
- Friction: No reaction for 4.1 s after "inspect savings quote"
- Friction: No reaction for 3.1 s after "require Unlimited transactions"
- Friction: No reaction for 3.2 s after "choose ongoing savings"
- Friction: No reaction for 7.4 s after "reconcile saved savings matches"
- Slower: "open app" content 29.7 s to 46.4 s
- Slower: "open app" reaction 29.7 s to 46.4 s
- Slower: Dropped frames 64% to 83% on "scroll rates 1"
- Slower: Dropped frames 48% to 75% on "scroll rates 2"
- Slower: Dropped frames 56% to 80% on "scroll product"
- Slower: Dropped frames 53% to 68% on "expand product facts"
- Slower: Dropped frames 37% to 69% on "scroll product fees"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: Dropped frames 48% to 64% on "switch to home loans"
- Slower: "start search from rates" content 0.0 s to 2.4 s
- Slower: Dropped frames 48% to 64% on "open savings search"
- Slower: "start filter rollback" content 0.0 s to 2.5 s
- Slower: "start save from rates" content 0.0 s to 2.2 s

**Initial Rates readiness:** 50.0 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Product categories: 3 passed, 1 failed, 2 blocked
- Search and clear: 2 passed, 1 failed, 5 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 9 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 12 passed, 0 failed, 0 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3751 bytes, latest published run date 2026-11-29

Mode full | 117 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 15
Baseline 1.0.400
**Audit live: outcome failed | 1085 s | audit log 864642 bytes (audit-log.txt) https://paste.c-net.org/a40546e7-f9e1-99d9-7ddc-6b22249bc55d | debug log 5693610 bytes read from host https://paste.c-net.org/7ba92f16-0e9f-476b-57fe-ce533b252239**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3387 | -28634 | 805/1017 | 97 | 526 | 1 errors; start 3272ms |
| 2 | scroll rates 1 | 756 | +72 | 43/52 | 81 | 507 | boot js-start 509243, layout-mounted 509502, cache-read 509663, hydrated 509849, splash-hide 509849, manifest 511167, resolved 511578, core-fetched 516915, core-saved 517756, pricing-wait-suitability 518257, search-index-idle 518257, details-start 518525, details-fetched 527862, rows-prepared 534623, detail-filters-idle 534623, leading-requested 534623, last-pricing 534623, suitability-built 536729, post-refresh-wait 537492, leading-scoped 549855, leading-page 549855, pricing-ready 558550, last-rows 558550, rates-ready 559262, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 303, pricing-scope-ms 22241, filter-runs 2, filter-rows 37735, filter-yields 11, filter-ms 191, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 51 |
| 3 | scroll rates 2 | 827 | -4765 | 36/48 | 85 | 736 |  |
| 4 | scroll rates back | 697 | +13 | 9/14 | 53 | 603 |  |
| 5 | open product | 5734 | +5714 | 36/55 | 81 | 655 |  |
| 6 | scroll product | 796 | +89 | 20/25 | 81 | 662 |  |
| 7 | expand visible fees | 18 | -2180 |  |  | 645 |  |
| 8 | expand product facts | 43 | +25 | 77/113 | 97 | 669 |  |
| 9 | scroll product fees | 802 | +66 | 34/49 | 101 | 683 |  |
| 10 | scroll product eligibility | 755 | +41 | 34/50 | 93 | 682 |  |
| 11 | expand eligibility | 44 | +44 | 10/13 | 69 | 656 |  |
| 12 | expand constraints | 17 | -1 | 208/271 | 89 | 669 |  |
| 13 | scroll product sources | 819 | +71 | 20/31 | 85 | 651 |  |
| 14 | back to rates | 52 | +27 | 14/22 | 73 | 656 |  |
| 15 | open lenders | 59 | +41 | 19/23 | 250 | 661 |  |
| 16 | scroll lenders | 888 | +97 | 20/21 | 150 | 656 |  |
| 17 | back from lenders | 42 | +23 | 7/7 | 150 | 658 |  |
| 18 | switch to savings and see a priced account | 45 |  | 47/58 | 109 | 662 |  |
| 19 | switch to term deposits and see a priced offer | 45 |  | 61/77 | 89 | 670 |  |
| 20 | switch to home loans | 44 | +22 | 18/28 | 73 | 694 |  |
| 21 | open filters | 46 | +27 | 25/29 | 200 | 703 |  |
| 22 | close filters | 45 | +26 | 9/9 | 150 | 705 |  |
| 23 | open market | 60 | +40 | 18/30 | 73 | 710 |  |
| 24 | open rba | 54 | -2477 | 14/25 | 53 | 732 |  |
| 25 | scroll rba | 753 | +28 | 34/46 | 85 | 725 |  |
| 26 | back from rba | 118 | +98 | 12/18 | 69 | 727 |  |
| 27 | scroll market | 795 | +103 | 30/42 | 77 | 725 |  |
| 28 | open saved | 46 | +28 | 11/17 | 77 | 729 |  |
| 29 | return to rates | 51 | +32 | 21/32 | 81 | 734 |  |
| 30 | start category switch | 54 | +22 |  |  | 736 |  |
| 31 | open term deposits | 46 | +27 | 20/29 | 61 | 755 |  |
| 32 | verify term deposit rates | 810 | +103 | 36/51 | 85 | 761 |  |
| 33 | inspect term deposit quote | 49 |  | 31/43 | 101 | 792 | UI assertion failed: app hierarchy unavailable |
| 34 | start search from rates | 88 | +66 | 17/24 | 65 | 796 |  |
| 35 | open savings search | 61 | +41 | 18/28 | 89 | 746 |  |
| 36 | inspect savings quote | 47 |  | 272/336 | 97 | 815 | UI assertion failed: app hierarchy unavailable |
| 37 | start filter rollback | 147 | +125 | 230/289 | 97 | 794 |  |
| 38 | open mortgage filter draft | 55 | +19 | 19/21 | 150 | 750 | UI assertion failed: app hierarchy unavailable |
| 39 | start save from rates | 55 | +33 | 1/1 | 16 | 747 | UI assertion failed: app hierarchy unavailable |
| 40 | start compare from rates | 61 | -4300 |  |  | 748 | UI assertion failed: app hierarchy unavailable |
| 41 | open savings profile | 145 |  | 20/26 | 200 | 752 |  |
| 42 | open savings features | 45 |  | 19/23 | 250 | 747 |  |
| 43 | require Card access | 58 |  | 13/13 | 113 | 751 |  |
| 44 | require PayID | 52 |  |  |  | 765 |  |
| 45 | require Unlimited transactions | 62 |  | 22/26 | 121 | 760 |  |
| 46 | require Bill payment | 64 |  |  |  | 772 |  |
| 47 | save four savings features | 48 |  | 19/23 | 121 | 776 |  |
| 48 | open savings rate kinds | 58 |  |  |  | 772 |  |
| 49 | choose ongoing savings | 124 |  | 39/44 | 150 | 784 |  |
| 50 | reconcile saved savings matches | 2329 |  | 54/73 | 81 | 783 |  |
| 51 | show saved savings matches if hidden | 50 |  | 5/9 | 65 | 788 | 31 errors |
| 52 | open a priced matching account | 64 |  | 38/54 | 85 | 817 |  |
| 53 | restore audit profile | 54 |  | 16/28 | 73 | 800 |  |
| 54 | clear audit requirements | 52 |  | 46/63 | 93 | 793 |  |
| 55 | leave savings profile | 51 |  |  |  | 807 |  |
| 56 | cold start | 14781 | +2154 | 28/35 | 93 | 554 | 1 errors; start 4316ms; boot js-start 1179904, layout-mounted 1180148, hydrated 1180148, cache-read 1181552, core-ready 1182225, rows-prepared 1182336, search-index-idle 1182336, detail-filters-idle 1182336, leading-requested 1182336, last-pricing 1182336, splash-hide 1182339, manifest 1183838, resolved 1184521, leading-scoped 1185712, leading-page 1185712, pricing-ready 1186965, last-rows 1186965, rates-ready 1187258, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 64, pricing-scope-ms 2997, filter-runs 2, filter-rows 37735, filter-yields 9, filter-ms 177, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 24 |
| 57 | /browse | 35 | +7 | 3/3 | 32 | 406 |  |
| 58 | /watchlist | 30 | +3 | 2/2 | 32 | 406 |  |
| 59 | /market | 31 | +8 |  |  | 450 |  |
| 60 | /tools | 27 | +6 | 12/13 | 150 | 464 |  |
| 61 | /trends | 27 | -2247 | 29/35 | 93 | 481 |  |
| 62 | /search | 29 | +8 | 19/24 | 150 | 508 |  |
| 63 | /banks | 63 | +34 | 32/40 | 129 | 519 |  |
| 64 | /bank-rates | 32 | +11 | 18/25 | 89 | 519 |  |
| 65 | /categories | 33 | +6 | 31/43 | 109 | 544 |  |
| 66 | /catalogue | 34 | +11 | 33/40 | 121 | 563 |  |
| 67 | /compare | 57 | +30 | 12/13 | 150 | 548 |  |
| 68 | /matches | 37 | +15 | 34/41 | 101 | 559 |  |
| 69 | /calculator | 40 | +16 | 15/19 | 101 | 543 |  |
| 70 | /projections | 37 | +15 | 26/35 | 93 | 547 |  |
| 71 | /profile | 34 | +9 | 18/22 | 85 | 549 |  |
| 72 | /research | 33 | +7 | 18/28 | 81 | 556 |  |
| 73 | /rba | 38 | +15 | 14/24 | 69 | 571 |  |
| 74 | /rba-response | 31 | +9 | 21/30 | 77 | 573 |  |
| 75 | /settings | 30 | +3 | 27/38 | 69 | 579 |  |
| 76 | /about | 33 | +10 | 18/23 | 109 | 580 |  |
| 77 | /terms | 34 | +11 | 13/20 | 93 | 582 |  |
| 78 | /privacy | 35 | +12 |  |  | 582 |  |
| 79 | /third-party-notices | 36 | +13 | 14/21 | 73 | 590 |  |
| 80 | /node | 32 | +6 | 34/43 | 105 | 579 |  |
| 81 | /passthrough | 42 | +8 | 30/41 | 117 | 556 |  |
| 82 | /calculation-receipt | 30 | +5 | 16/23 | 77 | 533 |  |
| 83 | /rate-receipt | 37 | +14 | 8/10 | 73 | 533 |  |
| 84 | warm resume | 238 | -431 | 3/4 | 150 | 531 |  |
| 85 | cold relaunch | 15160 | +2668 | 35/42 | 105 | 549 | 1 errors; start 4236ms; boot js-start 1420173, layout-mounted 1420368, hydrated 1420489, cache-read 1421790, core-ready 1422455, rows-prepared 1422599, search-index-idle 1422599, detail-filters-idle 1422599, leading-requested 1422599, last-pricing 1422599, splash-hide 1422600, manifest 1424703, resolved 1425163, leading-scoped 1426305, leading-page 1426305, pricing-ready 1427686, last-rows 1427686, rates-ready 1428039, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 70, pricing-scope-ms 2887, filter-runs 2, filter-rows 37735, filter-yields 9, filter-ms 184, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 23 |
| 86 | about | 50 | +31 | 11/19 | 200 | 416 |  |
| 87 | audit screen | 29 | +10 | 121/200 | 77 | 417 |  |
| 88 | audit 0 min | 0 | 0 | 17/18 | 93 | 457 |  |
| 89 | audit 1 min | 0 |  | 909/1026 | 125 | 781 | 80 errors |
| 90 | audit 2 min | 0 | 0 | 157/182 | 117 | 862 | 80 errors |
| 91 | audit 4 min | 0 | 0 | 1091/1220 | 125 | 923 | 80 errors |
| 92 | audit 5 min | 0 | 0 | 139/158 | 105 | 1027 | 76 errors |
| 93 | audit 7 min | 0 | 0 | 963/1082 | 125 | 951 | 80 errors |
| 94 | audit 8 min | 0 | 0 | 492/524 | 133 | 1070 | 80 errors |
| 95 | audit 9 min | 0 | 0 | 910/1005 | 121 | 1127 | 80 errors |
| 96 | audit 10 min | 0 |  | 47/53 | 73 |  | 19 errors |
| 97 | audit 11 min | 0 | 0 | 755/848 | 117 | 1216 | 80 errors |
| 98 | audit 13 min | 0 | 0 | 453/489 | 133 | 1105 | 80 errors |
| 99 | audit 14 min | 0 | 0 | 180/208 | 42 | 1126 | 19 errors |
| 100 | audit 16 min | 0 |  | 166/190 | 38 | 1148 |  |
| 101 | audit 17 min | 0 |  | 37/41 | 85 | 1150 |  |
| 102 | audit finished | 0 | 0 | 137/199 | 81 | 1266 |  |
| 103 | audit result 1 | 0 | 0 |  |  | 1237 |  |
| 104 | audit result 2 | 0 | 0 |  |  | 1239 |  |
| 105 | audit result 3 | 0 | 0 |  |  | 1237 |  |
| 106 | audit result 4 | 0 | 0 |  |  | 1237 |  |
| 107 | audit result 5 | 0 | 0 |  |  | 1240 |  |
| 108 | audit result 6 | 0 | 0 |  |  | 1238 |  |
| 109 | audit result 7 | 0 | 0 |  |  | 1238 |  |
| 110 | audit result 8 | 0 | 0 |  |  | 1240 |  |
| 111 | audit result 9 | 0 | 0 |  |  | 1238 |  |
| 112 | audit result 10 | 0 | 0 |  |  | 1241 |  |
| 113 | audit result 11 | 0 | 0 |  |  | 1240 |  |
| 114 | audit result 12 | 0 | 0 |  |  | 1241 |  |
| 115 | about for debug log | 3363 | +279 | 27/35 | 77 | 1096 |  |
| 116 | debug log screen | 0 | 0 | 115/201 | 65 | 1100 |  |
| 117 | debug log uploaded | 0 | 0 | 24/31 | 117 | 1328 |  |

## Fatal lines
```
51 E/unknown:MountItemDispatcher(11870): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 16054 for commandId: hotspotUpdate
51 E/unknown:MountItemDispatcher(11870): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 16054 for commandId: setPressed
```

## Errors

### 1 open app
```
11-28 17:20:24.000 E/australianrates(11870): Not starting debugger since process cannot load the jdwp agent.
```

### 51 show saved savings matches if hidden
```
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	... 19 more
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at B3.h.doFrame(SourceFile:1)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.os.Handler.dispatchMessage(Handler.java:99)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.os.Handler.handleCallback(Handler.java:958)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.os.Looper.loop(Looper.java:294)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.os.Looper.loopOnce(Looper.java:205)
11-28 17:30:40.474 E/unknown:MountItemDispatcher(11870): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 56 cold start
```
11-28 17:31:36.202 E/australianrates(19275): Not starting debugger since process cannot load the jdwp agent.
```

### 85 cold relaunch
```
11-28 17:35:36.864 E/australianrates(22354): Not starting debugger since process cannot load the jdwp agent.
```

### 89 audit 1 min
```
11-28 17:37:01.990 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8633.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:manifest:fetched:ms":314.2,"liveStage:dates-index:fetched:ms":201,"liveStage:revision:verified:ms":72.3,"liveStage:Core asset:downloaded:ms":180.2,"liveStage:Core asset:hash-verified:ms":13.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":186.4,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":220.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":620.8,"liveStage:Details asset:downloaded:ms":1103.9,"liveStage:Details asset:hash-verified:ms":30.8,"liveS…
11-28 17:37:01.992 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:37:01.992 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:37:01.992 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:37:01.992 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:37:01.992 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:37:01.992 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:37:01.992 E/unknown:ReactNative(22354): _next@1:595083
```

### 90 audit 2 min
```
11-28 17:38:41.233 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"journey-lender-warm","label":"Lender details (warm)","kind":"journey","status":"fail","durationMs":2113.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":902.8,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"warm","expectedPath":"/bank/Liberty%20Financial","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":902.8,"firstReadyFrameObserved":true,"firstReadyFrameMs":46.73119099996984,"backgroundSettleMs":785,"destinationReadinessMs":46.7,"backgroundTasks":"Bank response analysis","backMs":168.1,"firstBackMs":168.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDesti…
11-28 17:38:41.256 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:38:41.256 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:38:41.256 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:38:41.256 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:38:41.256 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:38:41.256 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:38:41.256 E/unknown:ReactNative(22354): _next@1:595083
```

### 91 audit 4 min
```
11-28 17:39:04.754 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-first-pass.route.rates.search.filters.clear","label":"route.rates: search.filters.clear (first-pass)","kind":"journey","status":"fail","durationMs":1224.9,"metrics":{"journeyId":"route.rates.search.filters.clear","journeyLabel":"route.rates: search.filters.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.clear","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-33","renderRevisionAfter":"state-36","actionMs":402.3,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"ba…
11-28 17:39:04.756 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:39:04.756 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:39:04.756 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:39:04.756 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:39:04.756 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:39:04.756 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:39:04.756 E/unknown:ReactNative(22354): _next@1:595083
```

### 92 audit 5 min
```
11-28 17:41:19.920 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-first-pass.sample.catalogue.4.product.lender.open","label":"sample.catalogue.4: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2352.1,"metrics":{"journeyId":"sample.catalogue.4.product.lender.open","journeyLabel":"sample.catalogue.4: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.4","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/People%20First%20and%20Heritage%20Bank","expectedPath":"/bank/People%20First%20and%20Heritage%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"actionResultEvidence":"{\"expectedPath\":\"/bank/People%20First%20and%20Heritage%20Bank\"}","actionMs":1143.5,"preActionWaitMs":1.8,"preActionQuietWind…
11-28 17:41:19.922 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:41:19.922 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:41:19.922 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:41:19.922 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:41:19.922 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:41:19.922 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:41:19.922 E/unknown:ReactNative(22354): _next@1:595083
```

### 93 audit 7 min
```
11-28 17:41:43.509 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-first-pass.route.calculator.calculator.scenario.apply-deposit","label":"route.calculator: calculator.scenario.apply-deposit (first-pass)","kind":"journey","status":"fail","durationMs":6320,"metrics":{"journeyId":"route.calculator.calculator.scenario.apply-deposit","journeyLabel":"route.calculator: calculator.scenario.apply-deposit","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.scenario.apply-deposit","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"2026-11-29:c7adbbc6c461…:state-7","renderRevisionAfter":"2026-11-29:c7adbbc6c461…:state-8","actionResultEvidence":"{\"applied\":\"…
11-28 17:41:43.511 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:41:43.511 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:41:43.511 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:41:43.511 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:41:43.511 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:41:43.511 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:41:43.511 E/unknown:ReactNative(22354): _next@1:595083
```

### 94 audit 8 min
```
11-28 17:43:51.620 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-first-pass.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (first-pass)","kind":"journey","status":"fail","durationMs":4752.4,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":46.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1399.4,"forwardWorkMs":1399.4,"navigationCommitMs":1398.8,"firstReadyFrameMs"…
11-28 17:43:51.622 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:43:51.622 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:43:51.622 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:43:51.622 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:43:51.622 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:43:51.622 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:43:51.622 E/unknown:ReactNative(22354): _next@1:595083
```

### 95 audit 9 min
```
11-28 17:45:14.614 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":1761.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":43,"actionRevisionAfter":44,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-15","actionMs":72.4,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQu…
11-28 17:45:14.615 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:45:14.615 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:45:14.615 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:45:14.615 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:45:14.615 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:45:14.615 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:45:14.615 E/unknown:ReactNative(22354): _next@1:595083
```

### 96 audit 10 min
```
11-28 17:46:56.253 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3842.5,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":344.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":17.2,"forwardWorkMs":17.2,"navigationCommitMs":0,"firstReadyFrameMs":17.2,"firstReadyFrameObserved":true,"re…
11-28 17:46:56.254 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:46:56.254 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:46:56.254 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:46:56.254 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:46:56.254 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:46:56.254 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:46:56.254 E/unknown:ReactNative(22354): _next@1:595083
```

### 97 audit 11 min
```
11-28 17:47:25.259 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":2881.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Liberty%20Financial%7C8ab1738a-9d31-49db-ab95-7d8716fe31c1%7CRESIDENTIAL_MORTGAGES%7CFresh%20start%20home%20loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisi…
11-28 17:47:25.267 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:47:25.267 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:47:25.267 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:47:25.267 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:47:25.267 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:47:25.267 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:47:25.267 E/unknown:ReactNative(22354): _next@1:595083
```

### 98 audit 13 min
```
11-28 17:48:58.424 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"deep-repeat.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (repeat)","kind":"journey","status":"fail","durationMs":2955.3,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":39.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2249.5,"forwardWorkMs":2249.5,"navigationCommitMs":1933.6,"firstReadyFrameMs":315.9,"firstRe…
11-28 17:48:58.425 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:48:58.425 E/unknown:ReactNative(22354): ?anon_0_@1:3718910
11-28 17:48:58.425 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:48:58.425 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:48:58.425 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:48:58.425 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:48:58.425 E/unknown:ReactNative(22354): _next@1:595083
```

### 99 audit 14 min
```
11-28 17:50:15.837 E/ReactNativeJS(22354): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0ozo5a-2a41f1ba2d114c50","check":{"id":"external-link-381","kind":"network","status":"fail","durationMs":1710.3446240001358,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"pass","browserHandler":"pass","httpReachability":"fail","statusCode":404,"handlerAttempted":true,"httpAttempted":true,"httpSelected":true,"handlerResolution":"pass","host":"www.defencebank.com.au","destinationPath":"/banking/home-loans/essentials-home-loan---ultimate-package-investor-interest-only/"},"error":"HTTP 404: the destination is missing or unavailable.","canonicalMetrics":true}}
11-28 17:50:15.838 E/unknown:ReactNative(22354): ?anon_0_@1:3713110
11-28 17:50:15.838 E/unknown:ReactNative(22354): ?anon_0_@1:3722471
11-28 17:50:15.838 E/unknown:ReactNative(22354): SyntheticError@1:163232
11-28 17:50:15.838 E/unknown:ReactNative(22354): Wrapper@1:163747
11-28 17:50:15.838 E/unknown:ReactNative(22354): _callSuper@1:148620
11-28 17:50:15.838 E/unknown:ReactNative(22354): _construct@1:164095
11-28 17:50:15.838 E/unknown:ReactNative(22354): _next@1:595083
```
**Rate evidence: findings** · Published edition app-payload-2026-11-29-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 140 | 10 / 1893 |
| Savings | 5 / 100 | 5 / 740 |
| TD | 6 / 87 | 7 / 656 |

Visible tier observations: date only match 38
List-to-detail quotes: Mortgage date_only_match, Savings unverified, TD unverified
Historical changes: product best delta matches 8, best tier conditions changed 3
Direct bank CDR product checks: register brand unresolved 56, read 286
CDR values within rate type and published term: value present 3551, unmatched scope 5, source unit unverified 2, value absent 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 18, payment frequency differs 2, unverified 24

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Income Plus, tier 2, 9 months: core 5.2500% at_maturity, retail {"monthly":"5.25"} (https://australianmilitarybank.com.au/bank-and-save/term-deposits/)
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- restore home loans: Checkpoint missing

