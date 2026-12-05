# App explorer: 1.0.500 (556)

**Real-use session FAIL vs 1.0.499: 4 broken, 11 friction, 6 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.9 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 5.3 s after "start search from rates"
- Friction: No reaction for at least 6.1 s after "start filter rollback"
- Friction: No reaction for at least 5.3 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "select second comparison rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open app" reaction from 15.3 s to 74.4 s
- Slower: "expand product facts" content 0.0 s to 2.3 s
- Slower: "scroll product fees" content 0.8 s to 3.0 s
- Slower: "scroll product eligibility" content 0.9 s to 3.1 s
- Slower: "select second comparison rate" reaction from 2.5 s to at least 4.4 s
- Slower: "narrow saved accounts to an empty search" content 4.4 s to 7.9 s

**Initial Rates readiness:** 79.3 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 132 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 18
Baseline 1.0.499
**Audit live: outcome failed | 853 s | audit log 855605 bytes (audit-log.txt) https://paste.c-net.org/0240b139-c8fe-076a-63ce-040778ac825c | debug log 5606145 bytes read from host https://paste.c-net.org/561828a7-ab56-8ef9-62d4-2b82981c604c**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 74535 | -41712 | 1284/1951 | 81 | 522 | 1 UI dump failures; 1 errors; start 4371ms |
| 2 | scroll rates 1 | 815 | -2940 | 34/49 | 101 | 492 | boot js-start 72447, layout-mounted 72983, cache-read 73269, hydrated 73764, splash-hide 73764, manifest 75082, resolved 75793, core-fetched 88088, core-saved 89574, pricing-wait-suitability 89951, search-index-idle 89951, details-start 90398, details-fetched 108121, rows-prepared 128646, detail-filters-idle 128646, leading-requested 128646, last-pricing 128646, suitability-built 129548, post-refresh-wait 131152, leading-scoped 141220, leading-page 141220, pricing-ready 150407, last-rows 150407, rates-ready 151742, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 188, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19500, filter-runs 2, filter-rows 36482, filter-yields 15, filter-ms 284, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 180 |
| 3 | scroll rates 2 | 803 | +11 | 32/55 | 73 | 696 |  |
| 4 | scroll rates back | 698 | +4 | 5/16 | 42 | 564 |  |
| 5 | open product | 37 | -2 | 17/26 | 69 | 563 |  |
| 6 | scroll product | 746 | -87 | 52/89 | 73 | 646 |  |
| 7 | expand visible fees | 33 | -8 | 10/14 | 53 | 653 |  |
| 8 | expand product facts | 43 | +27 | 72/129 | 77 | 662 |  |
| 9 | scroll product fees | 716 | -74 | 30/57 | 73 | 659 |  |
| 10 | scroll product eligibility | 792 | -75 | 24/36 | 73 | 640 |  |
| 11 | expand eligibility | 13 | -2 | 201/320 | 73 | 634 |  |
| 12 | expand constraints | 12 | -2 | 194/323 | 73 | 642 |  |
| 13 | scroll product sources | 773 | -26 | 20/34 | 69 | 629 |  |
| 14 | back to rates | 38 | -12 | 13/25 | 48 | 664 |  |
| 15 | open lenders | 42 | +1 | 15/24 | 200 | 636 |  |
| 16 | scroll lenders | 811 | -49 | 22/24 | 150 | 634 |  |
| 17 | back from lenders | 34 | -11 | 6/7 | 129 | 637 |  |
| 18 | switch to savings and see a priced account | 35 | -21 | 39/53 | 77 | 648 |  |
| 19 | switch to term deposits and see a priced offer | 40 | -6 | 59/95 | 73 | 657 |  |
| 20 | switch to home loans | 43 | -7 | 14/28 | 53 | 688 |  |
| 21 | open filters | 46 | +11 | 19/25 | 125 | 684 |  |
| 22 | close filters | 38 | +2 | 8/10 | 200 | 685 |  |
| 23 | open market | 31 | -14 | 17/31 | 53 | 701 |  |
| 24 | open bank response | 46 | -4 | 29/46 | 73 | 708 |  |
| 25 | back from bank response | 44 | +4 | 12/24 | 53 | 703 |  |
| 26 | open rba | 40 | -2401 | 14/29 | 65 | 727 |  |
| 27 | scroll rba | 746 | -85 | 32/54 | 65 | 721 |  |
| 28 | back from rba | 42 | -9 | 9/21 | 61 | 722 |  |
| 29 | scroll market | 814 | +58 | 30/60 | 61 | 721 |  |
| 30 | open saved | 43 | +1 | 14/22 | 73 | 725 |  |
| 31 | return to rates | 39 | -6 | 17/36 | 73 | 731 |  |
| 32 | verify Income Plus rate history | 65 | +11 | 15/24 | 73 | 748 |  |
| 33 | start category switch | 49 | -4 | 15/25 | 69 | 752 |  |
| 34 | open term deposits | 40 | -1 | 15/30 | 65 | 774 |  |
| 35 | verify term deposit rates | 792 | -2 | 35/58 | 65 | 777 |  |
| 36 | inspect term deposit quote | 33 | -44 | 18/30 | 65 | 786 |  |
| 37 | return from term deposit quote | 35 | -8 | 11/25 | 69 | 786 |  |
| 38 | restore home loans | 43 | +5 | 14/29 | 61 | 823 |  |
| 39 | start search from rates | 55 | +6 | 2/2 | 16 | 747 |  |
| 40 | open savings search | 35 | -21 | 15/30 | 57 | 756 |  |
| 41 | inspect savings quote | 38 | -15 | 16/29 | 65 | 751 |  |
| 42 | return from savings quote | 34 | -17 | 12/23 | 61 | 749 |  |
| 43 | search Macquarie | 2843 | +1282 | 94/105 | 150 | 780 | 1 errors |
| 44 | verify Macquarie result | 18 | +3 | 11/15 | 16 | 761 |  |
| 45 | clear query and restore results | 36 | -13 | 28/35 | 150 | 772 |  |
| 46 | return from savings search | 36 | -43 | 30/42 | 81 | 784 |  |
| 47 | start filter rollback | 51 | +2 | 16/20 | 16 | 782 |  |
| 48 | open mortgage filter draft | 38 | 0 | 24/27 | 250 | 780 |  |
| 49 | select fixed in draft | 33 | -12 | 9/11 | 150 | 779 |  |
| 50 | discard unsaved filter draft | 36 | -2 | 10/13 | 101 | 779 |  |
| 51 | verify fixed was not applied | 36 | -6 | 23/29 | 150 | 784 | 1 errors |
| 52 | close verified filter draft | 28 | -9 | 12/13 | 150 | 782 |  |
| 53 | start save from rates | 51 | -3 | 11/19 | 16 | 788 | 1 errors |
| 54 | open unsaved rate | 36 | -1 | 4/4 | 69 | 779 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 38 | -11 | 2/2 | 16 | 782 | 1 errors |
| 56 | enter selection mode | 34 | -6 | 7/12 | 48 | 791 |  |
| 57 | select first comparison rate | 37 | -7 | 8/16 | 53 | 787 |  |
| 58 | select second comparison rate | 12 | -25 |  |  | 789 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 59 | open savings profile | 47 | +2 | 16/27 | 69 | 801 |  |
| 60 | open savings features | 41 | -9 | 17/19 | 200 | 790 |  |
| 61 | require Card access | 35 | -20 | 12/16 | 73 | 805 |  |
| 62 | require PayID | 34 | -4 |  |  | 815 |  |
| 63 | require Unlimited transactions | 34 | -13 | 24/31 | 89 | 816 |  |
| 64 | require Bill payment | 34 | -27 |  |  | 817 |  |
| 65 | save four savings features | 37 | -14 | 21/28 | 117 | 793 |  |
| 66 | open savings rate kinds | 34 | -8 |  |  | 801 |  |
| 67 | choose ongoing savings | 39 | -7 | 45/49 | 150 | 795 |  |
| 68 | reconcile saved savings matches | 4507 | +52 | 36/56 | 73 | 827 |  |
| 69 | narrow saved accounts to an empty search | 4762 | -1992 | 119/139 | 129 | 801 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 70 | restore audit profile | 103 | 0 | 45/58 | 57 | 821 | 1 errors |
| 71 | clear audit requirements | 39 | +3 | 37/70 | 65 | 780 |  |
| 72 | leave savings profile | 46 | +3 |  |  | 776 |  |
| 73 | cold start | 12279 | -1633 | 33/45 | 113 | 360 | 1 errors; start 3803ms; boot js-start 913935, layout-mounted 914089, hydrated 914199, cache-read 915244, core-ready 915849, rows-prepared 915966, search-index-idle 915966, detail-filters-idle 915966, leading-requested 915966, last-pricing 915966, splash-hide 915967, manifest 917641, resolved 918093, leading-scoped 918441, leading-page 918441, pricing-ready 919749, last-rows 919749, rates-ready 920067, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2015, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 208, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 29 |
| 74 | /browse | 43 | -3208 | 2/2 | 16 | 393 |  |
| 75 | /watchlist | 42 | -4 | 4/4 | 73 | 433 |  |
| 76 | /market | 58 | +11 |  |  | 422 |  |
| 77 | /tools | 4411 | +4369 | 17/27 | 97 | 437 |  |
| 78 | /trends | 45 | +5 | 26/38 | 101 | 453 |  |
| 79 | /search | 4446 | +4393 | 28/42 | 89 | 485 |  |
| 80 | /banks | 49 | -21 | 33/47 | 89 | 486 |  |
| 81 | /bank-rates | 44 | +2 | 21/31 | 65 | 481 |  |
| 82 | /categories | 41 | 0 | 34/53 | 81 | 515 |  |
| 83 | /catalogue | 43 | -3 | 33/46 | 93 | 490 |  |
| 84 | /compare | 45 | -2580 | 15/18 | 129 | 511 |  |
| 85 | /matches | 45 | -3246 | 35/47 | 89 | 513 |  |
| 86 | /calculator | 46 | +4 | 15/26 | 61 | 515 |  |
| 87 | /projections | 41 | +1 | 25/38 | 97 | 516 |  |
| 88 | /profile | 45 | +3 | 16/26 | 65 | 513 |  |
| 89 | /research | 40 | -7 | 21/32 | 81 | 522 |  |
| 90 | /rba | 60 | +15 | 15/28 | 61 | 530 |  |
| 91 | /rba-response | 37 | -9 | 20/37 | 69 | 525 |  |
| 92 | /settings | 39 | -4 | 22/46 | 65 | 551 |  |
| 93 | /about | 36 | -11 | 12/27 | 53 | 538 |  |
| 94 | /terms | 40 | -8 | 16/23 | 69 | 542 |  |
| 95 | /privacy | 40 | -1 | 2/2 | 28 | 540 |  |
| 96 | /third-party-notices | 34 | -7 | 14/24 | 69 | 544 |  |
| 97 | /node | 35 | -11 | 33/52 | 81 | 564 |  |
| 98 | /passthrough | 43 | -3862 | 30/48 | 85 | 563 |  |
| 99 | /calculation-receipt | 34 | -10 | 13/26 | 61 | 561 |  |
| 100 | /rate-receipt | 35 | -11 | 7/11 | 57 | 552 |  |
| 101 | warm resume | 392 | -758 | 6/6 | 150 | 551 |  |
| 102 | cold relaunch | 9152 | -3777 | 30/41 | 150 | 366 | 1 errors; start 3512ms; boot js-start 1169018, layout-mounted 1169173, hydrated 1169262, cache-read 1170316, core-ready 1170933, rows-prepared 1171036, search-index-idle 1171036, detail-filters-idle 1171036, leading-requested 1171036, last-pricing 1171036, splash-hide 1171038, manifest 1172871, leading-scoped 1173559, leading-page 1173559, resolved 1173608, pricing-ready 1174673, last-rows 1174673, rates-ready 1174992, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1744, filter-runs 2, filter-rows 36482, filter-yields 10, filter-ms 196, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 48 |
| 103 | about | 53 | -14 | 16/26 | 121 | 388 |  |
| 104 | audit screen | 31 | -9 | 101/219 | 57 | 440 |  |
| 105 | audit 0 min | 0 | 0 | 23/28 | 105 | 673 |  |
| 106 | audit 1 min | 0 | 0 | 1013/1211 | 101 | 846 | 80 errors |
| 107 | audit 3 min | 0 | 0 | 282/318 | 105 | 824 | 80 errors |
| 108 | audit 4 min | 0 | 0 | 727/884 | 105 | 1017 | 80 errors |
| 109 | audit 5 min | 0 | 0 | 698/861 | 97 | 1048 | 80 errors |
| 110 | audit 6 min | 0 | 0 | 672/766 | 113 | 1014 | 80 errors |
| 111 | audit 7 min | 0 | 0 | 84/91 | 89 | 928 | 76 errors |
| 112 | audit 8 min | 0 | 0 | 747/906 | 105 | 1000 | 80 errors |
| 113 | audit 10 min | 0 |  | 683/824 | 97 | 1101 | 80 errors |
| 114 | audit 11 min | 0 | 0 | 507/610 | 109 | 1085 | 80 errors |
| 115 | audit 12 min | 0 | 0 | 225/280 | 34 | 1115 |  |
| 116 | audit 13 min | 0 | 0 | 41/63 | 73 | 1133 |  |
| 117 | audit finished | 0 | 0 | 96/186 | 65 | 1167 |  |
| 118 | audit result 1 | 0 | 0 |  |  | 1147 |  |
| 119 | audit result 2 | 0 | 0 |  |  | 1144 |  |
| 120 | audit result 3 | 0 | 0 |  |  | 1147 |  |
| 121 | audit result 4 | 0 | 0 |  |  | 1148 |  |
| 122 | audit result 5 | 0 | 0 |  |  | 1146 |  |
| 123 | audit result 6 | 0 | 0 |  |  | 1149 |  |
| 124 | audit result 7 | 0 | 0 |  |  | 1147 |  |
| 125 | audit result 8 | 0 | 0 |  |  | 1147 |  |
| 126 | audit result 9 | 0 | 0 |  |  | 1150 |  |
| 127 | audit result 10 | 0 | 0 |  |  | 1148 |  |
| 128 | audit result 11 | 0 | 0 |  |  | 1151 |  |
| 129 | audit result 12 | 0 | 0 |  |  | 1149 |  |
| 130 | about for debug log | 61 | +7 | 22/36 | 65 | 1001 |  |
| 131 | debug log screen | 17 | -5 | 100/226 | 57 | 1008 |  |
| 132 | debug log uploaded | 0 | 0 | 22/31 | 97 | 1154 |  |

## Errors

### 1 open app
```
12-05 21:50:07.617 E/australianrates( 5032): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-05 21:59:20.781 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-05 22:00:25.112 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-05 22:00:37.233 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 22:00:48.938 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 69 narrow saved accounts to an empty search
```
12-05 22:03:16.736 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 70 restore audit profile
```
12-05 22:03:21.514 E/FrameTracker( 5032): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 73 cold start
```
12-05 22:04:10.899 E/australianrates(15917): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-05 22:08:26.417 E/australianrates(19295): Not starting debugger since process cannot load the jdwp agent.
```

### 106 audit 1 min
```
12-05 22:09:35.664 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6937.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":198.3,"liveStage:revision:verified:ms":55.2,"liveStage:Core asset:downloaded:ms":342.2,"liveStage:Core asset:hash-verified:ms":19.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":143.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":159.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":503.8,"liveStage:Details asset:downloaded:ms":1103.2,"liveStage:Details asset:hash-verified:ms":24.5,"liveStage:Details asset:native-inflated-and…
12-05 22:09:35.667 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:09:35.667 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:09:35.667 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:09:35.667 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:09:35.667 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:09:35.667 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:09:35.667 E/unknown:ReactNative(19295): _next@1:595681
```

### 107 audit 3 min
```
12-05 22:11:24.906 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":1008.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":0.2,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-05 22:11:24.908 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:11:24.908 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:11:24.908 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:11:24.908 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:11:24.908 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:11:24.908 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:11:24.908 E/unknown:ReactNative(19295): _next@1:595681
```

### 108 audit 4 min
```
12-05 22:12:20.790 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":3768.5,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"state-1","actionMs":2325.5,"preActionWaitMs":137.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-05 22:12:20.791 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:12:20.791 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:12:20.791 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:12:20.791 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:12:20.791 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:12:20.791 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:12:20.791 E/unknown:ReactNative(19295): _next@1:595681
```

### 109 audit 5 min
```
12-05 22:13:38.358 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1013.6,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":300.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":50.5,"forwardWorkMs":50.5,"navigationCommitMs":0,"firstReadyFrameMs":50.5,"firstReadyF…
12-05 22:13:38.360 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:13:38.360 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:13:38.360 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:13:38.360 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:13:38.360 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:13:38.360 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:13:38.360 E/unknown:ReactNative(19295): _next@1:595681
```

### 110 audit 6 min
```
12-05 22:15:18.573 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":1942.9,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":36.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1218.4,"forwardWorkMs":1218.4,"navigationCommitMs":900.7,"firstReadyFrameMs":317…
12-05 22:15:18.574 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:15:18.574 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:15:18.574 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:15:18.574 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:15:18.574 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:15:18.574 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:15:18.574 E/unknown:ReactNative(19295): _next@1:595681
```

### 111 audit 7 min
```
12-05 22:16:27.951 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":7579.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":324.8,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQui…
12-05 22:16:27.952 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:16:27.952 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:16:27.952 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:16:27.952 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:16:27.952 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:16:27.952 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:16:27.952 E/unknown:ReactNative(19295): _next@1:595681
```

### 112 audit 8 min
```
12-05 22:16:50.775 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":2184,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-05 22:16:50.777 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:16:50.777 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:16:50.777 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:16:50.777 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:16:50.777 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:16:50.777 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:16:50.777 E/unknown:ReactNative(19295): _next@1:595681
```

### 113 audit 10 min
```
12-05 22:18:15.490 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1186.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":280.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":265.6,"forwardWorkMs":265.6,"navigationCommitMs":0,"firstReadyFrameMs":265.5,"firstReadyFrameObser…
12-05 22:18:15.491 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:18:15.491 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:18:15.491 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:18:15.491 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:18:15.491 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:18:15.491 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:18:15.491 E/unknown:ReactNative(19295): _next@1:595681
```

### 114 audit 11 min
```
12-05 22:19:56.230 E/ReactNativeJS(19295): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaytd26-c30f76f5106e659f","check":{"id":"deep-repeat.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (repeat)","kind":"journey","status":"fail","durationMs":2249.8,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":27.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1483,"forwardWorkMs":1483,"navigationCommitMs":1295.3,"firstReadyFrameMs":187.6,"firstReadyF…
12-05 22:19:56.231 E/unknown:ReactNative(19295): ?anon_0_@1:3794246
12-05 22:19:56.231 E/unknown:ReactNative(19295): ?anon_0_@1:3800146
12-05 22:19:56.231 E/unknown:ReactNative(19295): SyntheticError@1:163828
12-05 22:19:56.231 E/unknown:ReactNative(19295): Wrapper@1:164343
12-05 22:19:56.231 E/unknown:ReactNative(19295): _callSuper@1:149216
12-05 22:19:56.231 E/unknown:ReactNative(19295): _construct@1:164691
12-05 22:19:56.231 E/unknown:ReactNative(19295): _next@1:595681
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 135 | 7 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 36
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 334
CDR values within rate type and published term: value present 4721, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

