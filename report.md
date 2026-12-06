# App explorer: 1.0.505 (561)

**Real-use session FAIL vs 1.0.504: 8 broken, 6 friction, 17 slower**

- Broken: "switch to home loans" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open term deposits" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open savings search" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: "open app" content 68.8 s to 106.6 s
- Slower: "open app" reaction from 68.8 s to 106.6 s
- Slower: Dropped frames 51% to 70% on "expand product facts"
- Slower: Dropped frames 43% to 64% on "scroll product fees"
- Slower: Dropped frames 53% to 69% on "scroll product eligibility"
- Slower: Dropped frames 62% to 78% on "expand eligibility"
- Slower: Dropped frames 62% to 80% on "switch to savings and see a priced account"
- Slower: Dropped frames 61% to 77% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 49% to 69% on "scroll market"
- Slower: Dropped frames 46% to 75% on "verify Income Plus rate history"
- Slower: Dropped frames 52% to 72% on "start category switch"
- Slower: "start search from rates" content 0.0 s to 3.0 s
- Slower: "start filter rollback" content 0.0 s to 3.0 s
- Slower: "start save from rates" content 0.0 s to 2.2 s
- Slower: Dropped frames 59% to 84% on "open savings profile"
- Slower: "open savings profile" content 2.4 s to 4.0 s
- Slower: Dropped frames 63% to 80% on "reconcile saved savings matches"

**Initial Rates readiness:** 111.9 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 114 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 14
Baseline 1.0.504
**Audit live: outcome failed | 890 s | audit log 863665 bytes (audit-log.txt) https://paste.c-net.org/56ee7dbc-a175-2853-c578-2d954e09c788 | debug log 5647679 bytes read from host https://paste.c-net.org/68a3ec8f-453e-e669-75c4-0df4df1b6477**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 104111 | +50515 | 1860/2426 | 97 | 530 | 2 UI dump failures; 3 errors; start 3667ms |
| 2 | scroll rates 1 | 879 | +123 | 34/46 | 97 | 608 | boot js-start 83208, layout-mounted 83470, cache-read 83641, hydrated 83899, splash-hide 83899, manifest 85749, resolved 86398, core-fetched 98539, core-saved 100475, pricing-wait-suitability 101373, search-index-idle 101373, details-start 102747, details-fetched 150037, rows-prepared 162454, detail-filters-idle 162454, leading-requested 162454, last-pricing 162454, suitability-built 163017, post-refresh-wait 163506, leading-scoped 181084, leading-page 181084, refresh-done 191800, pricing-ready 194334, last-rows 194334, rates-ready 195118, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 251, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 28131, filter-runs 2, filter-rows 36482, filter-yields 15, filter-ms 310, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 86 |
| 3 | scroll rates 2 | 829 | +20 | 36/44 | 93 | 533 |  |
| 4 | scroll rates back | 712 | -22 | 10/14 | 69 | 594 |  |
| 5 | open product | 58 | -30 | 17/27 | 85 | 586 |  |
| 6 | scroll product | 916 | +103 | 52/77 | 81 | 628 |  |
| 7 | expand visible fees | 60 | +20 | 9/14 | 81 | 635 |  |
| 8 | expand product facts | 49 | +14 | 80/115 | 89 | 671 |  |
| 9 | scroll product fees | 759 | +8 | 32/50 | 85 | 648 |  |
| 10 | scroll product eligibility | 790 | -14 | 22/32 | 81 | 629 |  |
| 11 | expand eligibility | 17 | +4 | 215/276 | 89 | 632 |  |
| 12 | expand constraints | 17 | -22 | 212/285 | 81 | 628 |  |
| 13 | scroll product sources | 802 | +70 | 24/31 | 85 | 617 |  |
| 14 | back to rates | 51 | +5 | 17/24 | 73 | 642 |  |
| 15 | open lenders | 50 | +11 | 20/23 | 200 | 624 |  |
| 16 | scroll lenders | 776 | -98 | 18/21 | 150 | 622 |  |
| 17 | back from lenders | 45 | +11 | 5/8 | 150 | 625 |  |
| 18 | switch to savings and see a priced account | 48 | -13 | 59/74 | 101 | 646 |  |
| 19 | switch to term deposits and see a priced offer | 52 | +11 | 62/81 | 89 | 662 |  |
| 20 | switch to home loans | 56 | +15 | 16/29 | 65 | 693 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 21 | open filters | 54 | +21 | 21/25 | 150 | 693 |  |
| 22 | close filters | 45 | +10 | 7/8 | 200 | 692 |  |
| 23 | open market | 58 | +20 | 20/30 | 81 | 707 |  |
| 24 | open bank response | 50 | +6 | 26/44 | 85 | 714 |  |
| 25 | back from bank response | 47 | +7 | 14/23 | 65 | 711 |  |
| 26 | open rba | 2512 | -79 | 14/24 | 81 | 734 |  |
| 27 | scroll rba | 820 | +94 | 33/51 | 73 | 727 |  |
| 28 | back from rba | 46 | +5 | 13/19 | 65 | 728 |  |
| 29 | scroll market | 790 | +21 | 35/51 | 81 | 727 |  |
| 30 | open saved | 50 | -6 | 17/27 | 93 | 732 |  |
| 31 | return to rates | 52 | +6 | 17/29 | 77 | 736 |  |
| 32 | verify Income Plus rate history | 54 | -23 | 18/24 | 69 | 748 |  |
| 33 | start category switch | 53 | +7 | 18/25 | 85 | 771 |  |
| 34 | open term deposits | 51 | +11 | 17/26 | 73 | 713 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 35 | start search from rates | 83 | +40 | 2/2 | 16 | 722 |  |
| 36 | open savings search | 56 | +19 | 7/13 | 77 | 713 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 37 | start filter rollback | 61 | +17 | 2/2 | 16 | 731 |  |
| 38 | open mortgage filter draft | 49 | +10 | 18/21 | 250 | 715 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 39 | start save from rates | 55 | +16 | 1/3 | 16 | 741 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 40 | start compare from rates | 57 | +15 | 2/2 | 16 | 734 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 41 | open savings profile | 189 | +139 | 21/25 | 150 | 730 |  |
| 42 | open savings features | 52 | 0 | 21/23 | 150 | 718 |  |
| 43 | require Card access | 49 | +17 | 13/17 | 97 | 743 |  |
| 44 | require PayID | 49 | +11 |  |  | 751 |  |
| 45 | require Unlimited transactions | 61 | +25 | 22/26 | 93 | 777 |  |
| 46 | require Bill payment | 48 | +15 |  |  | 779 |  |
| 47 | save four savings features | 56 | +18 | 27/29 | 150 | 761 |  |
| 48 | open savings rate kinds | 58 | +20 |  |  | 756 |  |
| 49 | choose ongoing savings | 45 | +8 | 44/48 | 150 | 773 |  |
| 50 | reconcile saved savings matches | 4749 | +324 | 39/49 | 81 | 757 |  |
| 51 | narrow saved accounts to an empty search | 6917 | +2605 | 101/111 | 150 | 764 | UI assertion failed: missing ["No matching products"], still visible [] |
| 52 | restore audit profile | 107 | +14 | 45/54 | 69 | 782 | 1 errors |
| 53 | clear audit requirements | 44 | +9 | 43/62 | 81 | 757 |  |
| 54 | leave savings profile | 48 | +7 |  |  | 755 |  |
| 55 | cold start | 13880 | +3489 | 33/47 | 150 | 351 | 1 errors; start 4629ms; boot js-start 887174, layout-mounted 887366, hydrated 887511, cache-read 888771, core-ready 889479, rows-prepared 889634, search-index-idle 889634, detail-filters-idle 889634, leading-requested 889634, last-pricing 889634, splash-hide 889636, manifest 891262, resolved 891880, leading-scoped 892210, leading-page 892210, pricing-ready 893745, last-rows 893745, rates-ready 894070, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2388, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 212, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 30 |
| 56 | /browse | 59 | +15 | 1/2 | 32 | 401 |  |
| 57 | /watchlist | 46 | +11 | 4/5 | 32 | 430 |  |
| 58 | /market | 58 | +16 |  |  | 429 |  |
| 59 | /tools | 7621 | +3263 | 19/27 | 81 | 456 |  |
| 60 | /trends | 52 | +14 | 27/35 | 117 | 459 |  |
| 61 | /search | 4623 | -15905 | 24/31 | 150 | 493 |  |
| 62 | /banks | 3829 | +3791 | 34/46 | 109 | 489 |  |
| 63 | /bank-rates | 49 | +12 | 20/29 | 73 | 512 |  |
| 64 | /categories | 4065 | +4027 | 34/52 | 117 | 501 |  |
| 65 | /catalogue | 49 | +11 | 37/44 | 101 | 519 |  |
| 66 | /compare | 52 | +14 | 10/16 | 125 | 495 |  |
| 67 | /matches | 3097 | +3055 | 33/44 | 93 | 502 |  |
| 68 | /calculator | 3519 | +3473 | 18/25 | 69 | 514 |  |
| 69 | /projections | 48 | +6 | 27/36 | 117 | 524 |  |
| 70 | /profile | 52 | +16 | 19/24 | 73 | 512 |  |
| 71 | /research | 52 | +15 | 19/27 | 81 | 537 |  |
| 72 | /rba | 63 | -2 | 19/25 | 61 | 532 |  |
| 73 | /rba-response | 44 | +6 | 23/32 | 69 | 557 |  |
| 74 | /settings | 55 | +16 | 31/42 | 85 | 552 |  |
| 75 | /about | 45 | -4 | 15/21 | 73 | 562 |  |
| 76 | /terms | 49 | +9 | 18/23 | 81 | 549 |  |
| 77 | /privacy | 50 | +9 | 2/2 | 16 | 557 |  |
| 78 | /third-party-notices | 49 | +8 | 18/23 | 77 | 553 |  |
| 79 | /node | 48 | +11 | 38/45 | 85 | 573 |  |
| 80 | /passthrough | 43 | -6 | 38/52 | 89 | 567 |  |
| 81 | /calculation-receipt | 47 | +6 | 14/23 | 73 | 574 |  |
| 82 | /rate-receipt | 46 | +5 | 8/12 | 73 | 572 |  |
| 83 | warm resume | 521 | -63 | 5/6 | 350 | 570 |  |
| 84 | cold relaunch | 9649 | +6095 | 25/30 | 600 | 377 | 1 errors; start 4243ms; boot js-start 1167796, layout-mounted 1167982, hydrated 1168086, cache-read 1169337, core-ready 1170008, rows-prepared 1170110, pricing-ready 1170110, search-index-idle 1170110, detail-filters-idle 1170110, last-catalogue 1170110, splash-hide 1170113, manifest 1171712, resolved 1172241, details-cache-read 1175387, suitability-built 1175387, rates-ready 1175487 |
| 85 | about | 74 | +15 |  |  | 381 |  |
| 86 | audit screen | 52 | +20 | 132/235 | 69 | 384 |  |
| 87 | audit 0 min | 0 | 0 | 33/35 | 89 | 584 |  |
| 88 | audit 2 min | 0 | 0 | 1223/1366 | 121 | 849 | 80 errors |
| 89 | audit 3 min | 0 | 0 | 167/178 | 109 | 830 | 80 errors |
| 90 | audit 4 min | 0 | 0 | 715/798 | 117 | 852 | 80 errors |
| 91 | audit 5 min | 0 | 0 | 659/757 | 117 | 941 | 80 errors |
| 92 | audit 6 min | 0 |  | 714/786 | 125 | 922 | 80 errors |
| 93 | audit 8 min | 0 | 0 | 77/82 | 109 | 960 | 80 errors |
| 94 | audit 9 min | 0 | 0 | 751/858 | 121 | 1011 | 80 errors |
| 95 | audit 10 min | 0 | 0 | 373/428 | 117 | 1001 | 80 errors |
| 96 | audit 11 min | 0 |  | 704/799 | 125 | 967 | 80 errors |
| 97 | audit 13 min | 0 |  | 155/183 | 46 | 989 | 80 errors |
| 98 | audit 14 min | 0 | 0 | 162/189 | 61 | 1011 |  |
| 99 | audit finished | 0 | 0 | 133/196 | 77 | 1088 |  |
| 100 | audit result 1 | 0 | 0 |  |  | 1061 |  |
| 101 | audit result 2 | 0 | 0 |  |  | 1061 |  |
| 102 | audit result 3 | 0 | 0 |  |  | 1061 |  |
| 103 | audit result 4 | 0 | 0 |  |  | 1063 |  |
| 104 | audit result 5 | 0 | 0 |  |  | 1061 |  |
| 105 | audit result 6 | 0 | 0 |  |  | 1064 |  |
| 106 | audit result 7 | 0 | 0 |  |  | 1064 |  |
| 107 | audit result 8 | 0 | 0 |  |  | 1062 |  |
| 108 | audit result 9 | 0 | 0 |  |  | 1062 |  |
| 109 | audit result 10 | 0 | 0 |  |  | 1065 |  |
| 110 | audit result 11 | 0 | 0 |  |  | 1063 |  |
| 111 | audit result 12 | 0 | 0 |  |  | 1066 |  |
| 112 | about for debug log | 53 | -11 | 24/34 | 93 | 1076 |  |
| 113 | debug log screen | 23 | +4 | 115/204 | 65 | 1086 |  |
| 114 | debug log uploaded | 0 | 0 | 22/32 | 97 | 1177 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4898): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
1 W/ReactNativeJS( 4898): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

## Errors

### 1 open app
```
12-06 09:15:24.717 E/australianrates( 4898): Not starting debugger since process cannot load the jdwp agent.
12-06 09:16:00.417 W/ReactNativeJS( 4898): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
12-06 09:16:00.417 W/ReactNativeJS( 4898): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

### 52 restore audit profile
```
12-06 09:28:00.285 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 cold start
```
12-06 09:28:50.047 E/australianrates(14593): Not starting debugger since process cannot load the jdwp agent.
```

### 84 cold relaunch
```
12-06 09:33:31.200 E/australianrates(18077): Not starting debugger since process cannot load the jdwp agent.
```

### 88 audit 2 min
```
12-06 09:34:42.936 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8040,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":224.9,"liveStage:revision:verified:ms":66.6,"liveStage:Core asset:downloaded:ms":307.3,"liveStage:Core asset:hash-verified:ms":9.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":200.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":254.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":618.8,"liveStage:Details asset:downloaded:ms":1058.1,"liveStage:Details asset:hash-verified:ms":34.2,"liveStage:Details asset:native-inflated-and-…
12-06 09:34:42.937 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:34:42.937 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:34:42.937 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:34:42.937 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:34:42.937 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:34:42.937 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:34:42.937 E/unknown:ReactNative(18077): _next@1:595772
```

### 89 audit 3 min
```
12-06 09:37:00.294 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10024.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":796,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":645.7,"firstReadyFrameObserved":false,"readinessMs":8581,"backgroundSet…
12-06 09:37:00.295 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:37:00.295 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:37:00.295 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:37:00.295 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:37:00.295 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:37:00.295 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:37:00.295 E/unknown:ReactNative(18077): _next@1:595772
```

### 90 audit 4 min
```
12-06 09:37:35.560 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-first-pass.route.market.market.rba.open","label":"route.market: market.rba.open (first-pass)","kind":"journey","status":"fail","durationMs":3771.1,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":2532.8,"preActionWaitMs":159.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"moda…
12-06 09:37:35.562 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:37:35.562 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:37:35.562 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:37:35.562 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:37:35.562 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:37:35.562 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:37:35.562 E/unknown:ReactNative(18077): _next@1:595772
```

### 91 audit 5 min
```
12-06 09:38:48.703 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1342.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"re…
12-06 09:38:48.704 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:38:48.704 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:38:48.704 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:38:48.704 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:38:48.704 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:38:48.704 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:38:48.704 E/unknown:ReactNative(18077): _next@1:595772
```

### 92 audit 6 min
```
12-06 09:40:35.720 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":2201,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":57.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1421.8,"forwardWorkMs":1421.8,"navigationCommitMs":1216.9,"firstReadyFrameMs":204.…
12-06 09:40:35.729 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:40:35.729 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:40:35.729 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:40:35.729 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:40:35.729 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:40:35.729 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:40:35.729 E/unknown:ReactNative(18077): _next@1:595772
```

### 93 audit 8 min
```
12-06 09:41:44.289 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":9969.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":777.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":8527.6,"forwardWorkMs":8527.6,"navigationCommitMs":352.7,"firstReadyFrameMs":8174.9,"firstR…
12-06 09:41:44.291 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:41:44.291 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:41:44.291 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:41:44.291 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:41:44.291 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:41:44.291 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:41:44.291 E/unknown:ReactNative(18077): _next@1:595772
```

### 94 audit 9 min
```
12-06 09:42:15.819 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":4197.2,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":11,"actionRevisionAfter":12,"renderRevisionBefore":"state-1","actionMs":2464.1,"preActionWaitMs":166.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFi…
12-06 09:42:15.821 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:42:15.821 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:42:15.821 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:42:15.821 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:42:15.821 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:42:15.821 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:42:15.821 E/unknown:ReactNative(18077): _next@1:595772
```

### 95 audit 10 min
```
12-06 09:43:32.736 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1280.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisi…
12-06 09:43:32.738 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:43:32.738 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:43:32.738 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:43:32.738 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:43:32.738 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:43:32.738 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:43:32.738 E/unknown:ReactNative(18077): _next@1:595772
```

### 96 audit 11 min
```
12-06 09:44:33.071 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10007.9,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-06 09:44:33.073 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:44:33.073 E/unknown:ReactNative(18077): ?anon_0_@1:3809223
12-06 09:44:33.073 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:44:33.073 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:44:33.073 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:44:33.073 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:44:33.073 E/unknown:ReactNative(18077): _next@1:595772
```

### 97 audit 13 min
```
12-06 09:46:03.755 E/ReactNativeJS(18077): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbnaebs-031618444aab3874","check":{"id":"external-link-228","kind":"network","status":"fail","durationMs":1.0835400000214577,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.brokers.bendigobank.com.au","destinationPath":"/"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-06 09:46:03.757 E/unknown:ReactNative(18077): ?anon_0_@1:3803323
12-06 09:46:03.757 E/unknown:ReactNative(18077): ?anon_0_@1:3813799
12-06 09:46:03.757 E/unknown:ReactNative(18077): SyntheticError@1:163920
12-06 09:46:03.757 E/unknown:ReactNative(18077): Wrapper@1:164435
12-06 09:46:03.757 E/unknown:ReactNative(18077): _callSuper@1:149308
12-06 09:46:03.757 E/unknown:ReactNative(18077): _construct@1:164783
12-06 09:46:03.757 E/unknown:ReactNative(18077): _next@1:595772
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 135 | 8 / 1806 |
| Savings | 4 / 95 | 4 / 715 |
| TD | 4 / 81 | 4 / 621 |

Visible tier observations: matched 21
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 3
Direct bank CDR product checks: read 331, bank response unavailable 1
CDR values within rate type and published term: value present 4690, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing
- switch to home loans: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []

