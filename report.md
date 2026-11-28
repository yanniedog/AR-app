# App explorer: 1.0.400 (456)

**Real-use session ATTENTION vs 1.0.398: 0 broken, 23 friction, 9 slower**

- Friction: No reaction for 3.5 s after "scroll rates 1"
- Friction: No reaction for 3.2 s after "scroll rates 2"
- Friction: No reaction for 3.0 s after "scroll product"
- Friction: No reaction for 5.3 s after "expand visible fees"
- Friction: No reaction for 3.0 s after "scroll product fees"
- Friction: No reaction for 3.0 s after "scroll product eligibility"
- Friction: No reaction for 3.0 s after "scroll product sources"
- Friction: No reaction for 4.3 s after "switch to savings"
- Friction: No reaction for 3.4 s after "switch to home loans"
- Friction: No reaction for 3.1 s after "open market"
- Friction: No reaction for 3.1 s after "scroll rba"
- Friction: No reaction for 3.0 s after "scroll market"
- Friction: "No saved rates" shown on "open saved"
- Friction: No reaction for 3.8 s after "open term deposits"
- Friction: No reaction for 3.5 s after "verify term deposit rates"
- Friction: No reaction for 3.0 s after "restore home loans"
- Friction: No reaction for 6.7 s after "search Macquarie"
- Friction: No reaction for 3.6 s after "return from savings search"
- Friction: No reaction for 3.3 s after "open unsaved rate"
- Friction: No reaction for 13.0 s after "leave removed product"
- Friction: "No saved rates" shown on "leave removed product"
- Friction: "No saved rates" shown on "follow browse rates recovery"
- Friction: No reaction for 7.4 s after "start compare from rates"
- Slower: "expand visible fees" content 2.3 s to 5.3 s
- Slower: "expand visible fees" reaction 2.3 s to 5.3 s
- Slower: "expand product facts" content 0.0 s to 2.3 s
- Slower: "scroll product fees" content 0.7 s to 3.0 s
- Slower: "scroll product eligibility" content 0.7 s to 3.0 s
- Slower: Dropped frames 81% to 96% on "verify fixed was not applied"
- Slower: "start compare from rates" content 2.6 s to 7.4 s
- Slower: "start compare from rates" reaction 2.6 s to 7.4 s
- Slower: "select second comparison rate" content 0.0 s to 2.6 s

**Initial Rates readiness:** 31.2 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Product categories: 4 passed, 0 failed, 0 blocked
- Search and clear: 6 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3751 bytes, latest published run date 2026-11-29

Mode full | 119 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 16
Baseline 1.0.398
**Audit live: outcome failed | 930 s | audit log 849805 bytes (audit-log.txt) https://paste.c-net.org/8691eed8-4469-1bb5-6198-0e1de57e53e4 | debug log 5681629 bytes read from host https://paste.c-net.org/7a769b99-0d0d-5eac-bec4-b1c96d490a01**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 32021 | +28988 | 464/705 | 77 | 496 | 1 errors; start 2803ms; boot js-start 439914, layout-mounted 440522, cache-read 440875, hydrated 441401, splash-hide 441401, manifest 442525, resolved 442981, core-fetched 447598, core-saved 448532, pricing-wait-suitability 448865, search-index-idle 448865, details-start 449175, details-fetched 455924, rows-prepared 459821, detail-filters-idle 459821, leading-requested 459821, last-pricing 459821, suitability-built 460862, post-refresh-wait 461354, leading-scoped 463659, leading-page 463659, pricing-ready 470885, last-rows 470885, rates-ready 471163, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 221, pricing-scope-ms 10000, filter-runs 2, filter-rows 37735, filter-yields 8, filter-ms 175, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 27 |
| 2 | scroll rates 1 | 684 | -2808 | 36/56 | 77 | 697 |  |
| 3 | scroll rates 2 | 5592 | +4905 | 26/54 | 65 | 565 |  |
| 4 | scroll rates back | 684 | 0 |  |  | 559 |  |
| 5 | open product | 20 | -4 | 36/57 | 81 | 647 |  |
| 6 | scroll product | 707 | +17 | 32/57 | 81 | 648 |  |
| 7 | expand visible fees | 2198 | +2174 | 8/17 | 53 | 634 |  |
| 8 | expand product facts | 18 | +18 | 98/186 | 73 | 639 |  |
| 9 | scroll product fees | 736 | +3 | 11/30 | 57 | 634 |  |
| 10 | scroll product eligibility | 714 | -20 | 30/53 | 77 | 651 |  |
| 11 | expand eligibility | 0 | 0 | 219/307 | 77 | 632 |  |
| 12 | expand constraints | 18 | -4 | 8/14 | 65 | 629 |  |
| 13 | scroll product sources | 748 | +35 | 22/37 | 73 | 633 |  |
| 14 | back to rates | 25 | -5 | 13/23 | 73 | 627 |  |
| 15 | open lenders | 18 | -3 | 17/23 | 200 | 632 |  |
| 16 | scroll lenders | 791 | +100 | 20/22 | 133 | 631 |  |
| 17 | back from lenders | 19 | -6 | 7/8 | 150 | 630 |  |
| 18 | switch to savings | 18 | -6 | 48/72 | 85 | 642 |  |
| 19 | switch to home loans | 22 | +1 | 16/33 | 61 | 658 |  |
| 20 | open filters | 19 | -2 | 22/29 | 125 | 658 |  |
| 21 | close filters | 19 | -1 | 7/9 | 117 | 648 |  |
| 22 | open market | 20 | -2 | 16/34 | 53 | 651 |  |
| 23 | open rba | 2531 | -106 | 44/66 | 69 | 668 |  |
| 24 | scroll rba | 725 | +43 | 35/54 | 69 | 661 |  |
| 25 | back from rba | 20 | -10 | 10/20 | 48 | 662 |  |
| 26 | scroll market | 692 | -9 | 24/38 | 77 | 660 |  |
| 27 | open saved | 18 | -11 | 13/24 | 73 | 665 |  |
| 28 | return to rates | 19 | -3 | 19/36 | 77 | 666 |  |
| 29 | start category switch | 32 | -13201 |  |  | 666 |  |
| 30 | open term deposits | 19 | -8 | 44/65 | 77 | 690 |  |
| 31 | verify term deposit rates | 707 | -5 | 37/60 | 73 | 697 |  |
| 32 | restore home loans | 25 | +4 | 13/29 | 65 | 717 |  |
| 33 | start search from rates | 22 | -7 |  |  | 715 |  |
| 34 | open savings search | 20 | -1 | 15/31 | 57 | 744 |  |
| 35 | search Macquarie | 2061 | +452 | 67/74 | 150 | 766 | 1 errors |
| 36 | verify Macquarie result | 0 | 0 | 14/15 | 16 | 753 |  |
| 37 | clear query and restore results | 19 | -3 | 16/19 | 28 | 755 |  |
| 38 | return from savings search | 19 | -3 | 34/42 | 89 | 785 |  |
| 39 | start filter rollback | 22 | -16 | 12/16 | 30 | 776 |  |
| 40 | open mortgage filter draft | 36 | +14 | 27/29 | 150 | 784 |  |
| 41 | select fixed in draft | 18 | -4 | 12/14 | 109 | 733 |  |
| 42 | discard unsaved filter draft | 18 | -3 | 18/21 | 117 | 735 |  |
| 43 | verify fixed was not applied | 18 | -8 | 26/27 | 150 | 732 | 1 errors |
| 44 | close verified filter draft | 18 | -4 | 17/21 | 65 | 730 |  |
| 45 | start save from rates | 22 | -11 | 11/15 | 16 | 727 | 1 errors |
| 46 | open unsaved rate | 18 | -7 | 43/62 | 85 | 747 | 1 errors |
| 47 | save a rate | 19 | -3 | 7/15 | 57 | 744 | 1 errors |
| 48 | leave saved product | 18 | -14 | 12/24 | 65 | 745 |  |
| 49 | restart with a saved rate | 13891 | -7017 | 255/394 | 77 | 410 | 1 errors; start 4989ms; boot js-start 947494, layout-mounted 948222, hydrated 948281, cache-read 949828, core-ready 950449, rows-prepared 950598, search-index-idle 950598, detail-filters-idle 950598, leading-requested 950598, last-pricing 950598, splash-hide 950599, manifest 952316, resolved 952765, leading-scoped 956464, leading-page 956464, pricing-ready 957600, last-rows 957600, rates-ready 957842, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 93, pricing-scope-ms 5049, filter-runs 2, filter-rows 37735, filter-yields 8, filter-ms 154, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 22 |
| 50 | verify saved rate after restart | 23 | -9 | 16/35 | 81 | 431 |  |
| 51 | open product from saved rates | 23 | -9 | 40/64 | 77 | 595 |  |
| 52 | remove saved rate | 21 | -9 | 10/16 | 65 | 621 |  |
| 53 | leave removed product | 11063 | -9089 | 7/11 | 69 | 633 |  |
| 54 | follow browse rates recovery | 42 |  |  |  | 683 |  |
| 55 | start compare from rates | 4361 | +4336 | 14/29 | 61 | 696 |  |
| 56 | enter selection mode | 21 | -2657 | 12/17 | 65 | 709 |  |
| 57 | select first comparison rate | 19 | -4 | 7/14 | 48 | 698 |  |
| 58 | select second comparison rate | 19 | -11 | 10/16 | 53 | 697 |  |
| 59 | open two-rate comparison | 19 | -3 | 19/30 | 150 | 705 |  |
| 60 | return from two-rate comparison | 18 | -10 | 17/28 | 105 | 707 |  |
| 61 | cold start | 12627 | -2767 | 28/43 | 101 | 693 | 1 errors; start 3445ms; boot js-start 1083608, layout-mounted 1083799, hydrated 1083799, cache-read 1084857, core-ready 1085492, rows-prepared 1085612, search-index-idle 1085612, detail-filters-idle 1085612, leading-requested 1085612, last-pricing 1085612, splash-hide 1085614, manifest 1087477, resolved 1087786, leading-scoped 1088771, leading-page 1088771, pricing-ready 1089900, last-rows 1089900, rates-ready 1090139, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 61, pricing-scope-ms 2479, filter-runs 2, filter-rows 37735, filter-yields 8, filter-ms 148, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 22 |
| 62 | /browse | 28 | -2250 | 2/2 | 32 | 650 |  |
| 63 | /watchlist | 27 | 0 | 3/3 | 48 | 492 |  |
| 64 | /market | 23 | -6 | 12/19 | 57 | 503 |  |
| 65 | /tools | 21 | -3 |  |  | 569 |  |
| 66 | /trends | 2274 | -1782 | 23/37 | 77 | 595 |  |
| 67 | /search | 21 | -8 | 29/39 | 200 | 647 |  |
| 68 | /banks | 29 | -2 | 28/39 | 125 | 688 |  |
| 69 | /bank-rates | 21 | -5 | 16/26 | 65 | 686 |  |
| 70 | /categories | 27 | +1 | 34/53 | 73 | 684 |  |
| 71 | /catalogue | 23 | -2 | 30/41 | 105 | 705 |  |
| 72 | /compare | 27 | +3 | 12/16 | 133 | 681 |  |
| 73 | /matches | 22 | -8 | 29/43 | 85 | 703 |  |
| 74 | /calculator | 24 | -3 | 13/23 | 65 | 698 |  |
| 75 | /projections | 22 | -10 | 21/34 | 77 | 691 |  |
| 76 | /profile | 25 | -4 | 13/24 | 73 | 691 |  |
| 77 | /research | 26 | -6 | 14/30 | 73 | 700 |  |
| 78 | /rba | 23 | -6 | 13/23 | 81 | 711 |  |
| 79 | /rba-response | 22 | -1 | 16/34 | 48 | 714 |  |
| 80 | /settings | 27 | +2 | 15/30 | 65 | 720 |  |
| 81 | /about | 23 | -5 | 12/24 | 61 | 719 |  |
| 82 | /terms | 23 | -4 | 12/24 | 69 | 721 |  |
| 83 | /privacy | 23 | -8 |  |  | 720 |  |
| 84 | /third-party-notices | 23 | -5 | 15/25 | 81 | 723 |  |
| 85 | /node | 26 | -6 | 29/42 | 93 | 758 |  |
| 86 | /passthrough | 34 | +3 | 34/52 | 77 | 727 |  |
| 87 | /calculation-receipt | 25 | -6 | 11/24 | 69 | 720 |  |
| 88 | /rate-receipt | 23 | -2 | 8/10 | 77 | 721 |  |
| 89 | warm resume | 669 | -286 | 4/4 | 53 | 720 |  |
| 90 | cold relaunch | 12492 | -3486 | 26/36 | 450 | 608 | 1 errors; start 3563ms; boot js-start 1306977, layout-mounted 1307152, hydrated 1307181, cache-read 1308268, core-ready 1308873, rows-prepared 1308986, search-index-idle 1308986, detail-filters-idle 1308986, leading-requested 1308986, last-pricing 1308986, splash-hide 1308988, manifest 1310142, resolved 1310951, leading-scoped 1311969, leading-page 1311969, pricing-ready 1313002, last-rows 1313002, rates-ready 1313238, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 65, pricing-scope-ms 2858, filter-runs 2, filter-rows 37735, filter-yields 8, filter-ms 147, sort-runs 1, sort-rows 2150, sort-yields 1, sort-ms 19 |
| 91 | about | 19 | -17 | 12/22 | 73 | 420 |  |
| 92 | audit screen | 19 | -2 | 106/214 | 57 | 627 |  |
| 93 | audit 0 min | 0 | 0 | 22/25 | 89 | 789 |  |
| 94 | audit 2 min | 0 | 0 | 1214/1424 | 101 | 1042 | 80 errors |
| 95 | audit 4 min | 0 | 0 | 903/1110 | 101 | 1076 | 80 errors |
| 96 | audit 5 min | 0 | 0 | 874/1051 | 101 | 1125 | 80 errors |
| 97 | audit 7 min | 0 | 0 | 710/815 | 109 | 1228 | 80 errors |
| 98 | audit 8 min | 0 |  | 622/772 | 97 | 1309 | 80 errors |
| 99 | audit 9 min | 0 | 0 | 914/1103 | 101 | 1399 | 80 errors |
| 100 | audit 11 min | 0 |  | 161/200 | 97 | 1379 | 80 errors |
| 101 | audit 13 min | 0 | 0 | 182/220 | 34 | 1424 |  |
| 102 | audit 14 min | 0 |  | 130/167 | 46 | 1277 |  |
| 103 | audit 15 min | 0 | 0 | 33/48 | 77 | 1408 |  |
| 104 | audit finished | 0 | 0 | 81/171 | 65 | 1409 |  |
| 105 | audit result 1 | 0 | 0 |  |  | 1401 |  |
| 106 | audit result 2 | 0 | 0 |  |  | 1404 |  |
| 107 | audit result 3 | 0 | 0 |  |  | 1402 |  |
| 108 | audit result 4 | 0 | 0 |  |  | 1402 |  |
| 109 | audit result 5 | 0 | 0 |  |  | 1404 |  |
| 110 | audit result 6 | 0 | 0 |  |  | 1402 |  |
| 111 | audit result 7 | 0 | 0 |  |  | 1405 |  |
| 112 | audit result 8 | 0 | 0 |  |  | 1403 |  |
| 113 | audit result 9 | 0 | 0 |  |  | 1403 |  |
| 114 | audit result 10 | 0 | 0 |  |  | 1407 |  |
| 115 | audit result 11 | 0 | 0 |  |  | 1405 |  |
| 116 | audit result 12 | 0 | 0 |  |  | 1407 |  |
| 117 | about for debug log | 3084 | -265 | 17/32 | 57 | 1275 |  |
| 118 | debug log screen | 0 | 0 | 100/224 | 57 | 1269 |  |
| 119 | debug log uploaded | 0 | 0 | 23/33 | 150 | 1514 |  |

## Errors

### 1 open app
```
11-28 16:35:02.046 E/australianrates(11472): Not starting debugger since process cannot load the jdwp agent.
```

### 35 search Macquarie
```
11-28 16:41:43.076 E/FrameTracker(11472): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 43 verify fixed was not applied
```
11-28 16:42:43.917 E/FrameTracker(11472): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 45 start save from rates
```
11-28 16:43:00.439 E/FrameTracker(11472): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 46 open unsaved rate
```
11-28 16:43:05.800 E/ImeBackDispatcher(11472): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 179696021
```

### 47 save a rate
```
11-28 16:43:16.364 E/FrameTracker(11472): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 49 restart with a saved rate
```
11-28 16:43:29.691 E/australianrates(17170): Not starting debugger since process cannot load the jdwp agent.
```

### 61 cold start
```
11-28 16:45:46.169 E/australianrates(18740): Not starting debugger since process cannot load the jdwp agent.
```

### 90 cold relaunch
```
11-28 16:49:29.736 E/australianrates(21879): Not starting debugger since process cannot load the jdwp agent.
```

### 94 audit 2 min
```
11-28 16:50:39.539 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":7025.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:manifest:fetched:ms":289.6,"liveStage:dates-index:fetched:ms":217.3,"liveStage:revision:verified:ms":88.1,"liveStage:Core asset:downloaded:ms":137.6,"liveStage:Core asset:hash-verified:ms":6.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":146.8,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":205.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":499.4,"liveStage:Details asset:downloaded:ms":804.3,"liveStage:Details asset:hash-verified:ms":23.4,"liveS…
11-28 16:50:39.541 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:50:39.541 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:50:39.541 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:50:39.541 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:50:39.541 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:50:39.541 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:50:39.541 E/unknown:ReactNative(21879): _next@1:595083
```

### 95 audit 4 min
```
11-28 16:53:10.771 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":9125.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-21","renderRevisionAfter":"state-27","actionMs":127.1,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActi…
11-28 16:53:10.772 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:53:10.772 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:53:10.772 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:53:10.772 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:53:10.772 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:53:10.772 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:53:10.772 E/unknown:ReactNative(21879): _next@1:595083
```

### 96 audit 5 min
```
11-28 16:54:45.538 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1663.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/IMB%20Bank%7CTSA-6-1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CChristmas%20Club%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevis…
11-28 16:54:45.539 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:54:45.539 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:54:45.539 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:54:45.539 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:54:45.539 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:54:45.539 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:54:45.539 E/unknown:ReactNative(21879): _next@1:595083
```

### 97 audit 7 min
```
11-28 16:56:17.952 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-first-pass.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (first-pass)","kind":"journey","status":"fail","durationMs":1332.1,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":445.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":171.4,"forwardWo…
11-28 16:56:17.954 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:56:17.954 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:56:17.954 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:56:17.954 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:56:17.954 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:56:17.954 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:56:17.954 E/unknown:ReactNative(21879): _next@1:595083
```

### 98 audit 8 min
```
11-28 16:57:59.136 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":1122.3,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":15,"actionRevisionAfter":16,"actionMs":278.5,"preActionWaitMs":4.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0…
11-28 16:57:59.137 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:57:59.137 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:57:59.137 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:57:59.137 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:57:59.137 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:57:59.137 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:57:59.137 E/unknown:ReactNative(21879): _next@1:595083
```

### 99 audit 9 min
```
11-28 16:59:09.767 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1615.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/IMB%20Bank%7CTSA-6-1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CChristmas%20Club%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore"…
11-28 16:59:09.772 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 16:59:09.772 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 16:59:09.772 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 16:59:09.772 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 16:59:09.772 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 16:59:09.772 E/unknown:ReactNative(21879): _construct@1:164095
11-28 16:59:09.772 E/unknown:ReactNative(21879): _next@1:595083
```

### 100 audit 11 min
```
11-28 17:00:44.736 E/ReactNativeJS(21879): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx0nc8td-df24fb2b929473d9","check":{"id":"deep-repeat.redirect.tab-trends.redirect.tab-trends.verify","label":"redirect.tab-trends: redirect.tab-trends.verify (repeat)","kind":"journey","status":"fail","durationMs":1383.3,"metrics":{"journeyId":"redirect.tab-trends.redirect.tab-trends.verify","journeyLabel":"redirect.tab-trends: redirect.tab-trends.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-trends","semanticActionId":"redirect.tab-trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":174.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":550.6,"forwardWorkMs":550.6,"navigationComm…
11-28 17:00:44.737 E/unknown:ReactNative(21879): ?anon_0_@1:3713110
11-28 17:00:44.737 E/unknown:ReactNative(21879): ?anon_0_@1:3718910
11-28 17:00:44.737 E/unknown:ReactNative(21879): SyntheticError@1:163232
11-28 17:00:44.737 E/unknown:ReactNative(21879): Wrapper@1:163747
11-28 17:00:44.737 E/unknown:ReactNative(21879): _callSuper@1:148620
11-28 17:00:44.737 E/unknown:ReactNative(21879): _construct@1:164095
11-28 17:00:44.737 E/unknown:ReactNative(21879): _next@1:595083
```
