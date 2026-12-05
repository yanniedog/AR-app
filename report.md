# App explorer: 1.0.495 (551)

**Real-use session FAIL vs 1.0.494: 7 broken, 3 friction, 4 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open term deposits" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open savings search" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Slower: "start search from rates" content 0.0 s to 2.6 s
- Slower: "start filter rollback" content 0.1 s to 2.6 s
- Slower: "start save from rates" content 0.1 s to 2.1 s
- Slower: "clear audit requirements" content 0.0 s to 2.1 s

**Initial Rates readiness:** 60.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 1 passed, 1 failed, 4 blocked
- Search and clear: 1 passed, 1 failed, 6 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 9 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 112 steps | crashes 0 | step failures 6 | settle timeouts 0 | steps with JS/native errors 11
Baseline 1.0.494
**Audit live: outcome failed | 828 s | audit log 857325 bytes (audit-log.txt) https://paste.c-net.org/e02ae951-246c-a1cb-313a-1805233c54a2 | debug log 5650407 bytes read from host https://paste.c-net.org/36aac2f3-258f-cb67-2a88-fa32bb8ae356**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52960 | -53499 | 874/1493 | 77 | 503 | 1 UI dump failures; 1 errors; start 3874ms |
| 2 | scroll rates 1 | 749 | -138 | 28/52 | 69 | 494 | boot js-start 67869, layout-mounted 68299, cache-read 68520, hydrated 68807, splash-hide 68807, manifest 70319, resolved 71227, core-fetched 81016, core-saved 82958, pricing-wait-suitability 83657, search-index-idle 83658, details-start 84716, details-fetched 98433, rows-prepared 105159, detail-filters-idle 105159, leading-requested 105159, last-pricing 105159, suitability-built 105724, post-refresh-wait 107723, leading-scoped 117486, leading-page 117486, pricing-ready 127583, last-rows 127583, rates-ready 128249, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 185, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20146, filter-runs 2, filter-rows 36482, filter-yields 14, filter-ms 318, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 47 |
| 3 | scroll rates 2 | 882 | +41 | 32/47 | 81 | 578 |  |
| 4 | scroll rates back | 698 | -57 | 7/14 | 44 | 555 |  |
| 5 | open product | 34 | -13 | 15/30 | 89 | 572 |  |
| 6 | scroll product | 761 | -27 | 46/92 | 73 | 647 |  |
| 7 | expand visible fees | 35 | -20 | 7/17 | 48 | 665 |  |
| 8 | expand product facts | 31 | -19 | 53/139 | 65 | 662 |  |
| 9 | scroll product fees | 800 | +46 | 24/65 | 65 | 670 |  |
| 10 | scroll product eligibility | 742 | -295 | 19/42 | 61 | 644 |  |
| 11 | expand eligibility | 13 | -2 | 181/354 | 65 | 641 |  |
| 12 | expand constraints | 12 | -2 | 161/361 | 61 | 642 |  |
| 13 | scroll product sources | 758 | -52 | 19/40 | 61 | 632 |  |
| 14 | back to rates | 48 | +1 | 11/25 | 53 | 656 |  |
| 15 | open lenders | 34 | -10 | 18/22 | 150 | 639 |  |
| 16 | scroll lenders | 801 | +19 | 24/25 | 109 | 637 |  |
| 17 | back from lenders | 36 | -10 | 6/8 | 129 | 641 |  |
| 18 | switch to savings and see a priced account | 31 | -24 | 32/59 | 65 | 651 |  |
| 19 | switch to term deposits and see a priced offer | 33 | -22 | 57/116 | 69 | 663 |  |
| 20 | switch to home loans | 41 | -18 | 12/32 | 48 | 695 |  |
| 21 | open filters | 48 | +8 | 19/29 | 125 | 692 |  |
| 22 | close filters | 43 | -5 | 9/10 | 150 | 691 |  |
| 23 | open market | 35 | -20 | 13/33 | 61 | 699 |  |
| 24 | open bank response | 36 |  | 18/42 | 57 | 709 |  |
| 25 | back from bank response | 35 |  | 11/27 | 57 | 705 |  |
| 26 | open rba | 2364 | -168 | 11/29 | 48 | 729 |  |
| 27 | scroll rba | 725 | +12 | 24/62 | 69 | 722 |  |
| 28 | back from rba | 34 | -14 | 5/19 | 53 | 722 |  |
| 29 | scroll market | 777 | +69 | 20/65 | 57 | 721 |  |
| 30 | open saved | 36 | -7 | 7/15 | 65 | 726 |  |
| 31 | return to rates | 48 | -6 | 16/44 | 53 | 732 |  |
| 32 | verify Income Plus rate history | 56 | -5 | 15/26 | 48 | 778 |  |
| 33 | start category switch | 46 | -12 | 13/26 | 57 | 760 |  |
| 34 | open term deposits | 37 | -17 | 9/31 | 48 | 766 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 35 | start search from rates | 39 | -10 | 2/2 | 16 | 768 |  |
| 36 | open savings search | 36 | -5 | 7/15 | 53 | 773 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 37 | start filter rollback | 34 | -47 | 2/2 | 16 | 777 |  |
| 38 | open mortgage filter draft | 32 | -9 | 20/26 | 150 | 781 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 39 | start save from rates | 40 | -18 | 2/3 | 16 | 792 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 40 | start compare from rates | 47 | +4 | 2/2 | 16 | 797 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 41 | open savings profile | 61 | +10 | 17/32 | 121 | 724 |  |
| 42 | open savings features | 33 | -12 | 19/26 | 150 | 721 |  |
| 43 | require Card access | 33 | -20 | 14/15 | 65 | 739 |  |
| 44 | require PayID | 33 | -9 | 9/15 | 77 | 744 |  |
| 45 | require Unlimited transactions | 36 |  | 11/14 | 81 | 762 |  |
| 46 | require Bill payment | 4320 |  | 11/13 | 77 | 783 |  |
| 47 | save four savings features | 27 |  |  |  | 778 |  |
| 48 | open savings rate kinds | 31 |  | 34/42 | 150 | 763 |  |
| 49 | choose ongoing savings | 26 |  | 14/22 | 93 | 771 |  |
| 50 | reconcile saved savings matches | 44 |  | 20/41 | 65 | 782 |  |
| 51 | narrow saved accounts to an empty search | 4697 |  | 83/102 | 125 | 779 | UI assertion failed: missing ["No matching products"], still visible [] |
| 52 | restore audit profile | 79 | +35 | 35/59 | 48 | 784 | 1 errors |
| 53 | clear audit requirements | 28 | +13 | 25/73 | 53 | 774 |  |
| 54 | leave savings profile | 14021 |  | 82/166 | 65 | 802 |  |
| 55 | cold start | 12885 | +2763 | 27/35 | 250 | 380 | 1 errors; start 3370ms; boot js-start 761576, layout-mounted 761741, hydrated 761741, cache-read 762574, core-ready 763055, rows-prepared 763142, search-index-idle 763142, detail-filters-idle 763142, leading-requested 763142, last-pricing 763142, splash-hide 763143, manifest 764046, leading-scoped 764707, leading-page 764707, resolved 765012, pricing-ready 765839, last-rows 765839, rates-ready 766076, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1899, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 146, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 20 |
| 56 | /browse | 49 | -3292 |  |  | 446 |  |
| 57 | /watchlist | 2214 | +2165 | 3/5 | 34 | 448 |  |
| 58 | /market | 44 | -3 | 10/28 | 44 | 457 |  |
| 59 | /tools | 4321 | +4280 | 15/26 | 129 | 482 |  |
| 60 | /trends | 36 | -5199 | 21/41 | 65 | 489 |  |
| 61 | /search | 37 | -5 | 22/37 | 150 | 480 |  |
| 62 | /banks | 34 | -47 | 28/48 | 81 | 503 |  |
| 63 | /bank-rates | 42 | 0 | 15/33 | 57 | 525 |  |
| 64 | /categories | 39 | -4 | 23/48 | 65 | 550 |  |
| 65 | /catalogue | 37 | -8 | 31/50 | 85 | 563 |  |
| 66 | /compare | 43 | 0 | 13/21 | 81 | 535 |  |
| 67 | /matches | 37 | -6 | 30/58 | 61 | 509 |  |
| 68 | /calculator | 38 | -5 | 13/27 | 57 | 519 |  |
| 69 | /projections | 38 | -10 | 17/33 | 65 | 525 |  |
| 70 | /profile | 34 | -9 | 12/28 | 61 | 536 |  |
| 71 | /research | 33 | -3155 | 15/35 | 53 | 522 |  |
| 72 | /rba | 37 | -25 | 13/29 | 46 | 540 |  |
| 73 | /rba-response | 37 | -13 | 16/38 | 57 | 530 |  |
| 74 | /settings | 33 | -8 | 20/43 | 57 | 556 |  |
| 75 | /about | 40 | -11 | 12/28 | 61 | 575 |  |
| 76 | /terms | 38 | -6 | 10/26 | 48 | 547 |  |
| 77 | /privacy | 34 | -13 | 2/2 | 16 | 576 |  |
| 78 | /third-party-notices | 35 | -17 | 12/27 | 48 | 552 |  |
| 79 | /node | 33 | -14 | 29/52 | 73 | 549 |  |
| 80 | /passthrough | 35 | -2827 | 26/48 | 77 | 551 |  |
| 81 | /calculation-receipt | 37 | -11 | 12/27 | 53 | 547 |  |
| 82 | /rate-receipt | 43 | 0 | 7/10 | 81 | 549 |  |
| 83 | warm resume | 1004 | +18 | 5/6 | 89 | 559 | start 403ms |
| 84 | cold relaunch | 12601 | +2571 | 27/37 | 109 | 410 | 1 errors; start 2719ms; boot js-start 1004437, layout-mounted 1004582, hydrated 1004582, cache-read 1005408, core-ready 1005875, rows-prepared 1005992, search-index-idle 1005992, detail-filters-idle 1005992, leading-requested 1005992, last-pricing 1005992, splash-hide 1005993, manifest 1007234, leading-scoped 1007541, leading-page 1007541, resolved 1008105, pricing-ready 1008882, last-rows 1008882, rates-ready 1009120, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1523, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 150, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 20 |
| 85 | about | 33 | -75 |  |  | 454 |  |
| 86 | audit screen | 30 | -9 | 90/273 | 48 | 476 |  |
| 87 | audit 0 min | 0 | 0 | 22/31 | 61 | 646 |  |
| 88 | audit 2 min | 0 | 0 | 1126/1449 | 85 | 885 | 80 errors |
| 89 | audit 4 min | 0 | 0 | 737/922 | 93 | 996 | 80 errors |
| 90 | audit 5 min | 0 | 0 | 606/806 | 85 | 1084 | 80 errors |
| 91 | audit 6 min | 0 |  | 672/801 | 97 | 1024 | 80 errors |
| 92 | audit 8 min | 0 | 0 | 663/861 | 89 | 1021 | 80 errors |
| 93 | audit 9 min | 0 |  | 562/743 | 85 | 1190 | 80 errors |
| 94 | audit 11 min | 0 |  | 499/645 | 89 | 1075 | 80 errors |
| 95 | audit 12 min | 0 | 0 | 228/309 | 32 | 1129 |  |
| 96 | audit 13 min | 0 | 0 | 19/32 | 65 | 1150 |  |
| 97 | audit finished | 0 | 0 | 83/203 | 57 | 1209 |  |
| 98 | audit result 1 | 0 | 0 |  |  | 1184 |  |
| 99 | audit result 2 | 0 | 0 |  |  | 1186 |  |
| 100 | audit result 3 | 0 | 0 |  |  | 1183 |  |
| 101 | audit result 4 | 0 | 0 |  |  | 1183 |  |
| 102 | audit result 5 | 0 | 0 |  |  | 1186 |  |
| 103 | audit result 6 | 0 | 0 |  |  | 1184 |  |
| 104 | audit result 7 | 0 | 0 |  |  | 1187 |  |
| 105 | audit result 8 | 0 | 0 |  |  | 1185 |  |
| 106 | audit result 9 | 0 | 0 |  |  | 1185 |  |
| 107 | audit result 10 | 0 | 0 |  |  | 1188 |  |
| 108 | audit result 11 | 0 | 0 |  |  | 1186 |  |
| 109 | audit result 12 | 0 | 0 |  |  | 1189 |  |
| 110 | about for debug log | 59 | -2 | 22/39 | 61 | 1039 |  |
| 111 | debug log screen | 17 | -4 | 87/238 | 48 | 1048 |  |
| 112 | debug log uploaded | 0 | 0 | 21/30 | 93 | 1109 |  |

## Errors

### 1 open app
```
12-05 17:39:42.551 E/australianrates( 5148): Not starting debugger since process cannot load the jdwp agent.
```

### 52 restore audit profile
```
12-05 17:50:25.940 E/FrameTracker( 5148): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 cold start
```
12-05 17:51:17.936 E/australianrates(14325): Not starting debugger since process cannot load the jdwp agent.
```

### 84 cold relaunch
```
12-05 17:55:21.369 E/australianrates(17736): Not starting debugger since process cannot load the jdwp agent.
```

### 88 audit 2 min
```
12-05 17:56:33.466 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5852.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":312.6,"liveStage:revision:verified:ms":57.2,"liveStage:Core asset:downloaded:ms":365.2,"liveStage:Core asset:hash-verified:ms":11.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":111.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":123.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":379.7,"liveStage:Details asset:downloaded:ms":827.7,"liveStage:Details asset:hash-verified:ms":14.5,"liveStage:Details asset:native-inflated-and-…
12-05 17:56:33.468 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 17:56:33.468 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 17:56:33.468 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 17:56:33.468 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 17:56:33.468 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 17:56:33.468 E/unknown:ReactNative(17736): _construct@1:164563
12-05 17:56:33.468 E/unknown:ReactNative(17736): _next@1:595553
```

### 89 audit 4 min
```
12-05 17:58:47.075 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-first-pass.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1580,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-32","actionMs":104.5,"preActionWaitMs":2.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retri…
12-05 17:58:47.076 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 17:58:47.076 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 17:58:47.076 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 17:58:47.076 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 17:58:47.076 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 17:58:47.076 E/unknown:ReactNative(17736): _construct@1:164563
12-05 17:58:47.076 E/unknown:ReactNative(17736): _next@1:595553
```

### 90 audit 5 min
```
12-05 18:00:34.975 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-first-pass.route.moves.moves.open","label":"route.moves: moves.open (first-pass)","kind":"journey","status":"fail","durationMs":999.2,"metrics":{"journeyId":"route.moves.moves.open","journeyLabel":"route.moves: moves.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.open","depth":0,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":103.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":270.3,"forwardWorkMs":270.3,"navigationCommitMs":0,"firstReadyFrameMs":270.2,"firstReadyFrameObserved":true,"readinessMs":270.2,"backgroundSe…
12-05 18:00:34.976 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 18:00:34.976 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 18:00:34.976 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 18:00:34.976 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 18:00:34.976 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 18:00:34.976 E/unknown:ReactNative(17736): _construct@1:164563
12-05 18:00:34.976 E/unknown:ReactNative(17736): _next@1:595553
```

### 91 audit 6 min
```
12-05 18:02:07.371 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":6913.1,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":61.4,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"s…
12-05 18:02:07.372 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 18:02:07.372 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 18:02:07.372 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 18:02:07.372 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 18:02:07.372 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 18:02:07.372 E/unknown:ReactNative(17736): _construct@1:164563
12-05 18:02:07.372 E/unknown:ReactNative(17736): _next@1:595553
```

### 92 audit 8 min
```
12-05 18:03:31.949 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":7920.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":69.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQu…
12-05 18:03:31.950 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 18:03:31.950 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 18:03:31.950 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 18:03:31.950 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 18:03:31.950 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 18:03:31.950 E/unknown:ReactNative(17736): _construct@1:164563
12-05 18:03:31.950 E/unknown:ReactNative(17736): _next@1:595553
```

### 93 audit 9 min
```
12-05 18:04:58.292 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1200.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Hume%20Bank%7CMB9095Fix3OOIV_V1%7CRESIDENTIAL_MORTGAGES%7CmyBlue%203%20Year%20Fix%20O%2FOcc%20I%2FO%20(90.01%20-95.00%25%20LVR)","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1…
12-05 18:04:58.293 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 18:04:58.293 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 18:04:58.293 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 18:04:58.293 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 18:04:58.293 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 18:04:58.293 E/unknown:ReactNative(17736): _construct@1:164563
12-05 18:04:58.293 E/unknown:ReactNative(17736): _next@1:595553
```

### 94 audit 11 min
```
12-05 18:06:39.668 E/ReactNativeJS(17736): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaprx02-fab0032c31f1da1d","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":6192.9,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":68.2,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 18:06:39.669 E/unknown:ReactNative(17736): ?anon_0_@1:3784711
12-05 18:06:39.669 E/unknown:ReactNative(17736): ?anon_0_@1:3790611
12-05 18:06:39.669 E/unknown:ReactNative(17736): SyntheticError@1:163700
12-05 18:06:39.669 E/unknown:ReactNative(17736): Wrapper@1:164215
12-05 18:06:39.669 E/unknown:ReactNative(17736): _callSuper@1:149088
12-05 18:06:39.669 E/unknown:ReactNative(17736): _construct@1:164563
12-05 18:06:39.669 E/unknown:ReactNative(17736): _next@1:595553
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 135 | 6 / 1806 |
| Savings | 4 / 95 | 4 / 715 |
| TD | 4 / 81 | 4 / 621 |

Visible tier observations: matched 18
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 3
Direct bank CDR product checks: read 330
CDR values within rate type and published term: value present 4692, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing

