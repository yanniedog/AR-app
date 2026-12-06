# App explorer: 1.0.504 (560)

**Real-use session FAIL vs 1.0.502: 3 broken, 10 friction, 4 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.7 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open app" reaction from 23.2 s to 68.8 s
- Slower: "expand visible fees" content 0.0 s to 2.4 s
- Slower: Dropped frames 45% to 67% on "back to rates"
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 76.3 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 134 steps | crashes 0 | step failures 2 | settle timeouts 1 | steps with JS/native errors 18
Baseline 1.0.502
**Audit live: outcome failed | 918 s | audit log 859073 bytes (audit-log.txt) https://paste.c-net.org/ac9fcd74-e3f0-77eb-01fc-13984c084f39 | debug log 5640600 bytes read from host https://paste.c-net.org/81c03120-2d35-b89f-2d8c-b4e569617882**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53596 | -20876 | 1114/1714 | 77 | 521 | 1 UI dump failures; 1 errors; start 4627ms |
| 2 | scroll rates 1 | 756 | -5750 | 30/46 | 85 | 633 | boot js-start 67203, layout-mounted 67808, cache-read 68198, hydrated 68706, splash-hide 68706, manifest 70035, resolved 70786, core-fetched 80495, core-saved 82316, pricing-wait-suitability 83236, search-index-idle 83236, details-start 84080, details-fetched 96642, rows-prepared 108495, detail-filters-idle 108495, leading-requested 108495, last-pricing 108495, suitability-built 108989, post-refresh-wait 110873, leading-scoped 126827, leading-page 126827, refresh-done 141097, pricing-ready 142113, last-rows 142113, rates-ready 143495, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 232, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 31374, filter-runs 2, filter-rows 36482, filter-yields 12, filter-ms 263, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 84 |
| 3 | scroll rates 2 | 809 | -2 | 29/41 | 150 | 685 |  |
| 4 | scroll rates back | 734 | -2 |  |  | 541 |  |
| 5 | open product | 88 | +38 | 13/24 | 73 | 557 |  |
| 6 | scroll product | 813 | +115 | 52/86 | 69 | 631 |  |
| 7 | expand visible fees | 40 | +24 | 9/15 | 61 | 657 |  |
| 8 | expand product facts | 35 | -2659 | 97/190 | 73 | 668 |  |
| 9 | scroll product fees | 751 | -100 | 25/58 | 77 | 690 |  |
| 10 | scroll product eligibility | 804 | +27 | 19/36 | 97 | 663 |  |
| 11 | expand eligibility | 13 | -34 | 193/310 | 77 | 667 |  |
| 12 | expand constraints | 39 | -73 | 9/16 | 69 | 660 |  |
| 13 | scroll product sources | 732 | +28 | 22/35 | 77 | 663 |  |
| 14 | back to rates | 46 | -6888 | 14/21 | 65 | 662 |  |
| 15 | open lenders | 39 | -4 | 24/25 | 200 | 665 |  |
| 16 | scroll lenders | 874 | +23 | 22/23 | 129 | 674 |  |
| 17 | back from lenders | 34 | -7 | 6/9 | 129 | 666 |  |
| 18 | switch to savings and see a priced account | 61 | -21 | 49/79 | 77 | 681 |  |
| 19 | switch to term deposits and see a priced offer | 41 | -12 | 67/109 | 73 | 689 |  |
| 20 | switch to home loans | 41 | -24 | 16/28 | 65 | 703 |  |
| 21 | open filters | 33 | -12 | 21/26 | 117 | 700 |  |
| 22 | close filters | 35 | -4 | 9/10 | 150 | 698 |  |
| 23 | open market | 38 | 0 | 18/34 | 61 | 709 |  |
| 24 | open bank response | 44 | -5 | 26/45 | 65 | 714 |  |
| 25 | back from bank response | 40 | -2 | 13/24 | 65 | 709 |  |
| 26 | open rba | 2591 | -87 | 82/101 | 57 | 727 |  |
| 27 | scroll rba | 726 | -107 | 30/56 | 65 | 720 |  |
| 28 | back from rba | 41 | -8 | 9/20 | 61 | 720 |  |
| 29 | scroll market | 769 | -39 | 28/57 | 61 | 720 |  |
| 30 | open saved | 56 | -19 | 16/27 | 65 | 723 |  |
| 31 | return to rates | 46 | -4 | 16/31 | 65 | 724 |  |
| 32 | verify Income Plus rate history | 77 | +7 | 12/26 | 57 | 733 |  |
| 33 | start category switch | 46 | -2262 | 12/23 | 61 | 734 |  |
| 34 | open term deposits | 40 | -10 | 18/31 | 57 | 753 |  |
| 35 | verify term deposit rates | 763 | +43 | 20/31 | 65 | 745 |  |
| 36 | inspect term deposit quote | 37 | -9 | 17/27 | 77 | 750 |  |
| 37 | return from term deposit quote | 41 | -2 | 13/22 | 77 | 748 |  |
| 38 | restore home loans | 49 | +5 | 13/28 | 65 | 769 |  |
| 39 | start search from rates | 43 | -10 |  |  | 761 |  |
| 40 | open savings search | 37 | -11 | 16/30 | 57 | 776 |  |
| 41 | inspect savings quote | 34 | -5 | 18/29 | 61 | 774 |  |
| 42 | return from savings quote | 44 | -6 | 15/24 | 85 | 771 |  |
| 43 | search Macquarie | 2027 | -870 | 59/67 | 150 | 807 |  |
| 44 | verify Macquarie result | 14 | -1 | 14/15 | 32 | 789 | 1 errors |
| 45 | clear query and restore results | 37 | -7 | 28/31 | 117 | 808 |  |
| 46 | return from savings search | 38 | -10 | 30/42 | 97 | 842 |  |
| 47 | start filter rollback | 44 | -6 | 15/15 | 16 | 830 |  |
| 48 | open mortgage filter draft | 39 | -2 | 23/27 | 133 | 839 |  |
| 49 | select fixed in draft | 34 | -42 | 10/13 | 150 | 839 |  |
| 50 | discard unsaved filter draft | 34 | -2 | 11/13 | 109 | 842 |  |
| 51 | verify fixed was not applied | 34 | -7 | 25/29 | 150 | 853 | 1 errors |
| 52 | close verified filter draft | 37 | -5 | 13/14 | 117 | 852 |  |
| 53 | start save from rates | 39 | -11 | 12/15 | 16 | 852 |  |
| 54 | open unsaved rate | 33 | -5 | 4/4 | 125 | 850 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 42 | -11 |  |  | 853 | 1 errors |
| 56 | enter selection mode | 33 | -11 | 7/13 | 65 | 787 |  |
| 57 | select first comparison rate | 33 | -36 | 7/15 | 53 | 765 |  |
| 58 | select second comparison rate | 42 | -5 | 8/16 | 48 | 768 |  |
| 59 | open two-rate comparison | 32 | -15 | 21/34 | 93 | 777 |  |
| 60 | return from two-rate comparison | 38 | -2 | 22/29 | 85 | 774 |  |
| 61 | open savings profile | 50 | -11 | 16/27 | 73 | 774 |  |
| 62 | open savings features | 52 | +7 | 18/21 | 150 | 771 |  |
| 63 | require Card access | 32 | -10 | 10/15 | 65 | 781 |  |
| 64 | require PayID | 38 | -21 |  |  | 787 |  |
| 65 | require Unlimited transactions | 36 |  | 22/30 | 89 | 797 |  |
| 66 | require Bill payment | 33 |  |  |  | 812 |  |
| 67 | save four savings features | 38 |  | 26/31 | 109 | 778 |  |
| 68 | open savings rate kinds | 38 |  |  |  | 792 |  |
| 69 | choose ongoing savings | 37 |  | 35/45 | 133 | 791 |  |
| 70 | reconcile saved savings matches | 4425 |  | 35/56 | 73 | 788 |  |
| 71 | narrow saved accounts to an empty search | 4312 |  | 116/135 | 150 | 790 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 93 | +42 | 39/57 | 53 | 792 | 1 errors |
| 73 | clear audit requirements | 35 | +20 | 35/63 | 65 | 780 |  |
| 74 | leave savings profile | 41 |  |  |  | 798 |  |
| 75 | cold start | 10391 | +922 | 29/43 | 129 | 355 | 1 errors; start 4667ms; boot js-start 865696, layout-mounted 866117, hydrated 866118, cache-read 867219, core-ready 867840, rows-prepared 867966, search-index-idle 867966, detail-filters-idle 867966, leading-requested 867966, last-pricing 867966, splash-hide 867968, manifest 869773, resolved 870192, leading-scoped 870383, leading-page 870383, pricing-ready 871765, last-rows 871765, rates-ready 872020, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1912, filter-runs 2, filter-rows 36482, filter-yields 8, filter-ms 160, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 24 |
| 76 | /browse | 44 | -2298 | 2/2 | 17 | 367 |  |
| 77 | /watchlist | 35 | -7 | 2/3 | 53 | 412 |  |
| 78 | /market | 42 | -18 |  |  | 418 |  |
| 79 | /tools | 4358 | +4315 | 14/25 | 81 | 428 |  |
| 80 | /trends | 38 | -5874 | 22/38 | 93 | 439 |  |
| 81 | /search | 20528 | +20484 | 34/49 | 109 | 468 | no settle |
| 82 | /banks | 38 | -96 | 33/48 | 93 | 501 |  |
| 83 | /bank-rates | 37 | -7 | 16/32 | 46 | 478 |  |
| 84 | /categories | 38 | -14 | 36/52 | 97 | 516 |  |
| 85 | /catalogue | 38 | -16 | 30/44 | 93 | 493 |  |
| 86 | /compare | 38 | -5 | 16/17 | 93 | 502 |  |
| 87 | /matches | 42 | 0 | 33/51 | 77 | 504 |  |
| 88 | /calculator | 46 | -2 | 16/24 | 93 | 510 |  |
| 89 | /projections | 42 | -12 | 26/40 | 85 | 511 |  |
| 90 | /profile | 36 | -6 | 14/25 | 81 | 513 |  |
| 91 | /research | 37 | -6 | 18/31 | 69 | 514 |  |
| 92 | /rba | 65 | -12 | 14/29 | 61 | 547 |  |
| 93 | /rba-response | 38 | -5 | 17/33 | 65 | 546 |  |
| 94 | /settings | 39 | -9 | 23/44 | 46 | 548 |  |
| 95 | /about | 49 | +1 | 10/27 | 57 | 548 |  |
| 96 | /terms | 40 | -13 | 15/23 | 65 | 563 |  |
| 97 | /privacy | 41 | -9 | 2/2 | 48 | 587 |  |
| 98 | /third-party-notices | 41 | -20 | 15/26 | 65 | 583 |  |
| 99 | /node | 37 | -7 | 31/52 | 81 | 572 |  |
| 100 | /passthrough | 49 | +5 | 40/58 | 77 | 580 |  |
| 101 | /calculation-receipt | 41 | -7 | 13/28 | 65 | 586 |  |
| 102 | /rate-receipt | 41 | -9 | 10/11 | 73 | 588 |  |
| 103 | warm resume | 584 | +120 | 7/7 | 200 | 594 |  |
| 104 | cold relaunch | 3554 | -4828 | 23/31 | 77 | 358 | 1 errors; start 3208ms; boot js-start 1125521, layout-mounted 1125712, hydrated 1125712, cache-read 1126770, core-ready 1127378, rows-prepared 1127462, pricing-ready 1127462, search-index-idle 1127462, detail-filters-idle 1127462, last-catalogue 1127462, splash-hide 1127463, manifest 1129130, resolved 1129515, details-cache-read 1132001, suitability-built 1132002, rates-ready 1132084 |
| 105 | about | 59 | -74 |  |  | 372 |  |
| 106 | audit screen | 32 | -11 | 131/259 | 61 | 395 |  |
| 107 | audit 0 min | 0 | 0 | 26/33 | 81 | 634 |  |
| 108 | audit 2 min | 0 |  | 1015/1221 | 101 | 797 | 80 errors |
| 109 | audit 3 min | 0 | 0 | 265/298 | 101 | 813 | 80 errors |
| 110 | audit 4 min | 0 |  | 745/909 | 101 | 922 | 80 errors |
| 111 | audit 5 min | 0 | 0 | 640/779 | 97 | 999 | 80 errors |
| 112 | audit 7 min | 0 | 0 | 488/559 | 109 | 956 | 80 errors |
| 113 | audit 8 min | 0 |  | 266/290 | 97 | 911 | 80 errors |
| 114 | audit 9 min | 0 | 0 | 721/879 | 101 | 1027 | 80 errors |
| 115 | audit 10 min | 0 | 0 | 657/804 | 97 | 1118 | 80 errors |
| 116 | audit 12 min | 0 | 0 | 532/635 | 105 | 1005 | 80 errors |
| 117 | audit 14 min | 0 | 0 | 173/237 | 48 | 1024 |  |
| 118 | audit 15 min | 0 | 0 | 20/33 | 77 | 1048 |  |
| 119 | audit finished | 0 | 0 | 94/185 | 65 | 1061 |  |
| 120 | audit result 1 | 0 | 0 |  |  | 1051 |  |
| 121 | audit result 2 | 0 | 0 |  |  | 1051 |  |
| 122 | audit result 3 | 0 | 0 |  |  | 1054 |  |
| 123 | audit result 4 | 0 | 0 |  |  | 1052 |  |
| 124 | audit result 5 | 0 | 0 |  |  | 1055 |  |
| 125 | audit result 6 | 0 | 0 |  |  | 1053 |  |
| 126 | audit result 7 | 0 | 0 |  |  | 1054 |  |
| 127 | audit result 8 | 0 | 0 |  |  | 1056 |  |
| 128 | audit result 9 | 0 | 0 |  |  | 1054 |  |
| 129 | audit result 10 | 0 | 0 |  |  | 1058 |  |
| 130 | audit result 11 | 0 | 0 |  |  | 1055 |  |
| 131 | audit result 12 | 0 | 0 |  |  | 1055 |  |
| 132 | about for debug log | 64 | -3107 | 20/37 | 61 | 1068 |  |
| 133 | debug log screen | 19 | +1 | 100/230 | 53 | 1069 |  |
| 134 | debug log uploaded | 0 | 0 | 23/31 | 77 | 1193 |  |

## Errors

### 1 open app
```
12-06 08:33:44.132 E/australianrates( 4787): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 08:42:16.127 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 08:43:16.377 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 08:43:28.908 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 08:43:39.583 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 08:46:11.339 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 08:46:15.643 E/FrameTracker( 4787): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-06 08:47:04.215 E/australianrates(15935): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold relaunch
```
12-06 08:51:24.829 E/australianrates(19307): Not starting debugger since process cannot load the jdwp agent.
```

### 108 audit 2 min
```
12-06 08:52:34.110 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6820.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":264.7,"liveStage:revision:verified:ms":49.4,"liveStage:Core asset:downloaded:ms":350.5,"liveStage:Core asset:hash-verified:ms":15.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":132.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":160.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":501.4,"liveStage:Details asset:downloaded:ms":1066.3,"liveStage:Details asset:hash-verified:ms":27.3,"liveStage:Details asset:native-inflated-and…
12-06 08:52:34.111 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:52:34.111 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:52:34.111 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:52:34.111 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:52:34.111 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:52:34.111 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:52:34.111 E/unknown:ReactNative(19307): _next@1:595772
```

### 109 audit 3 min
```
12-06 08:54:25.113 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":4961.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-28","actionMs":0.2,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-06 08:54:25.114 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:54:25.114 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:54:25.114 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:54:25.114 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:54:25.114 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:54:25.114 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:54:25.114 E/unknown:ReactNative(19307): _next@1:595772
```

### 110 audit 4 min
```
12-06 08:55:29.868 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3359.1,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":165.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2538.9,"forwardWorkMs":2538.9,"navigationCommitMs":0,"firstReadyFrameMs":2538.8,"firstReadyFrameObserved":true,"readinessMs":2538.8,"backgroundSett…
12-06 08:55:29.869 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:55:29.869 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:55:29.869 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:55:29.869 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:55:29.869 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:55:29.869 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:55:29.869 E/unknown:ReactNative(19307): _next@1:595772
```

### 111 audit 5 min
```
12-06 08:56:53.269 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1211.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Connective%20Select%7C6afe8345-df21-4a4c-8017-16ef2dda2c91%7CRESIDENTIAL_MORTGAGES%7CConnective%20Select%20Basic%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisi…
12-06 08:56:53.270 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:56:53.270 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:56:53.270 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:56:53.270 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:56:53.270 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:56:53.270 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:56:53.270 E/unknown:ReactNative(19307): _next@1:595772
```

### 112 audit 7 min
```
12-06 08:58:39.027 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":8074.8,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":78.4,"preActionWaitMs":0.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"s…
12-06 08:58:39.029 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:58:39.029 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:58:39.029 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:58:39.029 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:58:39.029 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:58:39.029 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:58:39.029 E/unknown:ReactNative(19307): _next@1:595772
```

### 113 audit 8 min
```
12-06 08:59:22.444 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":5153.9,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":0.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-06 08:59:22.446 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 08:59:22.446 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 08:59:22.446 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 08:59:22.446 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 08:59:22.446 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 08:59:22.446 E/unknown:ReactNative(19307): _construct@1:164783
12-06 08:59:22.446 E/unknown:ReactNative(19307): _next@1:595772
```

### 114 audit 9 min
```
12-06 09:00:29.768 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":3213.5,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":97,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2462.8,"forwardWorkMs":2462.8,"navigationCommitMs":0,"firstReadyFrameMs":2462.7,"firstReadyFrameObserved":true,"readinessMs":2462.7,"backgroundSettleMs":653.3,"re…
12-06 09:00:29.769 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 09:00:29.769 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 09:00:29.769 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 09:00:29.769 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 09:00:29.769 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 09:00:29.769 E/unknown:ReactNative(19307): _construct@1:164783
12-06 09:00:29.769 E/unknown:ReactNative(19307): _next@1:595772
```

### 115 audit 10 min
```
12-06 09:02:06.251 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-repeat.route.moves.moves.bank-rates.open","label":"route.moves: moves.bank-rates.open (repeat)","kind":"journey","status":"fail","durationMs":1250.1,"metrics":{"journeyId":"route.moves.moves.bank-rates.open","journeyLabel":"route.moves: moves.bank-rates.open","iteration":"warm","passId":"repeat","scenarioId":"route.moves","semanticActionId":"moves.bank-rates.open","depth":2,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"moves.response-chart","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"2026-12-06:Savings:2026-11-03:","renderRevisionAfter":"2026-12-06:Savings:2026-11-03:","actionMs":52.8,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":…
12-06 09:02:06.252 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 09:02:06.252 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 09:02:06.252 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 09:02:06.252 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 09:02:06.252 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 09:02:06.252 E/unknown:ReactNative(19307): _construct@1:164783
12-06 09:02:06.252 E/unknown:ReactNative(19307): _next@1:595772
```

### 116 audit 12 min
```
12-06 09:03:37.454 E/ReactNativeJS(19307): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbls4p0-c31005d1f9444e8a","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":8568.8,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":141.7,"preActionWaitMs":3.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetour…
12-06 09:03:37.455 E/unknown:ReactNative(19307): ?anon_0_@1:3803323
12-06 09:03:37.455 E/unknown:ReactNative(19307): ?anon_0_@1:3809223
12-06 09:03:37.455 E/unknown:ReactNative(19307): SyntheticError@1:163920
12-06 09:03:37.455 E/unknown:ReactNative(19307): Wrapper@1:164435
12-06 09:03:37.455 E/unknown:ReactNative(19307): _callSuper@1:149308
12-06 09:03:37.455 E/unknown:ReactNative(19307): _construct@1:164783
12-06 09:03:37.455 E/unknown:ReactNative(19307): _next@1:595772
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 7 / 81 | 7 / 621 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 337
CDR values within rate type and published term: value present 4728, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

