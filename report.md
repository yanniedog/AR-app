# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 1 broken, 9 friction, 3 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.9 s after "scroll rates back"
- Friction: No reaction for at least 5.2 s after "scroll product sources"
- Friction: No reaction for at least 5.0 s after "start search from rates"
- Friction: No reaction for at least 5.8 s after "start filter rollback"
- Friction: No reaction for at least 5.0 s after "start save from rates"
- Friction: No reaction for at least 5.6 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "expand visible fees" content 2.4 s to 4.9 s
- Slower: "open product from saved rates" content 0.1 s to 5.0 s
- Slower: "open savings rate kinds" content 0.0 s to 7.8 s

**Initial Rates readiness:** 59.8 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #137 debug log screen: 58.4 s observed loading
- #136 about for debug log: 17.2 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 138 steps | crashes 0 | step failures 2 | settle timeouts 2 | steps with JS/native errors 16
Baseline 1.0.490
**Audit live: outcome failed | 849 s | audit log 863849 bytes (audit-log.txt) https://paste.c-net.org/aacb3833-f645-f82d-b241-65379b75b98b | debug log none**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53015 | +1185 | 882/1520 | 73 | 514 | 1 UI dump failures; 1 errors; start 4224ms |
| 2 | scroll rates 1 | 824 | -33 | 26/46 | 69 | 537 | boot js-start 65877, layout-mounted 66176, cache-read 66393, hydrated 66622, splash-hide 66881, manifest 68147, resolved 68825, core-fetched 79342, core-saved 81731, pricing-wait-suitability 82404, search-index-idle 82404, details-start 83748, details-fetched 101128, rows-prepared 108284, detail-filters-idle 108284, leading-requested 108284, last-pricing 108284, suitability-built 108967, post-refresh-wait 109734, leading-scoped 114468, leading-page 114468, pricing-ready 125125, last-rows 125125, rates-ready 125699, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 184, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15684, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 236, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 50 |
| 3 | scroll rates 2 | 770 | -61 | 16/25 | 57 | 584 |  |
| 4 | scroll rates back | 694 | -1 | 5/16 | 32 | 563 |  |
| 5 | open product | 35 | -5 | 14/31 | 61 | 570 |  |
| 6 | scroll product | 775 | +12 | 41/87 | 65 | 656 |  |
| 7 | expand visible fees | 2237 | +2187 | 6/18 | 40 | 664 |  |
| 8 | expand product facts | 36 | -6 | 58/133 | 65 | 658 |  |
| 9 | scroll product fees | 767 | +61 | 24/66 | 65 | 680 |  |
| 10 | scroll product eligibility | 738 | 0 | 15/41 | 65 | 654 |  |
| 11 | expand eligibility | 11 | -2 | 178/358 | 65 | 654 |  |
| 12 | expand constraints | 10 | -5 | 160/380 | 61 | 658 |  |
| 13 | scroll product sources | 735 | -63 | 19/40 | 61 | 645 |  |
| 14 | back to rates | 44 | 0 | 9/24 | 57 | 681 |  |
| 15 | open lenders | 32 | -7 | 18/25 | 150 | 662 |  |
| 16 | scroll lenders | 705 | -48 | 23/26 | 97 | 659 |  |
| 17 | back from lenders | 33 | -4 | 6/8 | 101 | 663 |  |
| 18 | switch to savings and see a priced account | 78 | +29 | 35/71 | 69 | 683 |  |
| 19 | switch to term deposits and see a priced offer | 32 | -10 | 36/75 | 65 | 702 |  |
| 20 | switch to home loans | 35 | -5 | 12/34 | 44 | 726 |  |
| 21 | open filters | 29 | -28 | 20/29 | 129 | 728 |  |
| 22 | close filters | 30 | -7 | 5/10 | 125 | 713 |  |
| 23 | open market | 30 | -11 | 18/32 | 48 | 685 |  |
| 24 | open rba | 2387 | -131 | 13/31 | 42 | 699 |  |
| 25 | scroll rba | 790 | -26 | 24/62 | 53 | 692 |  |
| 26 | back from rba | 39 | -5 | 5/21 | 40 | 692 |  |
| 27 | scroll market | 740 | -48 | 21/54 | 57 | 692 |  |
| 28 | open saved | 33 | -12 | 13/26 | 65 | 694 |  |
| 29 | return to rates | 36 | -5 | 12/32 | 53 | 696 |  |
| 30 | verify Income Plus rate history | 66 | +3 | 12/27 | 57 | 719 |  |
| 31 | start category switch | 41 | -8 | 12/29 | 61 | 703 |  |
| 32 | open term deposits | 36 | -6 | 12/32 | 46 | 711 |  |
| 33 | verify term deposit rates | 760 | -46 | 24/59 | 61 | 712 |  |
| 34 | inspect term deposit quote | 29 | -17 | 15/33 | 53 | 716 |  |
| 35 | return from term deposit quote | 34 | -8 | 11/24 | 57 | 715 |  |
| 36 | restore home loans | 36 | -17 | 10/31 | 46 | 724 |  |
| 37 | start search from rates | 39 | -8 | 1/2 | 16 | 728 |  |
| 38 | open savings search | 114 | +72 | 14/27 | 53 | 731 |  |
| 39 | inspect savings quote | 34 | -7 | 16/30 | 48 | 732 |  |
| 40 | return from savings quote | 34 | -6 | 11/27 | 48 | 730 |  |
| 41 | search Macquarie | 1482 | -34 | 55/64 | 150 | 760 |  |
| 42 | verify Macquarie result | 12 | -3 | 10/15 | 16 | 744 |  |
| 43 | clear query and restore results | 30 | -10 | 34/43 | 125 | 755 |  |
| 44 | return from savings search | 32 | -9 | 29/39 | 65 | 765 |  |
| 45 | start filter rollback | 38 | -11 | 16/20 | 16 | 775 |  |
| 46 | open mortgage filter draft | 48 | +8 | 22/30 | 150 | 764 |  |
| 47 | select fixed in draft | 29 | -10 | 8/11 | 150 | 762 |  |
| 48 | discard unsaved filter draft | 28 | -18 | 11/14 | 97 | 767 |  |
| 49 | verify fixed was not applied | 37 | -2 | 26/29 | 200 | 772 |  |
| 50 | close verified filter draft | 30 | -9 | 10/13 | 109 | 771 | 1 errors |
| 51 | start save from rates | 45 | -28 | 13/18 | 16 | 799 |  |
| 52 | open unsaved rate | 31 | -12 | 18/33 | 81 | 778 | 2 errors |
| 53 | save a rate | 42 | +4 | 7/16 | 48 | 775 | 1 errors |
| 54 | leave saved product | 35 | -9 | 10/25 | 53 | 778 |  |
| 55 | restart with a saved rate | 13358 | +6842 | 177/328 | 69 | 387 | 1 errors; start 5230ms; boot js-start 670470, layout-mounted 670915, hydrated 671556, cache-read 672227, core-ready 672774, rows-prepared 672897, search-index-idle 672897, detail-filters-idle 672897, leading-requested 672897, last-pricing 672898, splash-hide 672899, manifest 674120, leading-scoped 675646, leading-page 675646, resolved 676129, pricing-ready 679099, last-rows 679099, rates-ready 679332, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 60, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3872, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 142, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 21 |
| 56 | verify saved rate after restart | 35 | -43 | 16/34 | 69 | 455 |  |
| 57 | open product from saved rates | 2178 | +2121 | 14/31 | 65 | 455 |  |
| 58 | remove saved rate | 38 | -11 | 7/15 | 57 | 448 |  |
| 59 | leave removed product | 30 | -13 | 6/11 | 53 | 448 |  |
| 60 | follow browse rates recovery | 35 | -4 | 12/29 | 61 | 455 |  |
| 61 | start compare from rates | 47 | -2 | 2/2 | 16 | 476 |  |
| 62 | enter selection mode | 31 | -10 | 8/16 | 48 | 464 |  |
| 63 | select first comparison rate | 38 | -2 | 9/14 | 48 | 461 |  |
| 64 | select second comparison rate | 48 | +7 | 9/16 | 57 | 463 |  |
| 65 | open two-rate comparison | 48 | -6 | 16/30 | 150 | 479 |  |
| 66 | return from two-rate comparison | 34 | -10 | 17/31 | 77 | 479 |  |
| 67 | open savings profile | 41 | -10 | 14/28 | 77 | 499 |  |
| 68 | open savings features | 32 | -7 | 19/22 | 250 | 477 |  |
| 69 | require Card access | 37 | -4 | 11/14 | 81 | 494 |  |
| 70 | require PayID | 36 | -13 |  |  | 497 |  |
| 71 | require Unlimited transactions | 37 | -1 | 22/31 | 69 | 535 |  |
| 72 | require Bill payment | 43 | +4 | 12/15 | 77 | 532 |  |
| 73 | save four savings features | 36 | -5 | 11/16 | 129 | 530 |  |
| 74 | open savings rate kinds | 4377 | +4328 | 19/23 | 150 | 536 |  |
| 75 | choose ongoing savings | 32 | -11 | 17/23 | 89 | 550 |  |
| 76 | reconcile saved savings matches | 2217 | -2381 | 24/50 | 53 | 545 |  |
| 77 | narrow saved accounts to an empty search | 4089 | -457 | 74/91 | 133 | 554 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 103 | +7 | 40/58 | 53 | 563 | 1 errors |
| 79 | clear audit requirements | 29 | -18 | 31/69 | 61 | 557 |  |
| 80 | leave savings profile | 41 | -6 |  |  | 570 |  |
| 81 | cold start | 8557 | -4152 | 30/44 | 85 | 381 | 1 errors; start 3433ms; boot js-start 927881, layout-mounted 928033, hydrated 928128, cache-read 928973, core-ready 929469, rows-prepared 929607, search-index-idle 929607, detail-filters-idle 929607, leading-requested 929607, last-pricing 929607, splash-hide 929609, manifest 930796, leading-scoped 931682, leading-page 931682, resolved 932039, pricing-ready 932852, last-rows 932852, rates-ready 933127, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2257, filter-runs 2, filter-rows 37686, filter-yields 8, filter-ms 170, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 22 |
| 82 | /browse | 47 | -3216 | 1/2 | 16 | 392 |  |
| 83 | /watchlist | 42 | -4 |  |  | 454 |  |
| 84 | /market | 39 | -20 | 13/27 | 53 | 471 |  |
| 85 | /tools | 4339 | -1348 | 11/29 | 121 | 475 |  |
| 86 | /trends | 38 | -14 | 21/37 | 73 | 498 |  |
| 87 | /search | 38 | -9 | 29/47 | 77 | 534 |  |
| 88 | /banks | 44 | -3 | 28/46 | 89 | 505 |  |
| 89 | /bank-rates | 39 | -9 | 17/33 | 65 | 520 |  |
| 90 | /categories | 38 | -10 | 29/60 | 69 | 524 |  |
| 91 | /catalogue | 40 | -34 | 28/51 | 73 | 531 |  |
| 92 | /compare | 40 | -7 | 15/19 | 113 | 528 |  |
| 93 | /matches | 38 | -10 | 24/48 | 73 | 546 |  |
| 94 | /calculator | 37 | -12 | 11/28 | 48 | 545 |  |
| 95 | /projections | 31 | -17 | 18/36 | 93 | 542 |  |
| 96 | /profile | 34 | -9 | 12/26 | 57 | 550 |  |
| 97 | /research | 35 | -13 | 15/32 | 48 | 583 |  |
| 98 | /rba | 47 | +2 | 11/30 | 32 | 578 |  |
| 99 | /rba-response | 31 | -13 | 16/36 | 48 | 551 |  |
| 100 | /settings | 39 | -4 | 20/49 | 69 | 568 |  |
| 101 | /about | 38 | -11 | 11/26 | 53 | 565 |  |
| 102 | /terms | 33 | -12 | 11/27 | 48 | 589 |  |
| 103 | /privacy | 40 | -2 | 2/2 | 16 | 564 |  |
| 104 | /third-party-notices | 36 | -8 | 12/26 | 61 | 577 |  |
| 105 | /node | 37 | -8 | 25/50 | 77 | 576 |  |
| 106 | /passthrough | 30 | -23 | 25/52 | 69 | 563 |  |
| 107 | /calculation-receipt | 39 | -10 | 13/29 | 53 | 563 |  |
| 108 | /rate-receipt | 34 | -13 | 7/12 | 57 | 560 |  |
| 109 | warm resume | 839 | -367 | 4/6 | 81 | 555 |  |
| 110 | cold relaunch | 13428 | -192 | 32/46 | 65 | 426 | 1 errors; start 3276ms; boot js-start 1166623, layout-mounted 1166785, hydrated 1166785, cache-read 1167750, core-ready 1168252, rows-prepared 1168383, search-index-idle 1168383, detail-filters-idle 1168383, leading-requested 1168383, last-pricing 1168383, splash-hide 1168384, manifest 1169548, leading-scoped 1170295, leading-page 1170295, resolved 1170686, pricing-ready 1171542, last-rows 1171542, rates-ready 1171826, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2195, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 170, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 47 |
| 111 | about | 54 | +9 |  |  | 475 |  |
| 112 | audit screen | 32 | -9 | 90/287 | 48 | 479 |  |
| 113 | audit 0 min | 0 | 0 | 21/28 | 57 | 734 |  |
| 114 | audit 2 min | 0 | 0 | 1163/1506 | 85 | 888 | 80 errors |
| 115 | audit 4 min | 0 | 0 | 674/877 | 93 | 961 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 639/869 | 81 | 1057 | 80 errors |
| 117 | audit 6 min | 0 | 0 | 660/806 | 93 | 998 | 80 errors |
| 118 | audit 8 min | 0 | 0 | 650/839 | 89 | 1079 | 80 errors |
| 119 | audit 9 min | 0 | 0 | 509/685 | 85 | 1163 | 80 errors |
| 120 | audit 11 min | 0 | 0 | 636/805 | 89 | 1060 | 80 errors |
| 121 | audit 12 min | 0 |  | 163/219 | 32 | 1098 |  |
| 122 | audit 13 min | 0 | 0 | 37/52 | 61 | 1133 |  |
| 123 | audit finished | 0 | 0 | 96/240 | 57 | 1128 |  |
| 124 | audit result 1 | 0 | 0 |  |  | 1124 |  |
| 125 | audit result 2 | 0 | 0 |  |  | 1122 |  |
| 126 | audit result 3 | 0 | 0 |  |  | 1122 |  |
| 127 | audit result 4 | 0 | 0 |  |  | 1125 |  |
| 128 | audit result 5 | 0 | 0 |  |  | 1123 |  |
| 129 | audit result 6 | 0 | 0 |  |  | 1127 |  |
| 130 | audit result 7 | 0 | 0 |  |  | 1125 |  |
| 131 | audit result 8 | 0 | 0 |  |  | 1125 |  |
| 132 | audit result 9 | 0 | 0 |  |  | 1128 |  |
| 133 | audit result 10 | 0 | 0 |  |  | 1126 |  |
| 134 | audit result 11 | 0 | 0 |  |  | 1130 |  |
| 135 | audit result 12 | 0 | 0 |  |  | 1128 |  |
| 136 | about for debug log | 20692 | +16849 | 25/37 | 48 | 1256 | no settle |
| 137 | debug log screen | 62050 | +62033 | 100/233 | 48 | 1260 | no settle |
| 138 | debug log uploaded | 0 | 0 | 19/32 | 65 | 1229 | debug log upload URL not shown |

## Errors

### 1 open app
```
12-05 14:28:39.082 E/australianrates( 5131): Not starting debugger since process cannot load the jdwp agent.
```

### 50 close verified filter draft
```
12-05 14:38:12.511 E/FrameTracker( 5131): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 14:38:24.108 E/FrameTracker( 5131): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 14:38:25.511 E/ImeBackDispatcher( 5131): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 157942958
```

### 53 save a rate
```
12-05 14:38:35.979 E/FrameTracker( 5131): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 14:38:44.151 E/australianrates(14067): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 14:42:12.148 E/FrameTracker(14067): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 14:42:16.181 E/FrameTracker(14067): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 14:43:02.928 E/australianrates(17354): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 14:47:01.791 E/australianrates(20620): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 14:48:14.813 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5951,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":272.6,"liveStage:revision:verified:ms":50.2,"liveStage:Core asset:downloaded:ms":302.4,"liveStage:Core asset:hash-verified:ms":13.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":116.1,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":156.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":461.4,"liveStage:Details asset:downloaded:ms":886.5,"liveStage:Details asset:hash-verified:ms":22.1,"liveStage:Details asset:native-inflated-and-te…
12-05 14:48:14.814 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:48:14.814 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:48:14.814 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:48:14.814 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:48:14.814 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:48:14.814 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:48:14.814 E/unknown:ReactNative(20620): _next@1:595425
```

### 115 audit 4 min
```
12-05 14:50:47.173 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":7761.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-20","actionMs":71.6,"preActionWaitMs":0.7,"preActionQuietWindowReused":true…
12-05 14:50:47.174 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:50:47.174 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:50:47.174 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:50:47.174 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:50:47.174 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:50:47.174 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:50:47.174 E/unknown:ReactNative(20620): _next@1:595425
```

### 116 audit 5 min
```
12-05 14:52:01.049 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1133.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Zeus%7CZeus_Bolt%7CRESIDENTIAL_MORTGAGES%7CZeus%20Bolt","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2026-12-05:f…
12-05 14:52:01.051 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:52:01.051 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:52:01.051 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:52:01.051 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:52:01.051 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:52:01.051 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:52:01.051 E/unknown:ReactNative(20620): _next@1:595425
```

### 117 audit 6 min
```
12-05 14:53:45.147 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":7314.3,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":70.3,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"s…
12-05 14:53:45.148 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:53:45.148 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:53:45.148 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:53:45.148 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:53:45.148 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:53:45.148 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:53:45.148 E/unknown:ReactNative(20620): _next@1:595425
```

### 118 audit 8 min
```
12-05 14:55:14.816 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":7270.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-20","actionMs":69.3,"preActionWaitMs":0.5,"preActionQuietWindowReused":true,"preActionQ…
12-05 14:55:14.817 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:55:14.817 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:55:14.817 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:55:14.817 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:55:14.817 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:55:14.817 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:55:14.817 E/unknown:ReactNative(20620): _next@1:595425
```

### 119 audit 9 min
```
12-05 14:56:27.966 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":910.6,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":200,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":57,"forwardWorkMs":57,"navigationCommitMs":0,"firstReadyFrameMs":57,"firstReadyFrameObserved":true,"r…
12-05 14:56:27.967 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:56:27.967 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:56:27.967 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:56:27.967 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:56:27.967 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:56:27.967 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:56:27.967 E/unknown:ReactNative(20620): _next@1:595425
```

### 120 audit 11 min
```
12-05 14:58:06.852 E/ReactNativeJS(20620): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaj1qn2-9eb21c56684d7857","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":6603.2,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":62.2,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 14:58:06.853 E/unknown:ReactNative(20620): ?anon_0_@1:3773667
12-05 14:58:06.853 E/unknown:ReactNative(20620): ?anon_0_@1:3779567
12-05 14:58:06.853 E/unknown:ReactNative(20620): SyntheticError@1:163572
12-05 14:58:06.853 E/unknown:ReactNative(20620): Wrapper@1:164087
12-05 14:58:06.853 E/unknown:ReactNative(20620): _callSuper@1:148960
12-05 14:58:06.853 E/unknown:ReactNative(20620): _construct@1:164435
12-05 14:58:06.853 E/unknown:ReactNative(20620): _next@1:595425
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 54
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 330, bank response unavailable 16, register brand unresolved 2
CDR values within rate type and published term: value present 4886, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

