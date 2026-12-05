# App explorer: 1.0.487 (543)

**Real-use session FAIL vs 1.0.486: 7 broken, 6 friction, 5 slower**

- Broken: "open term deposits" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open savings search" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Broken: "leave savings profile" failed: UI assertion failed: missing [{"label":"Home loans","selected":true}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll product sources"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 2.5 s to 4.7 s
- Slower: "start search from rates" content 0.0 s to 2.9 s
- Slower: "start filter rollback" content 0.1 s to 3.7 s
- Slower: "start save from rates" content 0.0 s to 2.2 s
- Slower: Dropped frames 79% to 100% on "save four savings features"

**Initial Rates readiness:** 53.9 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 1 passed, 1 failed, 4 blocked
- Search and clear: 1 passed, 1 failed, 6 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 9 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 2 passed, 1 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 114 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 15
Baseline 1.0.486
**Audit live: outcome failed | 1042 s | audit log 883630 bytes (audit-log.txt) https://paste.c-net.org/6749543d-54d9-c49f-924b-ae385c6b5536 | debug log 5758138 bytes read from host https://paste.c-net.org/2d28c790-a822-674e-31f6-00c29290283e**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3016 | -49573 | 910/1156 | 93 | 457 | 1 errors; start 2911ms |
| 2 | scroll rates 1 | 741 | -68 | 25/39 | 77 | 556 | boot js-start 779041, layout-mounted 779891, cache-read 780007, hydrated 780168, splash-hide 780168, manifest 781207, resolved 781627, core-fetched 786619, core-saved 787225, pricing-wait-suitability 787601, search-index-idle 787601, details-start 787870, details-fetched 801732, rows-prepared 811105, detail-filters-idle 811105, leading-requested 811105, last-pricing 811105, suitability-built 815127, post-refresh-wait 816068, leading-scoped 822870, leading-page 822870, pricing-ready 832110, last-rows 832110, rates-ready 832923, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 230, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18533, filter-runs 2, filter-rows 37686, filter-yields 13, filter-ms 248, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 101 |
| 3 | scroll rates 2 | 801 | +2 | 37/52 | 73 | 766 |  |
| 4 | scroll rates back | 692 | -6 |  |  | 541 |  |
| 5 | open product | 39 | -1 | 38/54 | 85 | 606 |  |
| 6 | scroll product | 739 | -26 | 32/51 | 85 | 699 |  |
| 7 | expand visible fees | 4519 | +6 | 8/16 | 57 | 695 |  |
| 8 | expand product facts | 39 | -4 | 79/122 | 85 | 690 |  |
| 9 | scroll product fees | 753 | +5 | 32/53 | 81 | 703 |  |
| 10 | scroll product eligibility | 758 | -77 | 24/35 | 73 | 681 |  |
| 11 | expand eligibility | 16 | +1 | 220/302 | 81 | 669 |  |
| 12 | expand constraints | 14 | -1 | 216/297 | 85 | 682 |  |
| 13 | scroll product sources | 811 | +3 | 24/32 | 81 | 669 |  |
| 14 | back to rates | 45 | +2 | 12/24 | 69 | 688 |  |
| 15 | open lenders | 39 | -2479 | 21/24 | 250 | 675 |  |
| 16 | scroll lenders | 751 | -159 | 20/21 | 125 | 673 |  |
| 17 | back from lenders | 37 | -4 | 7/8 | 150 | 677 |  |
| 18 | switch to savings and see a priced account | 39 | -20 | 51/73 | 85 | 687 |  |
| 19 | switch to term deposits and see a priced offer | 60 | +17 | 79/104 | 85 | 697 |  |
| 20 | switch to home loans | 56 | +1 | 16/27 | 65 | 711 |  |
| 21 | open filters | 41 | +1 | 21/25 | 125 | 706 |  |
| 22 | close filters | 42 | -1 | 6/8 | 200 | 705 |  |
| 23 | open market | 38 | -3 | 18/29 | 73 | 707 |  |
| 24 | open rba | 57 | +13 | 17/27 | 65 | 724 |  |
| 25 | scroll rba | 769 | 0 | 31/47 | 81 | 718 |  |
| 26 | back from rba | 45 | -2 | 10/19 | 53 | 717 |  |
| 27 | scroll market | 766 | -30 | 33/49 | 73 | 716 |  |
| 28 | open saved | 39 | -10 | 14/19 | 117 | 719 |  |
| 29 | return to rates | 51 | 0 | 19/36 | 65 | 722 |  |
| 30 | verify Income Plus rate history | 57 | +3 | 24/39 | 81 | 745 |  |
| 31 | start category switch | 54 | -9 | 14/26 | 77 | 749 |  |
| 32 | open term deposits | 48 | +3 | 12/29 | 57 | 744 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 33 | start search from rates | 56 | +13 | 2/2 | 16 | 762 |  |
| 34 | open savings search | 46 | +2 | 8/15 | 48 | 746 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 35 | start filter rollback | 52 | -3 | 2/2 | 16 | 763 |  |
| 36 | open mortgage filter draft | 40 | +3 | 20/22 | 133 | 751 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 37 | start save from rates | 50 | +1 | 2/3 | 16 | 765 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 38 | start compare from rates | 67 | +1 | 2/2 | 16 | 765 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 39 | open savings profile | 125 | +73 | 24/31 | 150 | 775 |  |
| 40 | open savings features | 54 | -1 | 22/25 | 200 | 753 |  |
| 41 | require Card access | 43 | -14 | 11/14 | 61 | 809 |  |
| 42 | require PayID | 42 | 0 |  |  | 767 |  |
| 43 | require Unlimited transactions | 48 | +5 | 23/29 | 101 | 759 |  |
| 44 | require Bill payment | 42 | -5 |  |  | 765 |  |
| 45 | save four savings features | 42 | +2 | 28/28 | 113 | 762 |  |
| 46 | open savings rate kinds | 47 | -4 |  |  | 767 |  |
| 47 | choose ongoing savings | 78 | +38 | 38/45 | 150 | 779 |  |
| 48 | reconcile saved savings matches | 4464 | -125 | 37/53 | 77 | 791 |  |
| 49 | narrow saved accounts to an empty search | 5729 | +893 | 132/154 | 150 | 770 | UI assertion failed: missing ["No matching products"], still visible [] |
| 50 | restore audit profile | 123 | +36 | 43/57 | 53 | 785 | 1 errors |
| 51 | clear audit requirements | 52 | +12 | 38/61 | 73 | 785 |  |
| 52 | leave savings profile | 65 | +20 |  |  | 788 | UI assertion failed: missing [{"label":"Home loans","selected":true}], still visible [] |
| 53 | cold start | 13049 | -3419 | 27/35 | 200 | 364 | 3 errors; start 4331ms; boot js-start 1508488, layout-mounted 1508734, hydrated 1508734, cache-read 1510136, core-ready 1510932, rows-prepared 1511070, search-index-idle 1511070, detail-filters-idle 1511070, leading-requested 1511070, last-pricing 1511070, splash-hide 1511071, manifest 1513141, resolved 1513384, leading-scoped 1513876, leading-page 1513876, pricing-ready 1515520, last-rows 1515520, rates-ready 1516010, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2172, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 340, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 58 |
| 54 | /browse | 3359 | +3294 | 3/4 | 32 | 361 |  |
| 55 | /watchlist | 45 | +2 | 3/5 | 26 | 404 |  |
| 56 | /market | 48 | -1 |  |  | 429 |  |
| 57 | /tools | 56 | +3 |  |  | 434 |  |
| 58 | /trends | 5526 | +5406 | 46/58 | 117 | 455 |  |
| 59 | /search | 58 | +14 | 2/4 | 250 | 464 |  |
| 60 | /banks | 88 | -3762 | 49/58 | 113 | 487 |  |
| 61 | /bank-rates | 55 | +9 | 22/30 | 105 | 502 |  |
| 62 | /categories | 48 | -3832 | 35/50 | 93 | 489 |  |
| 63 | /catalogue | 3276 | -199 | 33/43 | 101 | 496 |  |
| 64 | /compare | 46 | -6 | 12/16 | 133 | 510 |  |
| 65 | /matches | 3096 | +3047 | 35/46 | 89 | 502 |  |
| 66 | /calculator | 41 | -2569 | 14/23 | 81 | 513 |  |
| 67 | /projections | 41 | -10 | 29/37 | 109 | 519 |  |
| 68 | /profile | 46 | -1 | 16/24 | 65 | 503 |  |
| 69 | /research | 42 | -4 | 22/30 | 73 | 515 |  |
| 70 | /rba | 72 | -3 | 14/25 | 53 | 521 |  |
| 71 | /rba-response | 48 | 0 | 20/37 | 61 | 547 |  |
| 72 | /settings | 43 | -11 | 28/42 | 73 | 536 |  |
| 73 | /about | 55 | +2 | 15/23 | 69 | 543 |  |
| 74 | /terms | 48 | -3 | 19/25 | 69 | 543 |  |
| 75 | /privacy | 45 | +1 | 1/2 | 16 | 545 |  |
| 76 | /third-party-notices | 51 | +6 | 16/26 | 73 | 555 |  |
| 77 | /node | 57 | -3716 | 33/44 | 97 | 558 |  |
| 78 | /passthrough | 47 | -3080 | 31/42 | 93 | 563 |  |
| 79 | /calculation-receipt | 48 | +2 | 18/25 | 73 | 564 |  |
| 80 | /rate-receipt | 50 | +2 | 9/11 | 73 | 556 |  |
| 81 | warm resume | 1019 | +590 | 7/7 | 300 | 552 | start 540ms |
| 82 | cold relaunch | 13711 | -548 | 34/49 | 81 | 367 | 1 errors; start 4684ms; boot js-start 1772669, layout-mounted 1772872, hydrated 1772965, cache-read 1774374, core-ready 1775177, rows-prepared 1775319, search-index-idle 1775319, detail-filters-idle 1775319, leading-requested 1775319, last-pricing 1775319, splash-hide 1775320, manifest 1777389, resolved 1777824, leading-scoped 1778062, leading-page 1778062, pricing-ready 1779980, last-rows 1779980, rates-ready 1780432, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2448, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 311, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 54 |
| 83 | about | 45 | -5 | 14/21 | 150 | 367 |  |
| 84 | audit screen | 40 | -1 | 118/208 | 61 | 440 |  |
| 85 | audit 0 min | 0 | 0 | 10/11 | 150 | 450 |  |
| 86 | audit 1 min | 0 |  | 892/1024 | 113 | 783 | 80 errors |
| 87 | audit 2 min | 0 | 0 | 192/219 | 113 | 927 | 80 errors |
| 88 | audit 4 min | 0 | 0 | 755/837 | 117 | 911 | 80 errors |
| 89 | audit 5 min | 0 | 0 | 405/460 | 113 | 953 | 80 errors |
| 90 | audit 6 min | 0 | 0 | 656/756 | 105 | 1045 | 80 errors |
| 91 | audit 8 min | 0 | 0 | 606/673 | 117 | 989 | 80 errors |
| 92 | audit 9 min | 0 | 0 | 635/705 | 117 | 1030 | 80 errors |
| 93 | audit 11 min | 0 | 0 | 533/596 | 105 | 1130 | 80 errors |
| 94 | audit 12 min | 0 | 0 | 425/487 | 109 | 1104 | 80 errors |
| 95 | audit 13 min | 0 | 0 | 784/880 | 117 | 1072 | 80 errors |
| 96 | audit 15 min | 0 | 0 | 125/142 | 42 | 1085 | 80 errors |
| 97 | audit 16 min | 0 |  | 174/214 | 48 | 1110 |  |
| 98 | audit 17 min | 0 |  | 27/32 | 73 | 1253 |  |
| 99 | audit finished | 0 | 0 | 112/180 | 73 | 1223 |  |
| 100 | audit result 1 | 0 | 0 |  |  | 1220 |  |
| 101 | audit result 2 | 0 | 0 |  |  | 1220 |  |
| 102 | audit result 3 | 0 | 0 |  |  | 1223 |  |
| 103 | audit result 4 | 0 | 0 |  |  | 1221 |  |
| 104 | audit result 5 | 0 | 0 |  |  | 1223 |  |
| 105 | audit result 6 | 0 | 0 |  |  | 1222 |  |
| 106 | audit result 7 | 0 | 0 |  |  | 1223 |  |
| 107 | audit result 8 | 0 | 0 |  |  | 1224 |  |
| 108 | audit result 9 | 0 | 0 |  |  | 1222 |  |
| 109 | audit result 10 | 0 | 0 |  |  | 1225 |  |
| 110 | audit result 11 | 0 | 0 |  |  | 1224 |  |
| 111 | audit result 12 | 0 | 0 |  |  | 1225 |  |
| 112 | about for debug log | 59 | -22284 | 23/38 | 73 | 1102 |  |
| 113 | debug log screen | 21 | 0 | 118/213 | 65 | 1081 |  |
| 114 | debug log uploaded | 0 | 0 | 27/33 | 93 | 1292 |  |

## Errors

### 1 open app
```
12-05 09:19:44.445 E/australianrates(14952): Not starting debugger since process cannot load the jdwp agent.
```

### 50 restore audit profile
```
12-05 09:30:58.271 E/FrameTracker(14952): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 53 cold start
```
12-05 09:31:54.852 E/australianrates(22620): Not starting debugger since process cannot load the jdwp agent.
12-05 09:31:59.092 E/SurfaceSyncGroup(22620): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 09:31:59.092 E/SurfaceSyncGroup(22620): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 82 cold relaunch
```
12-05 09:36:18.682 E/australianrates(25912): Not starting debugger since process cannot load the jdwp agent.
```

### 86 audit 1 min
```
12-05 09:37:45.115 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9212.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":197.4,"liveStage:revision:verified:ms":66.6,"liveStage:Core asset:downloaded:ms":417.4,"liveStage:Core asset:hash-verified:ms":15.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":188.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":252.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":677.1,"liveStage:Details asset:downloaded:ms":1391,"liveStage:Details asset:hash-verified:ms":30.4,"liveStage:Details asset:native-inflated-and-t…
12-05 09:37:45.118 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:37:45.118 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:37:45.118 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:37:45.118 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:37:45.118 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:37:45.118 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:37:45.118 E/unknown:ReactNative(25912): _next@1:595393
```

### 87 audit 2 min
```
12-05 09:39:21.126 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"journey-product-warm","label":"Product details (warm)","kind":"journey","status":"fail","durationMs":1528.1,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":605.5,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"product","journeyLabel":"Product details","iteration":"warm","expectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedSurface":"product.details","navigationKind":"stack","forwardMs":605.5,"firstReadyFrameObserved":true,"firstReadyFrameMs":383.28071499988437,"backgroundSettleMs":581.3,"destinationReadinessMs":383.3,"backgroundTasks":"Bank response analysis"…
12-05 09:39:21.128 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:39:21.128 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:39:21.128 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:39:21.128 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:39:21.128 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:39:21.128 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:39:21.128 E/unknown:ReactNative(25912): _next@1:595393
```

### 88 audit 4 min
```
12-05 09:39:49.067 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":7518,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-30","actionMs":0.3,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-05 09:39:49.069 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:39:49.069 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:39:49.069 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:39:49.069 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:39:49.069 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:39:49.069 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:39:49.069 E/unknown:ReactNative(25912): _next@1:595393
```

### 89 audit 5 min
```
12-05 09:42:01.866 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":2743.7,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":398.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observe…
12-05 09:42:01.869 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:42:01.869 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:42:01.869 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:42:01.869 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:42:01.869 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:42:01.869 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:42:01.869 E/unknown:ReactNative(25912): _next@1:595393
```

### 90 audit 6 min
```
12-05 09:42:45.875 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1172.3,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":342,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":160,"forwardWorkMs":160,"navigationCommitMs":0,"firstReadyFrameMs":160,"firstReadyFrameO…
12-05 09:42:45.877 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:42:45.877 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:42:45.877 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:42:45.877 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:42:45.877 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:42:45.877 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:42:45.877 E/unknown:ReactNative(25912): _next@1:595393
```

### 91 audit 8 min
```
12-05 09:44:21.431 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-first-pass.route.about.about.open","label":"route.about: about.open (first-pass)","kind":"journey","status":"fail","durationMs":1049.8,"metrics":{"journeyId":"route.about.about.open","journeyLabel":"route.about: about.open","iteration":"cold","passId":"first-pass","scenarioId":"route.about","semanticActionId":"about.open","depth":0,"plannedExpectedPath":"/about","expectedPath":"/about","expectedSurface":"about.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":378.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":18.6,"forwardWorkMs":18.6,"navigationCommitMs":0,"firstReadyFrameMs":18.6,"firstReadyFrameObserved":true,"readinessMs":18.6,"backgroundSettleMs":652.4,"readines…
12-05 09:44:21.432 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:44:21.432 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:44:21.432 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:44:21.432 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:44:21.432 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:44:21.432 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:44:21.432 E/unknown:ReactNative(25912): _next@1:595393
```

### 92 audit 9 min
```
12-05 09:45:26.784 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":7241.2,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-27","renderRevisionAfter":"state-30","actionMs":0.3,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-05 09:45:26.785 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:45:26.785 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:45:26.785 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:45:26.785 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:45:26.785 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:45:26.785 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:45:26.785 E/unknown:ReactNative(25912): _next@1:595393
```

### 93 audit 11 min
```
12-05 09:47:29.419 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-repeat.route.receipt.receipt.back-to-product","label":"route.receipt: receipt.back-to-product (repeat)","kind":"journey","status":"fail","durationMs":1752.2,"metrics":{"journeyId":"route.receipt.receipt.back-to-product","journeyLabel":"route.receipt: receipt.back-to-product","iteration":"warm","passId":"repeat","scenarioId":"route.receipt","semanticActionId":"receipt.back-to-product","depth":1,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedSurface":"product.details","actionSource":"receipt.evidence","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter…
12-05 09:47:29.421 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:47:29.421 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:47:29.421 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:47:29.421 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:47:29.421 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:47:29.421 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:47:29.421 E/unknown:ReactNative(25912): _next@1:595393
```

### 94 audit 12 min
```
12-05 09:48:21.766 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1459.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C07ada07f-af4d-4cab-b456-6b34b727871c%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Plus%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"act…
12-05 09:48:21.768 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:48:21.768 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:48:21.768 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:48:21.768 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:48:21.768 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:48:21.768 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:48:21.768 E/unknown:ReactNative(25912): _next@1:595393
```

### 95 audit 13 min
```
12-05 09:49:24.151 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10009,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTim…
12-05 09:49:24.153 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:49:24.153 E/unknown:ReactNative(25912): ?anon_0_@1:3772955
12-05 09:49:24.153 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:49:24.153 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:49:24.153 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:49:24.153 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:49:24.153 E/unknown:ReactNative(25912): _next@1:595393
```

### 96 audit 15 min
```
12-05 09:51:07.424 E/ReactNativeJS(25912): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa7y82x-c8cada6611ac3ba2","check":{"id":"external-link-250","kind":"network","status":"fail","durationMs":1.12227200018242,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.brokers.bendigobank.com.au","destinationPath":"/"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-05 09:51:07.426 E/unknown:ReactNative(25912): ?anon_0_@1:3767055
12-05 09:51:07.426 E/unknown:ReactNative(25912): ?anon_0_@1:3777531
12-05 09:51:07.426 E/unknown:ReactNative(25912): SyntheticError@1:163540
12-05 09:51:07.426 E/unknown:ReactNative(25912): Wrapper@1:164055
12-05 09:51:07.426 E/unknown:ReactNative(25912): _callSuper@1:148928
12-05 09:51:07.426 E/unknown:ReactNative(25912): _construct@1:164403
12-05 09:51:07.426 E/unknown:ReactNative(25912): _next@1:595393
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 10 / 1872 |
| Savings | 5 / 99 | 5 / 731 |
| TD | 4 / 85 | 4 / 595 |

Visible tier observations: matched 31
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 4
Direct bank CDR product checks: read 335, bank response unavailable 6, register brand unresolved 2
CDR values within rate type and published term: value present 4638, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 622, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing

