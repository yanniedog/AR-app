# App explorer: 1.0.489 (545)

**Real-use session FAIL vs 1.0.488: 1 broken, 10 friction, 6 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 6.4 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 6.0 s after "start search from rates"
- Friction: No reaction for at least 5.9 s after "start filter rollback"
- Friction: No reaction for at least 5.3 s after "start save from rates"
- Friction: No reaction for at least 5.8 s after "start compare from rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand product facts" content 0.0 s to 2.3 s
- Slower: "scroll product fees" content 0.8 s to 3.0 s
- Slower: "scroll product eligibility" content 0.8 s to 3.1 s
- Slower: "open product from saved rates" content 0.0 s to 5.4 s
- Slower: "remove saved rate" content 2.4 s to 6.6 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 68.1 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 137 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 15
Baseline 1.0.488
**Audit live: outcome failed | 797 s | audit log 864281 bytes (audit-log.txt) https://paste.c-net.org/036fa7c7-5284-74d3-fe87-338019c41a1f | debug log 5801711 bytes read from host https://paste.c-net.org/f6b2db35-0f91-e3c9-70e6-456f17c7f953**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53066 | +50073 | 1106/1754 | 77 | 504 | 1 UI dump failures; 1 errors; start 4075ms |
| 2 | scroll rates 1 | 854 | +70 | 33/59 | 69 | 496 | boot js-start 78579, layout-mounted 78980, cache-read 79327, hydrated 79812, splash-hide 79812, manifest 81528, resolved 82118, core-fetched 93073, core-saved 94632, pricing-wait-suitability 95175, search-index-idle 95175, details-start 96063, details-fetched 112813, rows-prepared 128627, detail-filters-idle 128627, leading-requested 128627, last-pricing 128627, leading-scoped 137478, leading-page 137478, suitability-built 137665, post-refresh-wait 138100, pricing-ready 146277, last-rows 146277, rates-ready 146682, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 213, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14098, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 138, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 39 |
| 3 | scroll rates 2 | 799 | -104 | 24/39 | 85 | 544 |  |
| 4 | scroll rates back | 697 | -10 | 7/16 | 44 | 543 |  |
| 5 | open product | 39 | 0 | 35/59 | 81 | 631 |  |
| 6 | scroll product | 792 | -15 | 32/56 | 69 | 651 |  |
| 7 | expand visible fees | 56 | -4514 | 7/14 | 61 | 645 |  |
| 8 | expand product facts | 39 | +25 | 70/136 | 73 | 672 |  |
| 9 | scroll product fees | 732 | -87 | 28/58 | 69 | 675 |  |
| 10 | scroll product eligibility | 779 | +16 | 18/41 | 61 | 650 |  |
| 11 | expand eligibility | 13 | -25 | 188/338 | 69 | 642 |  |
| 12 | expand constraints | 13 | -20 | 189/336 | 69 | 646 |  |
| 13 | scroll product sources | 772 | +51 | 21/37 | 65 | 636 |  |
| 14 | back to rates | 43 | -1 | 12/26 | 61 | 660 |  |
| 15 | open lenders | 38 | -2311 | 18/22 | 150 | 643 |  |
| 16 | scroll lenders | 829 | -65 | 24/26 | 109 | 640 |  |
| 17 | back from lenders | 43 | +9 | 8/9 | 85 | 643 |  |
| 18 | switch to savings and see a priced account | 39 | -11 | 30/57 | 73 | 659 |  |
| 19 | switch to term deposits and see a priced offer | 37 | 0 | 48/80 | 77 | 659 |  |
| 20 | switch to home loans | 57 | +14 | 14/29 | 48 | 672 |  |
| 21 | open filters | 35 | -5 | 21/25 | 150 | 668 |  |
| 22 | close filters | 47 | +1 | 9/12 | 101 | 669 |  |
| 23 | open market | 39 | +2 | 18/32 | 53 | 671 |  |
| 24 | open rba | 2509 | -25 | 14/30 | 53 | 687 |  |
| 25 | scroll rba | 768 | +23 | 28/61 | 53 | 681 |  |
| 26 | back from rba | 41 | -9 | 10/20 | 48 | 681 |  |
| 27 | scroll market | 763 | +31 | 25/53 | 61 | 680 |  |
| 28 | open saved | 36 | -18 | 6/16 | 57 | 684 |  |
| 29 | return to rates | 38 | -3 | 15/34 | 53 | 685 |  |
| 30 | verify Income Plus rate history | 3646 | +3587 | 27/51 | 65 | 705 |  |
| 31 | start category switch | 58 | -16 | 14/29 | 65 | 715 |  |
| 32 | open term deposits | 40 | -3 | 10/29 | 61 | 710 |  |
| 33 | verify term deposit rates | 794 | -63 | 26/59 | 69 | 715 |  |
| 34 | inspect term deposit quote | 50 | +10 | 233/421 | 73 | 760 |  |
| 35 | return from term deposit quote | 159 | -72 | 45/80 | 77 | 798 |  |
| 36 | restore home loans | 39 | -3 | 10/27 | 44 | 766 |  |
| 37 | start search from rates | 44 | -4 | 2/2 | 16 | 763 |  |
| 38 | open savings search | 39 | -35 | 14/30 | 65 | 778 |  |
| 39 | inspect savings quote | 41 | -6 | 230/409 | 81 | 859 |  |
| 40 | return from savings quote | 149 | -92 | 40/76 | 69 | 843 |  |
| 41 | search Macquarie | 2377 | +779 | 68/84 | 150 | 836 |  |
| 42 | verify Macquarie result | 14 | -1 | 11/15 | 16 | 816 | 1 errors |
| 43 | clear query and restore results | 42 | +4 | 39/49 | 125 | 815 |  |
| 44 | return from savings search | 58 | +18 | 29/40 | 77 | 754 |  |
| 45 | start filter rollback | 47 | -8 | 13/21 | 16 | 765 |  |
| 46 | open mortgage filter draft | 38 | 0 | 21/28 | 150 | 754 |  |
| 47 | select fixed in draft | 42 | +5 | 10/12 | 97 | 752 |  |
| 48 | discard unsaved filter draft | 42 | +6 | 11/13 | 69 | 754 |  |
| 49 | verify fixed was not applied | 42 | +2 | 21/26 | 250 | 757 |  |
| 50 | close verified filter draft | 32 | -8 | 11/13 | 101 | 756 |  |
| 51 | start save from rates | 50 | +2 | 16/19 | 16 | 768 | 1 errors |
| 52 | open unsaved rate | 37 | -8 | 55/95 | 77 | 799 | 1 errors |
| 53 | save a rate | 34 | -14 | 8/15 | 53 | 773 | 1 errors |
| 54 | leave saved product | 37 | -7 | 12/25 | 48 | 774 |  |
| 55 | restart with a saved rate | 14426 | -6889 | 203/341 | 73 | 393 | 1 errors; start 5393ms; boot js-start 718576, layout-mounted 719091, hydrated 720057, cache-read 720907, core-ready 721469, rows-prepared 721608, search-index-idle 721608, detail-filters-idle 721608, leading-requested 721608, last-pricing 721608, splash-hide 721609, manifest 723342, resolved 723799, leading-scoped 725292, leading-page 725292, pricing-ready 725865, last-rows 725865, rates-ready 728980, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4395, filter-runs 3, filter-rows 50434, filter-yields 11, filter-cancels 1, filter-ms 909, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 43 |
| 56 | verify saved rate after restart | 36 | -7 | 18/34 | 65 | 425 |  |
| 57 | open product from saved rates | 2209 | +2166 | 40/65 | 69 | 477 |  |
| 58 | remove saved rate | 4571 | +4528 | 7/16 | 48 | 485 |  |
| 59 | leave removed product | 36 | -4454 | 5/11 | 65 | 474 |  |
| 60 | follow browse rates recovery | 34 | -8 | 15/25 | 53 | 481 |  |
| 61 | start compare from rates | 74 | +25 | 2/2 | 16 | 487 |  |
| 62 | enter selection mode | 38 | -2 | 8/12 | 77 | 485 |  |
| 63 | select first comparison rate | 35 | -3 | 9/14 | 53 | 484 |  |
| 64 | select second comparison rate | 38 | -4 | 8/14 | 73 | 485 |  |
| 65 | open two-rate comparison | 52 | +4 | 19/35 | 101 | 502 |  |
| 66 | return from two-rate comparison | 42 | -1 | 20/32 | 69 | 500 |  |
| 67 | open savings profile | 48 | -3 | 15/26 | 77 | 508 |  |
| 68 | open savings features | 42 | +3 | 19/22 | 200 | 497 |  |
| 69 | require Card access | 39 | -36 | 12/16 | 77 | 522 |  |
| 70 | require PayID | 37 | -13 |  |  | 517 |  |
| 71 | require Unlimited transactions | 38 |  | 20/29 | 85 | 568 |  |
| 72 | require Bill payment | 37 |  | 6/8 | 93 | 554 |  |
| 73 | save four savings features | 40 |  | 16/21 | 105 | 555 |  |
| 74 | open savings rate kinds | 35 |  | 14/15 | 150 | 556 |  |
| 75 | choose ongoing savings | 40 |  | 28/37 | 89 | 587 |  |
| 76 | reconcile saved savings matches | 2309 |  | 24/42 | 61 | 585 |  |
| 77 | narrow saved accounts to an empty search | 4861 |  | 98/110 | 121 | 582 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 94 | +50 | 40/58 | 57 | 601 | 1 errors |
| 79 | clear audit requirements | 38 | +20 | 29/57 | 69 | 596 |  |
| 80 | leave savings profile | 53 |  |  |  | 596 |  |
| 81 | cold start | 9560 | -561 | 23/37 | 250 | 365 | 1 errors; start 3766ms; boot js-start 983344, layout-mounted 983523, hydrated 983583, cache-read 984834, core-ready 985396, rows-prepared 985518, search-index-idle 985518, detail-filters-idle 985518, leading-requested 985518, last-pricing 985519, splash-hide 985519, manifest 986803, leading-scoped 987240, leading-page 987240, resolved 987595, pricing-ready 987901, last-rows 987901, rates-ready 988183, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1140, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 155, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 40 |
| 82 | /browse | 53 | -2271 | 4/4 | 32 | 392 |  |
| 83 | /watchlist | 43 | -1 | 5/6 | 32 | 451 |  |
| 84 | /market | 53 | +1 |  |  | 438 |  |
| 85 | /tools | 2232 | +2188 | 18/31 | 97 | 437 |  |
| 86 | /trends | 40 | -1 | 24/38 | 129 | 457 |  |
| 87 | /search | 4520 | +4481 | 27/41 | 129 | 501 |  |
| 88 | /banks | 40 | -158 | 31/52 | 69 | 504 |  |
| 89 | /bank-rates | 41 | -10 | 18/29 | 57 | 489 |  |
| 90 | /categories | 44 | -3895 | 32/50 | 89 | 542 |  |
| 91 | /catalogue | 49 | -1 | 33/48 | 93 | 555 |  |
| 92 | /compare | 44 | +3 | 14/17 | 125 | 532 |  |
| 93 | /matches | 46 | -3044 | 33/50 | 77 | 522 |  |
| 94 | /calculator | 46 | +4 | 13/24 | 97 | 521 |  |
| 95 | /projections | 48 | 0 | 22/39 | 105 | 534 |  |
| 96 | /profile | 43 | -5 | 16/27 | 57 | 517 |  |
| 97 | /research | 44 | +4 | 18/31 | 69 | 518 |  |
| 98 | /rba | 54 | +13 | 13/27 | 53 | 544 |  |
| 99 | /rba-response | 48 | +6 | 16/37 | 65 | 547 |  |
| 100 | /settings | 42 | -5 | 24/43 | 53 | 546 |  |
| 101 | /about | 48 | +3 | 13/27 | 61 | 564 |  |
| 102 | /terms | 60 | +4 | 15/23 | 61 | 560 |  |
| 103 | /privacy | 46 | +4 | 2/2 | 16 | 566 |  |
| 104 | /third-party-notices | 57 | +8 | 16/28 | 69 | 570 |  |
| 105 | /node | 44 | -6 | 32/51 | 73 | 586 |  |
| 106 | /passthrough | 46 | -2912 | 34/49 | 85 | 557 |  |
| 107 | /calculation-receipt | 45 | -4 | 16/28 | 73 | 561 |  |
| 108 | /rate-receipt | 46 | +1 | 6/12 | 48 | 555 |  |
| 109 | warm resume | 590 | +321 | 5/5 | 101 | 563 |  |
| 110 | cold relaunch | 9551 | -735 | 34/51 | 69 | 378 | 1 errors; start 3695ms; boot js-start 1240918, layout-mounted 1241132, hydrated 1241133, cache-read 1242405, core-ready 1242954, rows-prepared 1243069, search-index-idle 1243069, detail-filters-idle 1243069, leading-requested 1243069, last-pricing 1243069, splash-hide 1243072, manifest 1244592, resolved 1245189, leading-scoped 1245510, leading-page 1245510, pricing-ready 1246783, last-rows 1246783, rates-ready 1247063, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2089, filter-runs 2, filter-rows 37686, filter-yields 8, filter-ms 176, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 21 |
| 111 | about | 46 | -9 | 11/22 | 150 | 392 |  |
| 112 | audit screen | 37 | -3 | 94/226 | 53 | 442 |  |
| 113 | audit 0 min | 0 | 0 | 27/29 | 93 | 713 |  |
| 114 | audit 2 min | 0 |  | 1320/1579 | 101 | 838 | 80 errors |
| 115 | audit 4 min | 0 | 0 | 758/913 | 101 | 919 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 715/874 | 93 | 1078 | 80 errors |
| 117 | audit 6 min | 0 |  | 624/721 | 109 | 1026 | 80 errors |
| 118 | audit 8 min | 0 |  | 844/999 | 105 | 1049 | 80 errors |
| 119 | audit 10 min | 0 | 0 | 1029/1273 | 101 | 1112 | 80 errors |
| 120 | audit 11 min | 0 |  | 197/252 | 34 | 1152 |  |
| 121 | audit 12 min | 0 | 0 | 44/57 | 69 | 1157 |  |
| 122 | audit finished | 0 | 0 | 107/232 | 61 | 1217 |  |
| 123 | audit result 1 | 0 | 0 |  |  | 1213 |  |
| 124 | audit result 2 | 0 | 0 |  |  | 1212 |  |
| 125 | audit result 3 | 0 | 0 |  |  | 1215 |  |
| 126 | audit result 4 | 0 | 0 |  |  | 1213 |  |
| 127 | audit result 5 | 0 | 0 |  |  | 1213 |  |
| 128 | audit result 6 | 0 | 0 |  |  | 1216 |  |
| 129 | audit result 7 | 0 | 0 |  |  | 1214 |  |
| 130 | audit result 8 | 0 | 0 |  |  | 1217 |  |
| 131 | audit result 9 | 0 | 0 |  |  | 1215 |  |
| 132 | audit result 10 | 0 | 0 |  |  | 1215 |  |
| 133 | audit result 11 | 0 | 0 |  |  | 1217 |  |
| 134 | audit result 12 | 0 | 0 |  |  | 1215 |  |
| 135 | about for debug log | 55 | -4162 | 16/25 | 65 | 1246 |  |
| 136 | debug log screen | 15 | -5 | 88/224 | 48 | 1236 |  |
| 137 | debug log uploaded | 0 | 0 | 21/31 | 77 | 1275 |  |

## Errors

### 1 open app
```
12-05 13:30:39.409 E/australianrates( 5074): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 13:39:42.999 E/FrameTracker( 5074): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 13:40:58.051 E/FrameTracker( 5074): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 13:41:00.029 E/ImeBackDispatcher( 5074): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 77487058
```

### 53 save a rate
```
12-05 13:41:10.599 E/FrameTracker( 5074): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 13:41:20.536 E/australianrates(13237): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 13:44:59.127 E/FrameTracker(13237): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 13:45:46.126 E/australianrates(16649): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 13:50:03.600 E/australianrates(19971): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 13:51:13.878 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6768.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":201.2,"liveStage:revision:verified:ms":47.8,"liveStage:Core asset:downloaded:ms":337.7,"liveStage:Core asset:hash-verified:ms":13.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":147.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":177.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":571.8,"liveStage:Details asset:downloaded:ms":827,"liveStage:Details asset:hash-verified:ms":18.4,"liveStage:Details asset:native-inflated-and-te…
12-05 13:51:13.880 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:51:13.880 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:51:13.880 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:51:13.880 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:51:13.880 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:51:13.880 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:51:13.880 E/unknown:ReactNative(19971): _next@1:595393
```

### 115 audit 4 min
```
12-05 13:53:48.524 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":1633.7,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-1","actionMs":252,"preActionWaitMs":145.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"rep…
12-05 13:53:48.526 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:53:48.526 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:53:48.526 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:53:48.526 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:53:48.526 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:53:48.526 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:53:48.526 E/unknown:ReactNative(19971): _next@1:595393
```

### 116 audit 5 min
```
12-05 13:55:02.191 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1000.3,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":264.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":85.3,"forwardWorkMs":85.3,"navigationCommitMs":0.1,"firstReadyFrameMs":85.2,"firstRead…
12-05 13:55:02.192 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:55:02.192 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:55:02.192 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:55:02.192 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:55:02.192 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:55:02.192 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:55:02.192 E/unknown:ReactNative(19971): _next@1:595393
```

### 117 audit 6 min
```
12-05 13:56:39.808 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":1400.9,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":70.1,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"s…
12-05 13:56:39.809 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:56:39.809 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:56:39.809 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:56:39.809 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:56:39.809 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:56:39.809 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:56:39.809 E/unknown:ReactNative(19971): _next@1:595393
```

### 118 audit 8 min
```
12-05 13:57:41.034 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":9395.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":649.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":8079,"forwardWorkMs":8079,"navigationCommitMs":240.4,"firstReadyFrameMs":7838.6,"firstReady…
12-05 13:57:41.035 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:57:41.035 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:57:41.035 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:57:41.035 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:57:41.035 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:57:41.035 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:57:41.035 E/unknown:ReactNative(19971): _next@1:595393
```

### 119 audit 10 min
```
12-05 13:59:15.124 E/ReactNativeJS(19971): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxah0gwn-91e201e0195349a3","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":980.8,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":290.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":27.3,"forwardWorkMs":27.3,"navigationCommitMs":0,"firstReadyFrameMs":27.3,"firstReadyFrameObserved"…
12-05 13:59:15.125 E/unknown:ReactNative(19971): ?anon_0_@1:3768671
12-05 13:59:15.125 E/unknown:ReactNative(19971): ?anon_0_@1:3774571
12-05 13:59:15.125 E/unknown:ReactNative(19971): SyntheticError@1:163540
12-05 13:59:15.125 E/unknown:ReactNative(19971): Wrapper@1:164055
12-05 13:59:15.125 E/unknown:ReactNative(19971): _callSuper@1:148928
12-05 13:59:15.125 E/unknown:ReactNative(19971): _construct@1:164403
12-05 13:59:15.125 E/unknown:ReactNative(19971): _next@1:595393
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 44
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 330, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4713, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

