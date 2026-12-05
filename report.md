# App explorer: 1.0.479 (535)

**Real-use session FAIL vs 1.0.477: 2 broken, 7 friction, 11 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.8 s after "start search from rates"
- Friction: No reaction for at least 5.0 s after "start filter rollback"
- Friction: No reaction for at least 4.8 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open product from saved rates"
- Friction: No reaction for at least 4.7 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "clear audit requirements"
- Slower: Dropped frames 69% to 84% on "scroll rates 2"
- Slower: Dropped frames 57% to 89% on "scroll product fees"
- Slower: Dropped frames 67% to 82% on "scroll product eligibility"
- Slower: Dropped frames 65% to 83% on "scroll product sources"
- Slower: Dropped frames 59% to 78% on "return to rates"
- Slower: Dropped frames 60% to 83% on "verify term deposit rates"
- Slower: Dropped frames 70% to 85% on "inspect term deposit quote"
- Slower: Dropped frames 44% to 68% on "restore home loans"
- Slower: Dropped frames 48% to 71% on "open savings search"
- Slower: "search Macquarie" content 7.0 s to 11.0 s
- Slower: Dropped frames 63% to 79% on "open two-rate comparison"

**Initial Rates readiness:** 51.6 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 134 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 21
Baseline 1.0.477
**Audit live: outcome failed | 1074 s | audit log 886070 bytes (audit-log.txt) https://paste.c-net.org/cb2b3629-1b12-660a-e1ab-74dbd5213e31 | debug log 5728795 bytes read from host https://paste.c-net.org/43770b9b-e676-9252-fed1-b10b5b169cf8**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3539 | +490 | 846/1036 | 97 | 502 | 1 errors; start 3326ms |
| 2 | scroll rates 1 | 816 | +107 | 32/42 | 105 | 586 | boot js-start 759260, layout-mounted 759771, cache-read 759923, hydrated 760211, splash-hide 760211, manifest 761441, resolved 762021, core-fetched 770371, core-saved 772180, pricing-wait-suitability 772853, search-index-idle 772854, details-start 773389, details-fetched 786044, rows-prepared 793238, detail-filters-idle 793238, leading-requested 793238, last-pricing 793238, suitability-built 794862, post-refresh-wait 795732, leading-scoped 800820, leading-page 800820, pricing-ready 810478, last-rows 810478, rates-ready 810830, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 227, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15930, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 219, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 46 |
| 3 | scroll rates 2 | 895 | +102 | 37/44 | 89 | 674 |  |
| 4 | scroll rates back | 707 | +6 |  |  | 551 |  |
| 5 | open product | 52 | +12 | 39/48 | 117 | 622 |  |
| 6 | scroll product | 724 | -48 | 17/23 | 69 | 688 |  |
| 7 | expand visible fees | 20 | -4478 | 9/14 | 81 | 685 |  |
| 8 | expand product facts | 19 | -17 | 218/287 | 93 | 717 |  |
| 9 | scroll product fees | 833 | +45 | 25/28 | 89 | 669 |  |
| 10 | scroll product eligibility | 853 | +74 | 23/28 | 97 | 690 |  |
| 11 | expand eligibility | 21 | +7 | 199/256 | 97 | 687 |  |
| 12 | expand constraints | 53 | +14 | 8/13 | 81 | 673 |  |
| 13 | scroll product sources | 886 | +119 | 25/30 | 109 | 672 |  |
| 14 | back to rates | 52 | +14 | 17/23 | 81 | 672 |  |
| 15 | open lenders | 54 | +7 | 19/21 | 300 | 678 |  |
| 16 | scroll lenders | 894 | -23 | 20/21 | 150 | 676 |  |
| 17 | back from lenders | 51 | +15 | 6/8 | 200 | 677 |  |
| 18 | switch to savings and see a priced account | 56 | +14 | 45/60 | 113 | 689 |  |
| 19 | switch to term deposits and see a priced offer | 54 | -1 | 73/96 | 97 | 697 |  |
| 20 | switch to home loans | 72 | +29 | 18/27 | 73 | 713 |  |
| 21 | open filters | 87 | +49 | 21/25 | 150 | 708 |  |
| 22 | close filters | 56 | +17 | 8/9 | 150 | 706 |  |
| 23 | open market | 83 | +42 | 23/31 | 73 | 708 |  |
| 24 | open rba | 2892 | +231 | 84/94 | 73 | 724 |  |
| 25 | scroll rba | 827 | +55 | 34/48 | 93 | 717 |  |
| 26 | back from rba | 52 | +12 | 12/18 | 73 | 718 |  |
| 27 | scroll market | 787 | +73 | 16/23 | 77 | 717 |  |
| 28 | open saved | 54 | +20 | 18/27 | 113 | 744 |  |
| 29 | return to rates | 108 | +69 | 25/32 | 89 | 727 |  |
| 30 | verify Income Plus rate history | 98 | +40 | 23/33 | 89 | 745 |  |
| 31 | start category switch | 70 | +30 | 13/21 | 73 | 748 |  |
| 32 | open term deposits | 75 | +34 | 14/23 | 77 | 756 |  |
| 33 | verify term deposit rates | 799 | +35 | 38/46 | 97 | 756 |  |
| 34 | inspect term deposit quote | 71 | +33 | 260/306 | 97 | 832 |  |
| 35 | return from term deposit quote | 203 | -15 | 55/66 | 89 | 812 |  |
| 36 | restore home loans | 57 | +17 | 15/22 | 81 | 775 |  |
| 37 | start search from rates | 61 | +11 |  |  | 773 |  |
| 38 | open savings search | 70 | +35 | 17/24 | 97 | 785 |  |
| 39 | inspect savings quote | 57 | +14 | 39/50 | 101 | 818 |  |
| 40 | return from savings quote | 54 | -120 | 17/22 | 69 | 786 |  |
| 41 | search Macquarie | 3681 | +1423 | 120/134 | 150 | 804 | 1 errors |
| 42 | verify Macquarie result | 46 | +29 | 11/17 | 16 | 797 |  |
| 43 | clear query and restore results | 68 | +29 | 44/51 | 150 | 810 |  |
| 44 | return from savings search | 80 | +43 | 30/39 | 93 | 823 |  |
| 45 | start filter rollback | 95 | +53 | 12/17 | 32 | 814 |  |
| 46 | open mortgage filter draft | 57 | +18 | 24/26 | 150 | 822 |  |
| 47 | select fixed in draft | 81 | +42 | 11/13 | 117 | 823 |  |
| 48 | discard unsaved filter draft | 52 | +12 | 12/13 | 113 | 825 |  |
| 49 | verify fixed was not applied | 57 | +20 | 23/25 | 150 | 832 | 1 errors |
| 50 | close verified filter draft | 55 | +18 | 11/13 | 101 | 833 |  |
| 51 | start save from rates | 102 | +44 | 11/16 | 25 | 832 | 1 errors |
| 52 | open unsaved rate | 54 | +3 | 150/177 | 101 | 894 | 1 errors |
| 53 | save a rate | 67 | +26 | 10/14 | 65 | 866 | 1 errors |
| 54 | leave saved product | 62 | +26 | 16/21 | 81 | 867 |  |
| 55 | restart with a saved rate | 21632 | +14402 | 318/392 | 97 | 348 | 3 errors; start 6747ms; boot js-start 1436764, layout-mounted 1437595, hydrated 1437894, cache-read 1439378, core-ready 1440229, rows-prepared 1440399, search-index-idle 1440399, detail-filters-idle 1440399, leading-requested 1440399, last-pricing 1440399, splash-hide 1440400, manifest 1442959, resolved 1443936, leading-scoped 1445666, leading-page 1445666, pricing-ready 1446542, last-rows 1446542, rates-ready 1450972, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 88, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 6374, filter-runs 3, filter-rows 50434, filter-yields 15, filter-cancels 1, filter-ms 1244, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 58 |
| 56 | verify saved rate after restart | 65 | +21 | 29/39 | 101 | 430 |  |
| 57 | open product from saved rates | 50 | +10 |  |  | 423 |  |
| 58 | remove saved rate | 64 | +20 | 47/64 | 97 | 470 |  |
| 59 | leave removed product | 2444 | +182 | 6/9 | 89 | 466 |  |
| 60 | follow browse rates recovery | 55 | +17 | 17/26 | 85 | 463 |  |
| 61 | start compare from rates | 2410 | +92 | 2/2 | 32 | 474 |  |
| 62 | enter selection mode | 68 | +32 | 10/13 | 69 | 487 |  |
| 63 | select first comparison rate | 54 | +14 | 10/13 | 97 | 477 |  |
| 64 | select second comparison rate | 53 | +16 | 10/13 | 85 | 478 |  |
| 65 | open two-rate comparison | 57 | +16 | 23/29 | 150 | 489 |  |
| 66 | return from two-rate comparison | 55 | +18 | 18/25 | 121 | 487 |  |
| 67 | open savings profile | 60 | +18 | 18/26 | 97 | 486 |  |
| 68 | open savings features | 76 | +34 | 19/23 | 350 | 484 |  |
| 69 | require Card access | 70 | +33 | 12/13 | 89 | 533 |  |
| 70 | require PayID | 56 | +13 |  |  | 522 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 74 | +29 | 12/15 | 117 | 516 |  |
| 72 | clear audit requirements | 22 | +9 | 44/52 | 121 | 523 | not found: {"contains":"Clear all saved requirements"} |
| 73 | cold start | 9709 | +769 | 16/20 | 1100 | 269 | 3 errors; start 4965ms |
| 74 | /browse | 2414 | +101 | 8/8 | 150 | 348 | boot js-start 1664239, layout-mounted 1664469, hydrated 1664604, cache-read 1666014, core-ready 1666820, pricing-wait-suitability 1666956, search-index-idle 1666956, splash-hide 1666957, manifest 1669299, resolved 1669686, details-cache-read 1672264, suitability-built 1672355, rows-prepared 1672379, detail-filters-idle 1672379, last-pricing 1672379, post-refresh-wait 1672607, pricing-ready 1681007, last-rows 1681007, rates-ready 1681666, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 199, pricing-scope-ms 8403, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 234, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 47 |
| 75 | /watchlist | 74 | +27 | 4/4 | 53 | 385 |  |
| 76 | /market | 59 | -2 |  |  | 389 |  |
| 77 | /tools | 60 | +15 |  |  | 390 |  |
| 78 | /trends | 4529 | -665 | 31/39 | 101 | 430 |  |
| 79 | /search | 65 | +3 |  |  | 429 |  |
| 80 | /banks | 76 | -156 | 53/61 | 133 | 464 |  |
| 81 | /bank-rates | 53 | +11 | 20/26 | 101 | 460 |  |
| 82 | /categories | 58 | +10 | 32/41 | 93 | 488 |  |
| 83 | /catalogue | 76 | +21 | 32/38 | 129 | 498 |  |
| 84 | /compare | 58 | -6 | 13/14 | 129 | 471 |  |
| 85 | /matches | 62 | +16 | 36/46 | 101 | 496 |  |
| 86 | /calculator | 61 | +13 | 17/21 | 73 | 481 |  |
| 87 | /projections | 59 | +6 | 28/37 | 101 | 481 |  |
| 88 | /profile | 65 | +16 | 16/26 | 93 | 482 |  |
| 89 | /research | 63 | +13 | 18/24 | 77 | 486 |  |
| 90 | /rba | 61 | +17 | 17/23 | 101 | 498 |  |
| 91 | /rba-response | 63 | +12 | 28/37 | 69 | 503 |  |
| 92 | /settings | 63 | +20 | 19/25 | 73 | 507 |  |
| 93 | /about | 56 | +8 | 14/22 | 89 | 507 |  |
| 94 | /terms | 50 | -5 | 16/23 | 69 | 508 |  |
| 95 | /privacy | 62 | +13 |  |  | 507 |  |
| 96 | /third-party-notices | 55 | +13 | 18/26 | 77 | 511 |  |
| 97 | /node | 64 | +19 | 36/42 | 117 | 541 |  |
| 98 | /passthrough | 67 | +19 | 36/44 | 109 | 517 |  |
| 99 | /calculation-receipt | 53 | +10 | 18/23 | 85 | 512 |  |
| 100 | /rate-receipt | 60 | +17 | 8/9 | 73 | 514 |  |
| 101 | warm resume | 488 | -2 | 3/3 | 57 | 513 |  |
| 102 | cold relaunch | 9385 | +563 | 16/21 | 200 | 287 | 3 errors; start 4869ms |
| 103 | about | 57 | +7 | 13/19 | 300 | 265 |  |
| 104 | audit screen | 53 | +16 | 137/205 | 69 | 390 |  |
| 105 | audit 0 min | 0 | 0 | 6/6 | 200 | 399 |  |
| 106 | audit 1 min | 0 | 0 | 983/1085 | 125 | 763 | 80 errors |
| 107 | audit 2 min | 0 | 0 | 258/276 | 125 | 824 | 80 errors |
| 108 | audit 4 min | 0 | 0 | 796/861 | 133 | 867 | 80 errors |
| 109 | audit 5 min | 0 |  | 232/252 | 117 | 864 | 80 errors |
| 110 | audit 6 min | 0 | 0 | 473/532 | 121 | 991 | 80 errors |
| 111 | audit 7 min | 0 | 0 | 604/654 | 133 | 977 | 80 errors |
| 112 | audit 9 min | 0 | 0 | 201/213 | 125 | 920 | 80 errors |
| 113 | audit 10 min | 0 | 0 | 994/1083 | 121 | 1004 | 80 errors |
| 114 | audit 11 min | 0 | 0 | 146/166 | 117 | 1021 | 80 errors |
| 115 | audit 12 min | 0 |  | 643/697 | 129 | 1125 | 80 errors |
| 116 | audit 14 min | 0 |  | 272/289 | 133 | 993 | 80 errors |
| 117 | audit 16 min | 0 | 0 | 549/619 | 121 | 1043 | 80 errors |
| 118 | audit 17 min | 0 | 0 | 55/63 | 97 | 1053 |  |
| 119 | audit finished | 0 | 0 | 114/157 | 85 | 1150 |  |
| 120 | audit result 1 | 0 | 0 |  |  | 1002 |  |
| 121 | audit result 2 | 0 | 0 |  |  | 984 |  |
| 122 | audit result 3 | 0 | 0 |  |  | 984 |  |
| 123 | audit result 4 | 0 | 0 |  |  | 987 |  |
| 124 | audit result 5 | 0 | 0 |  |  | 985 |  |
| 125 | audit result 6 | 0 | 0 |  |  | 985 |  |
| 126 | audit result 7 | 0 | 0 |  |  | 987 |  |
| 127 | audit result 8 | 0 | 0 |  |  | 985 |  |
| 128 | audit result 9 | 0 | 0 |  |  | 985 |  |
| 129 | audit result 10 | 0 | 0 |  |  | 988 |  |
| 130 | audit result 11 | 0 | 0 |  |  | 986 |  |
| 131 | audit result 12 | 0 | 0 |  |  | 986 |  |
| 132 | about for debug log | 3486 | +187 | 23/33 | 69 | 999 |  |
| 133 | debug log screen | 22 | 0 | 124/196 | 73 | 994 |  |
| 134 | debug log uploaded | 0 | 0 | 26/31 | 133 | 1124 |  |

## Errors

### 1 open app
```
12-05 02:06:24.950 E/australianrates(14317): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 02:15:47.898 E/FrameTracker(14317): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 02:17:02.811 E/FrameTracker(14317): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 02:17:16.198 E/FrameTracker(14317): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 02:17:18.726 E/ImeBackDispatcher(14317): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 184171690
```

### 53 save a rate
```
12-05 02:17:29.290 E/FrameTracker(14317): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 02:17:43.182 E/australianrates(21410): Not starting debugger since process cannot load the jdwp agent.
12-05 02:17:49.256 E/SurfaceSyncGroup(21410): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 02:17:49.264 E/SurfaceSyncGroup(21410): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 73 cold start
```
12-05 02:21:31.353 E/australianrates(23864): Not starting debugger since process cannot load the jdwp agent.
12-05 02:21:35.818 E/SurfaceSyncGroup(23864): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 02:21:35.818 E/SurfaceSyncGroup(23864): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 102 cold relaunch
```
12-05 02:25:35.502 E/australianrates(27058): Not starting debugger since process cannot load the jdwp agent.
12-05 02:25:39.935 E/SurfaceSyncGroup(27058): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 02:25:39.936 E/SurfaceSyncGroup(27058): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 106 audit 1 min
```
12-05 02:27:01.303 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9616.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":255,"liveStage:revision:verified:ms":33.6,"liveStage:Core asset:downloaded:ms":358.7,"liveStage:Core asset:hash-verified:ms":7.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":241.5,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":286.3,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":717.7,"liveStage:Details asset:downloaded:ms":1335.5,"liveStage:Details asset:hash-verified:ms":45.2,"liveStage:Details asset:native-inflated-and-text…
12-05 02:27:01.306 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:27:01.306 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:27:01.306 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:27:01.306 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:27:01.306 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:27:01.306 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:27:01.306 E/unknown:ReactNative(27058): _next@1:595361
```

### 107 audit 2 min
```
12-05 02:28:48.000 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"journey-compare-warm","label":"Product comparison (warm)","kind":"journey","status":"fail","durationMs":2042.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1119.9,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"compare","journeyLabel":"Product comparison","iteration":"warm","expectedPath":"/compare","expectedSurface":"compare.table","navigationKind":"stack","forwardMs":1119.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":736.1334150000475,"backgroundSettleMs":617.8,"destinationReadinessMs":736.1,"backMs":78,"firstBackMs":78,"firstBackDestination":"/performance-audit","originReadinessMs":43.9,"backDestination":"/performance-audit","backChangedPath":true…
12-05 02:28:48.002 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:28:48.002 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:28:48.002 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:28:48.002 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:28:48.002 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:28:48.002 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:28:48.002 E/unknown:ReactNative(27058): _next@1:595361
```

### 108 audit 4 min
```
12-05 02:29:43.074 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10054,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":460.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":672.2,"firstReadyFrameObserved":false,"readinessMs":8917.2,"backgroundSettleMs":0,"backgroundUnsettled":true,"s…
12-05 02:29:43.077 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:29:43.077 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:29:43.077 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:29:43.077 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:29:43.077 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:29:43.077 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:29:43.077 E/unknown:ReactNative(27058): _next@1:595361
```

### 109 audit 5 min
```
12-05 02:31:28.975 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-first-pass.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1900.9,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CMaster_Club_Account%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMaster%20Club%20Account","expectedPath":"/product/Police%20Credit%20Union%20Ltd%7CMaster_Club_Account%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMaster%20Club%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":471.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-05 02:31:28.978 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:31:28.978 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:31:28.978 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:31:28.978 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:31:28.978 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:31:28.978 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:31:28.978 E/unknown:ReactNative(27058): _next@1:595361
```

### 110 audit 6 min
```
12-05 02:32:01.045 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1653.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/First%20Option%20Bank%7CSIMPLE_HOME_LOAN%7CRESIDENTIAL_MORTGAGES%7CSIMPLE%20HOME%20LOAN","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"re…
12-05 02:32:01.047 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:32:01.047 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:32:01.047 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:32:01.047 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:32:01.047 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:32:01.047 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:32:01.047 E/unknown:ReactNative(27058): _next@1:595361
```

### 111 audit 7 min
```
12-05 02:33:15.065 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-first-pass.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":8031.5,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":f…
12-05 02:33:15.068 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:33:15.068 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:33:15.068 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:33:15.068 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:33:15.068 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:33:15.068 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:33:15.068 E/unknown:ReactNative(27058): _next@1:595361
```

### 112 audit 9 min
```
12-05 02:34:53.882 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-first-pass.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (first-pass)","kind":"journey","status":"fail","durationMs":2052.5,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":275.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1095.2,"forwardWorkMs":1095.2,"navigationCommitMs":0.1,"firstReadyFrame…
12-05 02:34:53.897 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:34:53.897 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:34:53.897 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:34:53.897 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:34:53.897 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:34:53.897 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:34:53.897 E/unknown:ReactNative(27058): _next@1:595361
```

### 113 audit 10 min
```
12-05 02:35:29.185 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-repeat.route.rates.search.filters.apply","label":"route.rates: search.filters.apply (repeat)","kind":"journey","status":"fail","durationMs":1666.3,"metrics":{"journeyId":"route.rates.search.filters.apply","journeyLabel":"route.rates: search.filters.apply","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.apply","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":28,"actionRevisionAfter":29,"renderRevisionBefore":"state-27","renderRevisionAfter":"state-34","actionMs":273.7,"preActionWaitMs":1.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks…
12-05 02:35:29.187 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:35:29.187 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:35:29.187 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:35:29.187 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:35:29.187 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:35:29.187 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:35:29.187 E/unknown:ReactNative(27058): _next@1:595361
```

### 114 audit 11 min
```
12-05 02:37:50.414 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":2173.7,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Central%20Murray%20Bank%7CI50-FMD%7CTERM_DEPOSITS%7CFARM%20MANAGEMENT%20DEP","expectedPath":"/product/Central%20Murray%20Bank%7CI50-FMD%7CTERM_DEPOSITS%7CFARM%20MANAGEMENT%20DEP","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":755.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"moda…
12-05 02:37:50.424 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:37:50.424 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:37:50.424 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:37:50.424 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:37:50.424 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:37:50.424 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:37:50.424 E/unknown:ReactNative(27058): _next@1:595361
```

### 115 audit 12 min
```
12-05 02:38:20.224 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1152.7,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":344.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":148.8,"forwardWorkMs":148.8,"navigationCommitMs":0.1,"firstReadyFrameMs":148.7,"firstReadyFrameObs…
12-05 02:38:20.226 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:38:20.226 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:38:20.226 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:38:20.226 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:38:20.226 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:38:20.226 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:38:20.226 E/unknown:ReactNative(27058): _next@1:595361
```

### 116 audit 14 min
```
12-05 02:39:55.658 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-repeat.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (repeat)","kind":"journey","status":"fail","durationMs":886.9,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":210.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs"…
12-05 02:39:55.661 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:39:55.661 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:39:55.661 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:39:55.661 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:39:55.661 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:39:55.661 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:39:55.661 E/unknown:ReactNative(27058): _next@1:595361
```

### 117 audit 16 min
```
12-05 02:40:52.760 E/ReactNativeJS(27058): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9skarx-80538c4c074f9877","check":{"id":"deep-repeat.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (repeat)","kind":"journey","status":"fail","durationMs":10008.7,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":81.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":343.3,"firstReadyFrameObserved":false,"readinessMs":9571.2,"backgroundSe…
12-05 02:40:52.761 E/unknown:ReactNative(27058): ?anon_0_@1:3763237
12-05 02:40:52.761 E/unknown:ReactNative(27058): ?anon_0_@1:3769137
12-05 02:40:52.761 E/unknown:ReactNative(27058): SyntheticError@1:163508
12-05 02:40:52.761 E/unknown:ReactNative(27058): Wrapper@1:164023
12-05 02:40:52.761 E/unknown:ReactNative(27058): _callSuper@1:148896
12-05 02:40:52.761 E/unknown:ReactNative(27058): _construct@1:164371
12-05 02:40:52.761 E/unknown:ReactNative(27058): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 12 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: none measured
Direct bank CDR product checks: register brand unresolved 56, read 286
CDR values within rate type and published term: value present 4125, unmatched scope 3, source unit unverified 2, value absent 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

