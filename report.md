# App explorer: 1.0.496 (552)

**Real-use session FAIL vs 1.0.495: 4 broken, 9 friction, 4 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.9 s after "start search from rates"
- Friction: No reaction for at least 5.9 s after "start filter rollback"
- Friction: No reaction for at least 4.9 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open unsaved rate"
- Friction: No reaction for at least 4.2 s after "select second comparison rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "expand visible fees" content 2.3 s to 7.0 s
- Slower: "start search from rates" reaction from 2.6 s to at least 4.9 s
- Slower: "start filter rollback" reaction from 2.6 s to at least 5.9 s
- Slower: "start save from rates" reaction from 2.1 s to at least 4.9 s

**Initial Rates readiness:** 48.6 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 3 passed, 1 failed, 2 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 128 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 15
Baseline 1.0.495
**Audit live: outcome failed | 735 s | audit log 850821 bytes (audit-log.txt) https://paste.c-net.org/d78dc2b3-e6e5-c8af-c6de-16294b40c527 | debug log 5617674 bytes read from host https://paste.c-net.org/6c39e114-94b6-ef79-7a52-cb89d7d650bc**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 49043 | -3917 | 710/1379 | 69 | 471 | 1 errors; start 2883ms; boot js-start 68269, layout-mounted 69210, cache-read 69333, hydrated 69503, splash-hide 69503, manifest 70657, resolved 71594, core-fetched 76761, core-saved 78089, pricing-wait-suitability 78533, search-index-idle 78533, details-start 78848, details-fetched 91451, rows-prepared 99462, detail-filters-idle 99462, leading-requested 99462, last-pricing 99462, suitability-built 99983, post-refresh-wait 101722, leading-scoped 109170, leading-page 109170, pricing-ready 116506, last-rows 116506, rates-ready 116859, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 148, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15066, filter-runs 2, filter-rows 36482, filter-yields 8, filter-ms 123, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 38 |
| 2 | scroll rates 1 | 723 | -26 | 26/76 | 53 | 557 |  |
| 3 | scroll rates 2 | 760 | -122 | 22/51 | 61 | 540 |  |
| 4 | scroll rates back | 699 | +1 | 4/16 | 32 | 536 |  |
| 5 | open product | 32 | -2 | 12/29 | 48 | 558 |  |
| 6 | scroll product | 752 | -9 | 39/102 | 65 | 648 |  |
| 7 | expand visible fees | 4364 | +4329 | 4/18 | 32 | 651 |  |
| 8 | expand product facts | 27 | -4 | 47/149 | 65 | 648 |  |
| 9 | scroll product fees | 742 | -58 | 20/69 | 61 | 654 |  |
| 10 | scroll product eligibility | 712 | -30 | 16/44 | 53 | 628 |  |
| 11 | expand eligibility | 11 | -2 | 160/380 | 61 | 622 |  |
| 12 | expand constraints | 10 | -2 | 159/376 | 61 | 625 |  |
| 13 | scroll product sources | 757 | -1 | 17/43 | 57 | 615 |  |
| 14 | back to rates | 31 | -17 | 9/27 | 53 | 648 |  |
| 15 | open lenders | 28 | -6 | 19/25 | 150 | 621 |  |
| 16 | scroll lenders | 819 | +18 | 26/29 | 113 | 619 |  |
| 17 | back from lenders | 55 | +19 | 6/7 | 150 | 623 |  |
| 18 | switch to savings and see a priced account | 28 | -3 | 24/58 | 61 | 635 |  |
| 19 | switch to term deposits and see a priced offer | 26 | -7 | 33/74 | 69 | 643 |  |
| 20 | switch to home loans | 27 | -14 | 10/32 | 44 | 670 |  |
| 21 | open filters | 27 | -21 | 22/29 | 133 | 672 |  |
| 22 | close filters | 28 | -15 | 8/10 | 89 | 672 |  |
| 23 | open market | 27 | -8 | 10/36 | 44 | 680 |  |
| 24 | open bank response | 30 | -6 | 15/38 | 53 | 689 |  |
| 25 | back from bank response | 64 | +29 | 10/26 | 48 | 685 |  |
| 26 | open rba | 2356 | -8 | 12/29 | 46 | 709 |  |
| 27 | scroll rba | 751 | +26 | 18/69 | 53 | 702 |  |
| 28 | back from rba | 35 | +1 | 5/23 | 32 | 703 |  |
| 29 | scroll market | 749 | -28 | 19/66 | 48 | 701 |  |
| 30 | open saved | 26 | -10 | 8/21 | 48 | 711 |  |
| 31 | return to rates | 40 | -8 | 13/41 | 46 | 711 |  |
| 32 | verify Income Plus rate history | 32 | -24 | 10/29 | 57 | 742 |  |
| 33 | start category switch | 36 | -10 | 9/29 | 65 | 728 |  |
| 34 | open term deposits | 32 | -5 | 12/33 | 42 | 751 |  |
| 35 | verify term deposit rates | 733 |  | 24/61 | 65 | 762 |  |
| 36 | inspect term deposit quote | 36 |  | 11/33 | 53 | 771 |  |
| 37 | return from term deposit quote | 29 |  | 10/28 | 48 | 773 |  |
| 38 | restore home loans | 31 |  | 9/32 | 40 | 807 |  |
| 39 | start search from rates | 31 | -8 | 2/2 | 16 | 802 |  |
| 40 | open savings search | 29 | -7 | 12/33 | 38 | 811 |  |
| 41 | inspect savings quote | 43 |  | 16/32 | 65 | 754 |  |
| 42 | return from savings quote | 30 |  | 9/27 | 53 | 753 |  |
| 43 | search Macquarie | 1692 |  | 53/70 | 133 | 777 |  |
| 44 | verify Macquarie result | 11 |  | 12/15 | 16 | 757 | 1 errors |
| 45 | clear query and restore results | 29 |  | 31/39 | 97 | 769 |  |
| 46 | return from savings search | 31 |  | 32/41 | 69 | 781 |  |
| 47 | start filter rollback | 35 | +1 | 18/20 | 16 | 778 |  |
| 48 | open mortgage filter draft | 28 | -4 | 21/30 | 129 | 776 |  |
| 49 | select fixed in draft | 27 |  | 10/14 | 101 | 778 |  |
| 50 | discard unsaved filter draft | 24 |  | 11/14 | 105 | 778 |  |
| 51 | verify fixed was not applied | 50 |  | 20/26 | 200 | 783 |  |
| 52 | close verified filter draft | 25 |  | 11/15 | 65 | 782 | 1 errors |
| 53 | start save from rates | 53 | +13 | 16/18 | 16 | 796 | 1 errors |
| 54 | open unsaved rate | 31 |  | 3/4 | 57 | 779 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 48 | +1 | 2/2 | 16 | 782 | 1 errors |
| 56 | enter selection mode | 25 |  | 5/17 | 44 | 791 |  |
| 57 | select first comparison rate | 26 |  | 5/16 | 34 | 784 |  |
| 58 | select second comparison rate | 11 |  |  |  | 786 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 59 | open savings profile | 35 | -26 | 11/26 | 65 | 791 |  |
| 60 | open savings features | 28 | -5 | 17/26 | 150 | 787 |  |
| 61 | require Card access | 27 | -6 | 12/17 | 65 | 803 |  |
| 62 | require PayID | 28 | -5 | 12/16 | 73 | 817 |  |
| 63 | require Unlimited transactions | 31 | -5 | 7/15 | 65 | 783 |  |
| 64 | require Bill payment | 4320 | 0 | 12/16 | 97 | 783 |  |
| 65 | save four savings features | 39 | +12 |  |  | 796 |  |
| 66 | open savings rate kinds | 34 | +3 | 30/44 | 109 | 781 |  |
| 67 | choose ongoing savings | 29 | +3 | 16/23 | 85 | 801 |  |
| 68 | reconcile saved savings matches | 35 | -9 | 20/54 | 65 | 788 |  |
| 69 | narrow saved accounts to an empty search | 3661 | -1036 | 77/96 | 109 | 796 | UI assertion failed: missing ["No matching products"], still visible [] |
| 70 | restore audit profile | 32 | -47 | 34/57 | 38 | 790 |  |
| 71 | clear audit requirements | 31 | +3 | 21/77 | 44 | 775 |  |
| 72 | leave savings profile | 38 | -13983 | 19/43 | 61 | 793 |  |
| 73 | cold start | 12464 | -421 | 29/39 | 150 | 385 | 1 errors; start 2827ms; boot js-start 845852, layout-mounted 846008, hydrated 846008, cache-read 846835, core-ready 847281, rows-prepared 847382, search-index-idle 847382, detail-filters-idle 847382, leading-requested 847382, last-pricing 847382, splash-hide 847383, manifest 848582, leading-scoped 848937, leading-page 848937, resolved 849262, pricing-ready 849558, last-rows 849558, rates-ready 850517, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1410, filter-runs 3, filter-rows 48718, filter-yields 11, filter-cancels 1, filter-ms 327, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 16 |
| 74 | /browse | 39 | -10 |  |  | 441 |  |
| 75 | /watchlist | 2207 | -7 | 3/4 | 57 | 454 |  |
| 76 | /market | 41 | -3 | 12/28 | 42 | 448 |  |
| 77 | /tools | 4291 | -30 | 14/27 | 89 | 473 |  |
| 78 | /trends | 32 | -4 | 17/42 | 61 | 477 |  |
| 79 | /search | 33 | -4 | 25/45 | 93 | 497 |  |
| 80 | /banks | 33 | -1 | 26/46 | 73 | 516 |  |
| 81 | /bank-rates | 33 | -9 | 15/34 | 53 | 508 |  |
| 82 | /categories | 33 | -6 | 27/58 | 65 | 545 |  |
| 83 | /catalogue | 32 | -5 | 22/53 | 73 | 554 |  |
| 84 | /compare | 45 | +2 | 14/20 | 125 | 544 |  |
| 85 | /matches | 29 | -8 | 26/53 | 65 | 516 |  |
| 86 | /calculator | 31 | -7 | 11/29 | 61 | 512 |  |
| 87 | /projections | 29 | -9 | 18/36 | 69 | 536 |  |
| 88 | /profile | 40 | +6 | 11/31 | 48 | 534 |  |
| 89 | /research | 32 | -1 | 16/34 | 53 | 528 |  |
| 90 | /rba | 43 | +6 | 11/30 | 36 | 541 |  |
| 91 | /rba-response | 39 | +2 | 16/41 | 36 | 533 |  |
| 92 | /settings | 37 | +4 | 16/50 | 48 | 554 |  |
| 93 | /about | 33 | -7 | 9/29 | 42 | 553 |  |
| 94 | /terms | 36 | -2 | 11/28 | 61 | 554 |  |
| 95 | /privacy | 33 | -1 | 1/2 | 16 | 559 |  |
| 96 | /third-party-notices | 47 | +12 | 13/29 | 48 | 583 |  |
| 97 | /node | 33 | 0 | 27/48 | 73 | 572 |  |
| 98 | /passthrough | 34 | -1 | 24/52 | 69 | 558 |  |
| 99 | /calculation-receipt | 34 | -3 | 12/29 | 44 | 545 |  |
| 100 | /rate-receipt | 41 | -2 | 7/11 | 48 | 550 |  |
| 101 | warm resume | 780 | -224 | 5/6 | 200 | 550 |  |
| 102 | cold relaunch | 12360 | -241 | 27/32 | 300 | 388 | 1 errors; start 2741ms; boot js-start 1085094, layout-mounted 1085255, hydrated 1085256, cache-read 1086055, core-ready 1086499, rows-prepared 1086583, search-index-idle 1086583, detail-filters-idle 1086583, leading-requested 1086583, last-pricing 1086583, splash-hide 1086584, manifest 1087820, leading-scoped 1088169, leading-page 1088169, resolved 1088581, pricing-ready 1089353, last-rows 1089353, rates-ready 1089555, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1422, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 119, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 18 |
| 103 | about | 48 | +15 |  |  | 444 |  |
| 104 | audit screen | 30 | 0 | 70/257 | 38 | 464 |  |
| 105 | audit 0 min | 0 | 0 | 480/639 | 85 | 848 | 80 errors |
| 106 | audit 2 min | 0 | 0 | 874/1108 | 89 | 931 | 80 errors |
| 107 | audit 3 min | 0 |  | 541/726 | 85 | 943 | 80 errors |
| 108 | audit 5 min | 0 | 0 | 1169/1574 | 85 | 979 | 80 errors |
| 109 | audit 7 min | 0 |  | 660/862 | 89 | 1119 | 80 errors |
| 110 | audit 8 min | 0 | 0 | 563/772 | 81 | 1141 | 80 errors |
| 111 | audit 10 min | 0 |  | 481/641 | 85 | 1025 | 80 errors |
| 112 | audit 11 min | 0 | 0 | 125/175 | 42 | 1045 |  |
| 113 | audit finished | 0 | 0 | 78/257 | 48 | 1102 |  |
| 114 | audit result 1 | 0 | 0 |  |  | 1086 |  |
| 115 | audit result 2 | 0 | 0 |  |  | 1083 |  |
| 116 | audit result 3 | 0 | 0 |  |  | 1087 |  |
| 117 | audit result 4 | 0 | 0 |  |  | 1084 |  |
| 118 | audit result 5 | 0 | 0 |  |  | 1084 |  |
| 119 | audit result 6 | 0 | 0 |  |  | 1086 |  |
| 120 | audit result 7 | 0 | 0 |  |  | 1085 |  |
| 121 | audit result 8 | 0 | 0 |  |  | 1088 |  |
| 122 | audit result 9 | 0 | 0 |  |  | 1086 |  |
| 123 | audit result 10 | 0 | 0 |  |  | 1089 |  |
| 124 | audit result 11 | 0 | 0 |  |  | 1087 |  |
| 125 | audit result 12 | 0 | 0 |  |  | 1087 |  |
| 126 | about for debug log | 72 | +13 | 8/26 | 46 | 1109 |  |
| 127 | debug log screen | 15 | -2 | 53/259 | 34 | 1105 |  |
| 128 | debug log uploaded | 0 | 0 | 23/34 | 73 | 1161 |  |

## Errors

### 1 open app
```
12-05 18:17:27.382 E/australianrates( 5356): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-05 18:25:59.365 E/FrameTracker( 5356): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-05 18:26:58.620 E/FrameTracker( 5356): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-05 18:27:02.124 E/FrameTracker( 5356): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 18:27:09.936 E/FrameTracker( 5356): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 18:27:20.969 E/FrameTracker( 5356): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 73 cold start
```
12-05 18:30:25.854 E/australianrates(16254): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-05 18:34:25.171 E/australianrates(19597): Not starting debugger since process cannot load the jdwp agent.
```

### 105 audit 0 min
```
12-05 18:35:31.759 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5076.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":84.6,"liveStage:revision:verified:ms":46.5,"liveStage:Core asset:downloaded:ms":252.3,"liveStage:Core asset:hash-verified:ms":14.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":119.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":146.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":410.8,"liveStage:Details asset:downloaded:ms":757.1,"liveStage:Details asset:hash-verified:ms":39.9,"liveStage:Details asset:native-inflated-and-t…
12-05 18:35:31.760 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:35:31.760 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:35:31.760 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:35:31.760 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:35:31.760 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:35:31.760 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:35:31.760 E/unknown:ReactNative(19597): _next@1:595553
```

### 106 audit 2 min
```
12-05 18:36:21.217 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":1804.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1062.2,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1062.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":170.35958199994639,"backgroundSettleMs":541.4,"destinationReadinessMs":170.4,"backgroundTasks":"Product details, Search index availability","backMs":34.7,"firstBackMs":34.7,"firstBackDestination":"/performance-audit","ori…
12-05 18:36:21.219 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:36:21.219 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:36:21.219 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:36:21.219 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:36:21.219 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:36:21.219 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:36:21.219 E/unknown:ReactNative(19597): _next@1:595553
```

### 107 audit 3 min
```
12-05 18:38:01.284 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":2581.5,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":145,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1752,"forwardWorkMs":1752,"navigationCommitMs":851.2,"firstReadyFrameMs":900.8,"firstReadyFrameObserv…
12-05 18:38:01.286 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:38:01.286 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:38:01.286 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:38:01.286 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:38:01.286 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:38:01.286 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:38:01.286 E/unknown:ReactNative(19597): _next@1:595553
```

### 108 audit 5 min
```
12-05 18:38:55.745 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":977.9,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-06:6f712f6459ac…:state-11","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":272.5,"preActionWaitMs":0.8,"preActionQuietWindowReus…
12-05 18:38:55.747 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:38:55.747 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:38:55.747 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:38:55.747 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:38:55.747 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:38:55.747 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:38:55.747 E/unknown:ReactNative(19597): _next@1:595553
```

### 109 audit 7 min
```
12-05 18:41:20.079 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":1781.6,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-32","actionMs":73.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-05 18:41:20.080 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:41:20.080 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:41:20.080 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:41:20.080 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:41:20.080 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:41:20.080 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:41:20.080 E/unknown:ReactNative(19597): _next@1:595553
```

### 110 audit 8 min
```
12-05 18:42:50.046 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":937.8,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":179.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":104.4,"forwardWorkMs":104.4,"navigationCommitMs":0,"firstReadyFrameMs":104.4,"firstReadyFrameObserv…
12-05 18:42:50.047 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:42:50.047 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:42:50.047 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:42:50.047 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:42:50.047 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:42:50.047 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:42:50.047 E/unknown:ReactNative(19597): _next@1:595553
```

### 111 audit 10 min
```
12-05 18:44:20.996 E/ReactNativeJS(19597): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxar64iq-f837d18bd38461ac","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":1367.2,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":60.9,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 18:44:20.997 E/unknown:ReactNative(19597): ?anon_0_@1:3785276
12-05 18:44:20.997 E/unknown:ReactNative(19597): ?anon_0_@1:3791176
12-05 18:44:20.997 E/unknown:ReactNative(19597): SyntheticError@1:163700
12-05 18:44:20.997 E/unknown:ReactNative(19597): Wrapper@1:164215
12-05 18:44:20.997 E/unknown:ReactNative(19597): _callSuper@1:149088
12-05 18:44:20.997 E/unknown:ReactNative(19597): _construct@1:164563
12-05 18:44:20.997 E/unknown:ReactNative(19597): _next@1:595553
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 2 / 135 | 4 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 32
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 330, bank response unavailable 1
CDR values within rate type and published term: value present 4707, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- scroll rates 1: No visible product rows

