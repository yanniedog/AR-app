# App explorer: 1.0.477 (533)

**Real-use session FAIL vs 1.0.401: 2 broken, 7 friction, 11 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: "expand visible fees" content 0.0 s to 7.7 s
- Slower: "expand constraints" content 0.0 s to 2.4 s
- Slower: "scroll product sources" content 0.8 s to 3.1 s
- Slower: Dropped frames 56% to 75% on "open rba"
- Slower: "open saved" content 0.0 s to 2.5 s
- Slower: "start category switch" content 0.1 s to 2.4 s
- Slower: "start search from rates" reaction from 2.4 s to at least 4.5 s
- Slower: "start filter rollback" reaction from 2.5 s to at least 4.6 s
- Slower: "start save from rates" reaction from 2.2 s to at least 4.6 s
- Slower: "start compare from rates" content 2.2 s to 4.4 s
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.3 s

**Initial Rates readiness:** 40.0 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 135 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.401
**Audit live: outcome failed | 1132 s | audit log 885394 bytes (audit-log.txt) https://paste.c-net.org/623fef07-d781-30e0-226e-8fda60bbb7e8 | debug log 5701500 bytes read from host https://paste.c-net.org/76c6752c-3faf-5cbe-a757-660a571e07e3**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3049 | -338 | 586/803 | 85 | 492 | 1 errors; start 2843ms |
| 2 | scroll rates 1 | 709 | -47 | 28/37 | 73 | 585 | boot js-start 663942, layout-mounted 664537, cache-read 664673, hydrated 664857, splash-hide 664857, manifest 666145, resolved 666911, core-fetched 672752, core-saved 673499, pricing-wait-suitability 673912, search-index-idle 673912, details-start 674167, details-fetched 683362, rows-prepared 689391, detail-filters-idle 689391, leading-requested 689391, last-pricing 689391, suitability-built 690893, post-refresh-wait 691382, leading-scoped 693176, leading-page 693176, pricing-ready 703600, last-rows 703600, rates-ready 703899, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 224, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12864, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 186, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 3 | scroll rates 2 | 793 | -34 | 37/54 | 77 | 639 |  |
| 4 | scroll rates back | 701 | +4 |  |  | 579 |  |
| 5 | open product | 40 | -5694 | 38/57 | 93 | 654 |  |
| 6 | scroll product | 772 | -24 | 34/54 | 81 | 666 |  |
| 7 | expand visible fees | 4498 | +4480 | 9/16 | 73 | 648 |  |
| 8 | expand product facts | 36 | -7 | 110/172 | 81 | 634 |  |
| 9 | scroll product fees | 788 | -14 | 29/51 | 81 | 663 |  |
| 10 | scroll product eligibility | 779 | +24 | 24/36 | 77 | 640 |  |
| 11 | expand eligibility | 14 | -30 | 208/286 | 85 | 634 |  |
| 12 | expand constraints | 39 | +22 | 9/15 | 57 | 633 |  |
| 13 | scroll product sources | 767 | -52 | 24/37 | 89 | 635 |  |
| 14 | back to rates | 38 | -14 | 17/24 | 73 | 631 |  |
| 15 | open lenders | 47 | -12 | 19/21 | 250 | 637 |  |
| 16 | scroll lenders | 917 | +29 | 21/22 | 133 | 635 |  |
| 17 | back from lenders | 36 | -6 | 6/7 | 133 | 637 |  |
| 18 | switch to savings and see a priced account | 42 | -3 | 59/84 | 85 | 649 |  |
| 19 | switch to term deposits and see a priced offer | 55 | +10 | 57/77 | 89 | 655 |  |
| 20 | switch to home loans | 43 | -1 | 15/28 | 65 | 674 |  |
| 21 | open filters | 38 | -8 | 21/26 | 105 | 667 |  |
| 22 | close filters | 39 | -6 | 9/10 | 150 | 666 |  |
| 23 | open market | 41 | -19 | 18/28 | 73 | 669 |  |
| 24 | open rba | 2661 | +2607 | 57/76 | 69 | 686 |  |
| 25 | scroll rba | 772 | +19 | 30/50 | 73 | 680 |  |
| 26 | back from rba | 40 | -78 | 8/19 | 65 | 681 |  |
| 27 | scroll market | 714 | -81 | 15/26 | 77 | 680 |  |
| 28 | open saved | 34 | -12 | 14/18 | 65 | 684 |  |
| 29 | return to rates | 39 | -12 | 19/32 | 73 | 689 |  |
| 30 | verify Income Plus rate history | 58 |  | 25/40 | 89 | 726 |  |
| 31 | start category switch | 40 | -14 | 15/24 | 73 | 726 |  |
| 32 | open term deposits | 41 | -5 | 18/29 | 61 | 745 |  |
| 33 | verify term deposit rates | 764 | -46 | 32/53 | 73 | 747 |  |
| 34 | inspect term deposit quote | 38 | -11 | 258/370 | 81 | 820 |  |
| 35 | return from term deposit quote | 218 |  | 52/73 | 89 | 814 |  |
| 36 | restore home loans | 40 |  | 12/27 | 65 | 795 |  |
| 37 | start search from rates | 50 | -38 |  |  | 790 |  |
| 38 | open savings search | 35 | -26 | 14/29 | 65 | 805 |  |
| 39 | inspect savings quote | 43 | -4 | 222/322 | 85 | 767 |  |
| 40 | return from savings quote | 174 |  | 48/70 | 93 | 794 |  |
| 41 | search Macquarie | 2258 |  | 71/81 | 150 | 769 | 1 errors |
| 42 | verify Macquarie result | 17 |  | 14/15 | 16 | 753 |  |
| 43 | clear query and restore results | 39 |  | 32/39 | 150 | 762 |  |
| 44 | return from savings search | 37 |  | 35/40 | 85 | 771 |  |
| 45 | start filter rollback | 42 | -105 | 14/16 | 16 | 764 |  |
| 46 | open mortgage filter draft | 39 | -16 | 22/27 | 200 | 769 |  |
| 47 | select fixed in draft | 39 |  | 9/11 | 150 | 767 |  |
| 48 | discard unsaved filter draft | 40 |  | 11/13 | 93 | 768 |  |
| 49 | verify fixed was not applied | 37 |  | 23/25 | 150 | 772 | 1 errors |
| 50 | close verified filter draft | 37 |  | 12/14 | 117 | 771 |  |
| 51 | start save from rates | 58 | +3 | 16/16 | 32 | 768 |  |
| 52 | open unsaved rate | 51 |  | 94/128 | 81 | 786 | 2 errors |
| 53 | save a rate | 41 |  | 8/16 | 61 | 784 | 1 errors |
| 54 | leave saved product | 36 |  | 15/23 | 77 | 783 |  |
| 55 | restart with a saved rate | 7230 |  | 348/459 | 89 | 350 | 3 errors; start 6509ms; boot js-start 1237903, layout-mounted 1238510, hydrated 1239042, cache-read 1240776, core-ready 1241576, rows-prepared 1241740, search-index-idle 1241740, detail-filters-idle 1241740, leading-requested 1241740, last-pricing 1241740, splash-hide 1241742, manifest 1244674, resolved 1245515, leading-scoped 1248719, leading-page 1248719, pricing-ready 1252387, last-rows 1252387, rates-ready 1252694, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7395, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 195, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 28 |
| 56 | verify saved rate after restart | 44 |  | 23/34 | 93 | 432 |  |
| 57 | open product from saved rates | 40 |  |  |  | 435 |  |
| 58 | remove saved rate | 44 |  | 49/78 | 81 | 475 |  |
| 59 | leave removed product | 2262 |  | 8/11 | 69 | 459 |  |
| 60 | follow browse rates recovery | 38 |  | 17/27 | 69 | 462 |  |
| 61 | start compare from rates | 2318 | +2257 | 2/2 | 32 | 478 |  |
| 62 | enter selection mode | 36 |  | 8/14 | 57 | 492 |  |
| 63 | select first comparison rate | 40 |  | 11/15 | 57 | 479 |  |
| 64 | select second comparison rate | 37 |  | 11/17 | 57 | 483 |  |
| 65 | open two-rate comparison | 41 |  | 19/30 | 150 | 494 |  |
| 66 | return from two-rate comparison | 37 |  | 21/28 | 113 | 491 |  |
| 67 | open savings profile | 42 | -103 | 19/31 | 65 | 490 |  |
| 68 | open savings features | 42 | -3 | 19/19 | 250 | 488 |  |
| 69 | require Card access | 37 | -21 | 11/15 | 93 | 539 |  |
| 70 | require PayID | 43 | -9 |  |  | 527 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 45 | -9 | 13/16 | 101 | 525 |  |
| 72 | clear audit requirements | 13 | -39 | 47/55 | 97 | 542 | not found: {"contains":"Clear all saved requirements"} |
| 73 | cold start | 8940 | -5841 | 23/29 | 400 | 278 | 1 errors; start 4239ms |
| 74 | /browse | 2313 | +2278 | 6/7 | 150 | 349 | boot js-start 1453247, layout-mounted 1453434, hydrated 1453529, cache-read 1454894, core-ready 1455713, pricing-wait-suitability 1455829, search-index-idle 1455829, splash-hide 1455831, manifest 1457821, resolved 1458113, details-cache-read 1460383, suitability-built 1460466, rows-prepared 1460490, detail-filters-idle 1460490, last-pricing 1460490, post-refresh-wait 1460767, pricing-ready 1468810, last-rows 1468810, rates-ready 1469430, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 190, pricing-scope-ms 8149, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 219, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 95 |
| 75 | /watchlist | 47 | +17 | 4/4 | 40 | 388 |  |
| 76 | /market | 61 | +30 |  |  | 391 |  |
| 77 | /tools | 45 | +18 |  |  | 385 |  |
| 78 | /trends | 5194 | +5167 | 33/43 | 109 | 434 |  |
| 79 | /search | 62 | +33 |  |  | 439 |  |
| 80 | /banks | 232 | +169 | 58/76 | 113 | 467 |  |
| 81 | /bank-rates | 42 | +10 | 16/27 | 101 | 467 |  |
| 82 | /categories | 48 | +15 | 35/47 | 93 | 491 |  |
| 83 | /catalogue | 55 | +21 | 31/40 | 97 | 503 |  |
| 84 | /compare | 64 | +7 | 12/16 | 101 | 477 |  |
| 85 | /matches | 46 | +9 | 34/45 | 85 | 493 |  |
| 86 | /calculator | 48 | +8 | 18/24 | 81 | 483 |  |
| 87 | /projections | 53 | +16 | 23/36 | 97 | 484 |  |
| 88 | /profile | 49 | +15 | 16/24 | 61 | 485 |  |
| 89 | /research | 50 | +17 | 19/28 | 69 | 489 |  |
| 90 | /rba | 44 | +6 | 15/25 | 101 | 501 |  |
| 91 | /rba-response | 51 | +20 | 19/30 | 93 | 505 |  |
| 92 | /settings | 43 | +13 | 17/25 | 85 | 509 |  |
| 93 | /about | 48 | +15 | 12/23 | 73 | 509 |  |
| 94 | /terms | 55 | +21 | 15/22 | 69 | 510 |  |
| 95 | /privacy | 49 | +14 |  |  | 510 |  |
| 96 | /third-party-notices | 42 | +6 | 12/22 | 73 | 514 |  |
| 97 | /node | 45 | +13 | 33/47 | 93 | 538 |  |
| 98 | /passthrough | 48 | +6 | 39/51 | 89 | 514 |  |
| 99 | /calculation-receipt | 43 | +13 | 15/24 | 69 | 510 |  |
| 100 | /rate-receipt | 43 | +6 | 6/10 | 61 | 511 |  |
| 101 | warm resume | 490 | +252 | 3/4 | 57 | 510 |  |
| 102 | cold relaunch | 8822 | -6338 | 20/23 | 300 | 267 | 3 errors; start 4508ms |
| 103 | about | 50 | 0 | 10/20 | 300 | 266 |  |
| 104 | audit screen | 37 | +8 | 161/279 | 65 | 381 |  |
| 105 | audit 0 min | 0 | 0 | 6/7 | 250 | 390 |  |
| 106 | audit 1 min | 0 | 0 | 444/509 | 113 | 648 | 80 errors |
| 107 | audit 2 min | 0 | 0 | 737/857 | 109 | 887 | 80 errors |
| 108 | audit 3 min | 0 |  | 433/476 | 101 | 856 | 80 errors |
| 109 | audit 4 min | 0 | 0 | 157/183 | 109 | 872 | 76 errors |
| 110 | audit 6 min | 0 |  | 680/786 | 101 | 915 | 80 errors |
| 111 | audit 7 min | 0 | 0 | 870/981 | 105 | 1006 | 80 errors |
| 112 | audit 9 min | 0 | 0 | 524/583 | 113 | 941 | 80 errors |
| 113 | audit 10 min | 0 | 0 | 191/202 | 93 | 981 | 80 errors |
| 114 | audit 11 min | 0 | 0 | 397/435 | 113 | 980 | 80 errors |
| 115 | audit 13 min | 0 | 0 | 623/730 | 105 | 1024 | 80 errors |
| 116 | audit 15 min | 0 |  | 812/923 | 101 | 1119 | 80 errors |
| 117 | audit 16 min | 0 | 0 | 587/663 | 113 | 1026 | 80 errors |
| 118 | audit 17 min | 0 | 0 | 208/239 | 44 | 1049 |  |
| 119 | audit 19 min | 0 |  | 28/35 | 77 | 1128 |  |
| 120 | audit finished | 0 | 0 | 78/140 | 69 | 1128 |  |
| 121 | audit result 1 | 0 | 0 |  |  | 1125 |  |
| 122 | audit result 2 | 0 | 0 |  |  | 1128 |  |
| 123 | audit result 3 | 0 | 0 |  |  | 1126 |  |
| 124 | audit result 4 | 0 | 0 |  |  | 1126 |  |
| 125 | audit result 5 | 0 | 0 |  |  | 1129 |  |
| 126 | audit result 6 | 0 | 0 |  |  | 1127 |  |
| 127 | audit result 7 | 0 | 0 |  |  | 1130 |  |
| 128 | audit result 8 | 0 | 0 |  |  | 1128 |  |
| 129 | audit result 9 | 0 | 0 |  |  | 1130 |  |
| 130 | audit result 10 | 0 | 0 |  |  | 1131 |  |
| 131 | audit result 11 | 0 | 0 |  |  | 1129 |  |
| 132 | audit result 12 | 0 | 0 |  |  | 1132 |  |
| 133 | about for debug log | 3299 | -64 | 19/30 | 101 | 1148 |  |
| 134 | debug log screen | 22 | +22 | 110/212 | 61 | 992 |  |
| 135 | debug log uploaded | 0 | 0 | 24/32 | 93 | 1220 |  |

## Errors

### 1 open app
```
12-05 00:21:33.446 E/australianrates(14117): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 00:29:28.325 E/FrameTracker(14117): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 00:30:31.785 E/FrameTracker(14117): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 00:30:43.981 E/FrameTracker(14117): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 00:30:45.384 E/ImeBackDispatcher(14117): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 62846599
```

### 53 save a rate
```
12-05 00:30:55.917 E/FrameTracker(14117): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 00:31:07.533 E/australianrates(20648): Not starting debugger since process cannot load the jdwp agent.
12-05 00:31:13.889 E/SurfaceSyncGroup(20648): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:31:13.900 E/SurfaceSyncGroup(20648): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 73 cold start
```
12-05 00:34:43.506 E/australianrates(23078): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-05 00:38:34.452 E/australianrates(26290): Not starting debugger since process cannot load the jdwp agent.
12-05 00:38:38.740 E/SurfaceSyncGroup(26290): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:38:38.746 E/SurfaceSyncGroup(26290): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 106 audit 1 min
```
12-05 00:40:03.314 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9214.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":93.8,"liveStage:revision:verified:ms":53.7,"liveStage:Core asset:downloaded:ms":369.9,"liveStage:Core asset:hash-verified:ms":9.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":168.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":289.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":646.2,"liveStage:Details asset:downloaded:ms":1507.6,"liveStage:Details asset:hash-verified:ms":32.8,"liveStage:Details asset:native-inflated-and…
12-05 00:40:03.316 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:40:03.316 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:40:03.316 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:40:03.316 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:40:03.316 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:40:03.316 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:40:03.316 E/unknown:ReactNative(26290): _next@1:595361
```

### 107 audit 2 min
```
12-05 00:40:56.345 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"journey-product-cold","label":"Product details (cold)","kind":"journey","status":"fail","durationMs":6336.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":4933.8,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"product","journeyLabel":"Product details","iteration":"cold","expectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedSurface":"product.details","navigationKind":"stack","forwardMs":4933.8,"firstReadyFrameObserved":true,"firstReadyFrameMs":3149.247754999902,"backgroundSettleMs":553.1,"destinationReadinessMs":3149.2,"backgroundTasks":"Bank response analysis","…
12-05 00:40:56.359 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:40:56.359 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:40:56.359 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:40:56.359 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:40:56.359 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:40:56.359 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:40:56.359 E/unknown:ReactNative(26290): _next@1:595361
```

### 108 audit 3 min
```
12-05 00:42:18.692 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6609.3,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-30","actionMs":0.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-05 00:42:18.694 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:42:18.694 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:42:18.694 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:42:18.694 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:42:18.694 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:42:18.694 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:42:18.694 E/unknown:ReactNative(26290): _next@1:595361
```

### 109 audit 4 min
```
12-05 00:43:47.657 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-first-pass.route.bank-rates.bank-rates.open","label":"route.bank-rates: bank-rates.open (first-pass)","kind":"journey","status":"fail","durationMs":1594.6,"metrics":{"journeyId":"route.bank-rates.bank-rates.open","journeyLabel":"route.bank-rates: bank-rates.open","iteration":"cold","passId":"first-pass","scenarioId":"route.bank-rates","semanticActionId":"bank-rates.open","depth":0,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":98.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":835.7,"forwardWorkMs":835.7,"navigationCommitMs":0.1,"firstReadyFrameMs":835.7,"firstReadyFrame…
12-05 00:43:47.659 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:43:47.659 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:43:47.659 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:43:47.659 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:43:47.659 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:43:47.659 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:43:47.659 E/unknown:ReactNative(26290): _next@1:595361
```

### 110 audit 6 min
```
12-05 00:44:05.964 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-first-pass.route.product.product.open","label":"route.product: product.open (first-pass)","kind":"journey","status":"fail","durationMs":6671,"metrics":{"journeyId":"route.product.product.open","journeyLabel":"route.product: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":2194.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validatio…
12-05 00:44:05.966 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:44:05.966 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:44:05.966 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:44:05.966 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:44:05.966 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:44:05.966 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:44:05.966 E/unknown:ReactNative(26290): _next@1:595361
```

### 111 audit 7 min
```
12-05 00:45:48.192 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1578.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore"…
12-05 00:45:48.194 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:45:48.194 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:45:48.194 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:45:48.194 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:45:48.194 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:45:48.194 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:45:48.194 E/unknown:ReactNative(26290): _next@1:595361
```

### 112 audit 9 min
```
12-05 00:47:50.510 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":10020.1,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":108.3,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,…
12-05 00:47:50.512 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:47:50.512 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:47:50.512 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:47:50.512 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:47:50.512 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:47:50.512 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:47:50.512 E/unknown:ReactNative(26290): _next@1:595361
```

### 113 audit 10 min
```
12-05 00:49:14.336 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":6662.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":0.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-05 00:49:14.338 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:49:14.338 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:49:14.338 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:49:14.338 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:49:14.338 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:49:14.338 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:49:14.338 E/unknown:ReactNative(26290): _next@1:595361
```

### 114 audit 11 min
```
12-05 00:49:59.402 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":1342.7,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-28","actionMs":484.6,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"val…
12-05 00:49:59.404 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:49:59.404 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:49:59.404 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:49:59.404 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:49:59.404 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:49:59.404 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:49:59.404 E/unknown:ReactNative(26290): _next@1:595361
```

### 115 audit 13 min
```
12-05 00:51:12.758 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":2763.8,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":15,"actionRevisionAfter":16,"actionMs":851,"preActionWaitMs":1.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"…
12-05 00:51:12.760 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:51:12.760 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:51:12.760 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:51:12.760 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:51:12.760 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:51:12.760 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:51:12.760 E/unknown:ReactNative(26290): _next@1:595361
```

### 116 audit 15 min
```
12-05 00:52:45.233 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1531.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionR…
12-05 00:52:45.235 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:52:45.235 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:52:45.235 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:52:45.235 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:52:45.235 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:52:45.235 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:52:45.235 E/unknown:ReactNative(26290): _next@1:595361
```

### 117 audit 16 min
```
12-05 00:54:45.585 E/ReactNativeJS(26290): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9oqqy1-4e2f13dca8f90836","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":10044.6,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":99.4,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetour…
12-05 00:54:45.586 E/unknown:ReactNative(26290): ?anon_0_@1:3763237
12-05 00:54:45.586 E/unknown:ReactNative(26290): ?anon_0_@1:3769137
12-05 00:54:45.586 E/unknown:ReactNative(26290): SyntheticError@1:163508
12-05 00:54:45.586 E/unknown:ReactNative(26290): Wrapper@1:164023
12-05 00:54:45.586 E/unknown:ReactNative(26290): _callSuper@1:148896
12-05 00:54:45.586 E/unknown:ReactNative(26290): _construct@1:164371
12-05 00:54:45.586 E/unknown:ReactNative(26290): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: none measured
Direct bank CDR product checks: register brand unresolved 56, read 284
CDR values within rate type and published term: value present 4120, unmatched scope 3, value absent 4, source unit unverified 2
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

