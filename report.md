# App explorer: 1.0.509 (565)

**Real-use session FAIL vs 1.0.505: 4 broken, 13 friction, 5 slower**

- Broken: "expand visible fees again" failed: no reaction to tap on "Show Fees"
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.6 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "expand visible fees"
- Friction: No reaction for at least 4.7 s after "expand visible fees again"
- Friction: "expand visible fees again" needed a second tap
- Friction: No reaction for at least 5.4 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "expand visible fees" reaction from 2.5 s to at least 4.4 s
- Slower: "expand constraints" content 0.0 s to 2.3 s
- Slower: "scroll product sources" content 0.8 s to 3.0 s
- Slower: Dropped frames 58% to 79% on "open rba"
- Slower: "start save from rates" reaction from 2.2 s to at least 4.6 s

**Initial Rates readiness:** 61.3 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 137 steps | crashes 0 | step failures 5 | settle timeouts 1 | steps with JS/native errors 13
Baseline 1.0.505
**Audit live: outcome unverified | runner: stalled at 127 / 2,771 | 1000 s | audit log not uploaded | debug log Debug log row not found**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53068 | -51043 | 964/1484 | 77 | 450 | 1 UI dump failures; 1 errors; start 3755ms |
| 2 | scroll rates 1 | 806 | -73 | 35/54 | 81 | 561 | boot js-start 86779, layout-mounted 87138, cache-read 87338, hydrated 87774, splash-hide 87774, manifest 89476, resolved 90201, core-fetched 97859, core-saved 99895, pricing-wait-suitability 101106, search-index-idle 101106, details-start 101478, details-fetched 117490, rows-prepared 128844, detail-filters-idle 128844, leading-requested 128844, last-pricing 128844, suitability-built 129304, post-refresh-wait 131955, leading-scoped 137791, leading-page 137791, pricing-ready 147468, last-rows 147468, rates-ready 148036, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 192, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16581, filter-runs 2, filter-rows 36482, filter-yields 12, filter-ms 216, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 74 |
| 3 | scroll rates 2 | 714 | -115 | 24/41 | 61 | 693 |  |
| 4 | scroll rates back | 768 | +56 |  |  | 555 |  |
| 5 | open product | 39 | -19 | 13/28 | 89 | 541 |  |
| 6 | scroll product | 3315 | +2399 | 48/89 | 73 | 599 |  |
| 7 | expand visible fees | 40 | -20 | 8/17 | 46 | 688 |  |
| 8 | expand visible fees again | 34 |  | 10/15 | 53 | 659 | no reaction to tap on "Show Fees" |
| 9 | expand product facts | 34 | -15 | 40/72 | 81 | 691 |  |
| 10 | scroll product fees | 807 | +48 | 28/58 | 73 | 687 |  |
| 11 | scroll product eligibility | 834 | +44 | 24/41 | 77 | 663 |  |
| 12 | expand eligibility | 12 | -5 | 200/305 | 77 | 661 |  |
| 13 | expand constraints | 39 | +22 | 8/16 | 57 | 653 |  |
| 14 | scroll product sources | 749 | -53 | 24/35 | 77 | 653 |  |
| 15 | back to rates | 38 | -13 | 13/24 | 65 | 655 |  |
| 16 | open lenders | 32 | -18 | 20/22 | 200 | 658 |  |
| 17 | scroll lenders | 769 | -7 | 21/24 | 125 | 654 |  |
| 18 | back from lenders | 32 | -13 | 6/9 | 121 | 658 |  |
| 19 | switch to savings and see a priced account | 50 | +2 | 51/83 | 77 | 672 |  |
| 20 | switch to term deposits and see a priced offer | 33 | -19 | 67/102 | 73 | 682 |  |
| 21 | switch to home loans | 34 | -22 | 16/30 | 61 | 699 |  |
| 22 | open filters | 37 | -17 | 24/26 | 117 | 692 |  |
| 23 | close filters | 31 | -14 | 7/9 | 113 | 690 |  |
| 24 | open market | 34 | -24 | 17/34 | 53 | 700 |  |
| 25 | open bank response | 49 | -1 | 20/37 | 61 | 706 |  |
| 26 | back from bank response | 33 | -14 | 13/25 | 73 | 703 |  |
| 27 | open rba | 2551 | +39 | 65/82 | 57 | 720 |  |
| 28 | scroll rba | 817 | -3 | 26/56 | 65 | 713 |  |
| 29 | back from rba | 41 | -5 | 8/20 | 53 | 713 |  |
| 30 | scroll market | 729 | -61 | 29/57 | 61 | 712 |  |
| 31 | open saved | 33 | -17 | 13/25 | 65 | 715 |  |
| 32 | return to rates | 34 | -18 | 14/32 | 65 | 718 |  |
| 33 | verify Income Plus rate history | 52 | -2 | 14/25 | 61 | 726 |  |
| 34 | start category switch | 40 | -13 | 14/25 | 53 | 728 |  |
| 35 | open term deposits | 50 | -1 | 11/26 | 65 | 747 |  |
| 36 | verify term deposit rates | 784 |  | 31/52 | 85 | 747 |  |
| 37 | inspect term deposit quote | 34 |  | 16/31 | 61 | 748 |  |
| 38 | return from term deposit quote | 37 |  | 14/24 | 73 | 747 |  |
| 39 | restore home loans | 44 |  | 12/28 | 69 | 766 |  |
| 40 | start search from rates | 43 | -40 |  |  | 757 |  |
| 41 | open savings search | 36 | -20 | 13/28 | 65 | 775 |  |
| 42 | inspect savings quote | 32 |  | 15/30 | 57 | 771 |  |
| 43 | return from savings quote | 35 |  | 13/24 | 53 | 769 |  |
| 44 | search Macquarie | 2827 |  | 73/83 | 150 | 808 | 1 errors |
| 45 | verify Macquarie result | 13 |  | 15/15 | 16 | 788 |  |
| 46 | clear query and restore results | 39 |  | 33/40 | 150 | 803 |  |
| 47 | return from savings search | 32 |  | 31/40 | 85 | 816 |  |
| 48 | start filter rollback | 46 | -15 | 14/16 | 16 | 804 |  |
| 49 | open mortgage filter draft | 55 | +6 | 23/26 | 250 | 811 |  |
| 50 | select fixed in draft | 35 |  | 13/14 | 97 | 812 |  |
| 51 | discard unsaved filter draft | 38 |  | 11/13 | 77 | 815 |  |
| 52 | verify fixed was not applied | 39 |  | 24/29 | 150 | 823 | 1 errors |
| 53 | close verified filter draft | 33 |  | 11/14 | 105 | 824 |  |
| 54 | start save from rates | 43 | -12 | 12/16 | 16 | 825 |  |
| 55 | open unsaved rate | 41 |  | 4/4 | 44 | 823 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 56 | start compare from rates | 43 | -14 |  |  | 828 | 1 errors |
| 57 | enter selection mode | 36 |  | 8/15 | 53 | 845 |  |
| 58 | select first comparison rate | 37 |  | 8/18 | 53 | 842 |  |
| 59 | select second comparison rate | 34 |  | 8/16 | 48 | 849 |  |
| 60 | open two-rate comparison | 33 |  | 18/34 | 101 | 870 |  |
| 61 | return from two-rate comparison | 37 |  | 21/32 | 85 | 871 |  |
| 62 | open savings profile | 46 | -143 | 14/26 | 69 | 872 |  |
| 63 | open savings features | 37 | -15 | 21/23 | 150 | 869 |  |
| 64 | require Card access | 35 | -14 | 13/17 | 89 | 881 |  |
| 65 | require PayID | 48 | -1 |  |  | 771 |  |
| 66 | require Unlimited transactions | 36 | -25 | 22/28 | 89 | 783 |  |
| 67 | require Bill payment | 36 | -12 |  |  | 792 |  |
| 68 | save four savings features | 42 | -14 | 25/30 | 101 | 784 |  |
| 69 | open savings rate kinds | 41 | -17 |  |  | 779 |  |
| 70 | choose ongoing savings | 33 | -12 | 40/51 | 133 | 796 |  |
| 71 | reconcile saved savings matches | 2202 | -2547 | 28/46 | 73 | 799 |  |
| 72 | narrow saved accounts to an empty search | 4388 | -2529 | 100/128 | 150 | 788 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 73 | restore audit profile | 80 | -27 | 37/53 | 61 | 790 | 1 errors |
| 74 | clear audit requirements | 31 | -13 | 34/63 | 65 | 810 |  |
| 75 | leave savings profile | 47 | -1 |  |  | 792 |  |
| 76 | cold start | 12541 | -1339 | 30/39 | 400 | 360 | 1 errors; start 4410ms; boot js-start 852034, layout-mounted 852186, hydrated 852295, cache-read 853310, core-ready 853931, rows-prepared 854125, search-index-idle 854125, detail-filters-idle 854125, leading-requested 854125, last-pricing 854125, splash-hide 854126, manifest 855585, leading-scoped 856237, leading-page 856237, resolved 856519, pricing-ready 856908, last-rows 856908, rates-ready 858091, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2479, filter-runs 3, filter-rows 48718, filter-yields 11, filter-cancels 1, filter-ms 352, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 23 |
| 77 | /browse | 48 | -11 |  |  | 382 |  |
| 78 | /watchlist | 37 | -9 | 3/3 | 32 | 421 |  |
| 79 | /market | 64 | +6 |  |  | 417 |  |
| 80 | /tools | 4363 | -3258 | 18/25 | 69 | 429 |  |
| 81 | /trends | 39 | -13 | 20/38 | 77 | 472 |  |
| 82 | /search | 4382 | -241 | 27/36 | 150 | 464 |  |
| 83 | /banks | 43 | -3786 | 30/37 | 117 | 487 |  |
| 84 | /bank-rates | 45 | -4 | 18/32 | 57 | 486 |  |
| 85 | /categories | 38 | -4027 | 33/51 | 89 | 516 |  |
| 86 | /catalogue | 52 | +3 | 31/48 | 89 | 534 |  |
| 87 | /compare | 38 | -14 | 14/16 | 150 | 508 |  |
| 88 | /matches | 42 | -3055 | 36/54 | 73 | 539 |  |
| 89 | /calculator | 41 | -3478 | 16/27 | 81 | 521 |  |
| 90 | /projections | 37 | -11 | 19/33 | 85 | 530 |  |
| 91 | /profile | 36 | -16 | 12/24 | 65 | 531 |  |
| 92 | /research | 34 | -18 | 19/32 | 57 | 541 |  |
| 93 | /rba | 43 | -20 | 11/25 | 77 | 512 |  |
| 94 | /rba-response | 38 | -6 | 17/34 | 73 | 512 |  |
| 95 | /settings | 38 | -17 | 14/25 | 77 | 516 |  |
| 96 | /about | 37 | -8 | 13/24 | 61 | 514 |  |
| 97 | /terms | 37 | -12 | 13/24 | 57 | 516 |  |
| 98 | /privacy | 35 | -15 |  |  | 515 |  |
| 99 | /third-party-notices | 42 | -7 | 12/24 | 73 | 519 |  |
| 100 | /node | 41 | -7 | 36/49 | 77 | 549 |  |
| 101 | /passthrough | 39 | -4 | 31/46 | 93 | 522 |  |
| 102 | /calculation-receipt | 48 | +1 | 13/24 | 61 | 517 |  |
| 103 | /rate-receipt | 36 | -10 | 6/9 | 117 | 516 |  |
| 104 | warm resume | 567 | +46 | 4/5 | 85 | 515 |  |
| 105 | cold relaunch | 7181 | -2468 | 21/29 | 350 | 382 | 1 errors; start 3657ms; boot js-start 1082859, layout-mounted 1083045, hydrated 1083045, cache-read 1084092, core-ready 1084712, rows-prepared 1084855, pricing-ready 1084855, search-index-idle 1084855, detail-filters-idle 1084855, last-catalogue 1084855, splash-hide 1084856, manifest 1085960, resolved 1086544, details-cache-read 1088307, suitability-built 1088307, rates-ready 1088388 |
| 106 | about | 38 | -36 | 2/7 | 133 | 379 |  |
| 107 | audit screen | 36 | -16 | 104/245 | 53 | 381 |  |
| 108 | audit 0 min | 0 | 0 | 23/27 | 81 | 530 |  |
| 109 | audit 1 min | 0 |  | 1013/1203 | 101 | 735 | 80 errors |
| 110 | audit 3 min | 0 | 0 | 303/329 | 93 | 783 | 80 errors |
| 111 | audit 4 min | 0 | 0 | 720/861 | 101 | 875 | 80 errors |
| 112 | audit 5 min | 0 | 0 | 146/175 | 89 | 929 |  |
| 113 | audit 6 min | 0 | 0 |  |  | 923 |  |
| 114 | audit 7 min | 0 |  |  |  | 922 |  |
| 115 | audit 9 min | 0 | 0 |  |  | 920 |  |
| 116 | audit 10 min | 0 | 0 |  |  | 920 |  |
| 117 | audit 11 min | 0 | 0 |  |  | 920 |  |
| 118 | audit 12 min | 0 |  |  |  | 920 |  |
| 119 | audit 13 min | 0 | 0 |  |  | 920 |  |
| 120 | audit 14 min | 0 | 0 |  |  | 920 |  |
| 121 | audit 15 min | 0 |  |  |  | 920 |  |
| 122 | audit 16 min | 0 |  |  |  | 920 |  |
| 123 | audit stalled | 0 |  |  |  | 920 | stalled at 127 / 2,771 |
| 124 | audit finished | 0 | 0 |  |  | 920 | no uploaded log URL (stalled at 127 / 2,771) |
| 125 | audit result 1 | 0 | 0 |  |  | 920 |  |
| 126 | audit result 2 | 0 | 0 |  |  | 920 |  |
| 127 | audit result 3 | 0 | 0 |  |  | 920 |  |
| 128 | audit result 4 | 0 | 0 |  |  | 920 |  |
| 129 | audit result 5 | 0 | 0 |  |  | 920 |  |
| 130 | audit result 6 | 0 | 0 |  |  | 920 |  |
| 131 | audit result 7 | 0 | 0 |  |  | 920 |  |
| 132 | audit result 8 | 0 | 0 |  |  | 920 |  |
| 133 | audit result 9 | 0 | 0 |  |  | 920 |  |
| 134 | audit result 10 | 0 | 0 |  |  | 920 |  |
| 135 | audit result 11 | 0 | 0 |  |  | 920 |  |
| 136 | audit result 12 | 0 | 0 |  |  | 920 |  |
| 137 | about for debug log | 47096 | +47043 | 304/359 | 97 | 879 | no settle; 1 UI dump failures; 76 errors |

## Errors

### 1 open app
```
12-06 11:37:15.516 E/australianrates( 5757): Not starting debugger since process cannot load the jdwp agent.
```

### 44 search Macquarie
```
12-06 11:45:18.890 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 verify fixed was not applied
```
12-06 11:46:20.334 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 open unsaved rate
```
12-06 11:46:32.551 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 56 start compare from rates
```
12-06 11:46:43.474 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 72 narrow saved accounts to an empty search
```
12-06 11:49:10.658 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 73 restore audit profile
```
12-06 11:49:15.085 E/FrameTracker( 5757): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 76 cold start
```
12-06 11:50:02.407 E/australianrates(16080): Not starting debugger since process cannot load the jdwp agent.
```

### 105 cold relaunch
```
12-06 11:53:53.593 E/australianrates(19399): Not starting debugger since process cannot load the jdwp agent.
```

### 109 audit 1 min
```
12-06 11:55:03.704 E/ReactNativeJS(19399): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbsasht-45d62cbad2a62423","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6947.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":239.3,"liveStage:revision:verified:ms":50.1,"liveStage:Core asset:downloaded:ms":343.4,"liveStage:Core asset:hash-verified:ms":6.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":136.5,"liveStage:Core asset:inflated:ms":0.2,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":192.3,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":552.5,"liveStage:Details asset:downloaded:ms":1114.4,"liveStage:Details asset:hash-verified:ms":39.4,"liveStage:Details asset:native-inflated-and-…
12-06 11:55:03.706 E/unknown:ReactNative(19399): ?anon_0_@1:3809272
12-06 11:55:03.706 E/unknown:ReactNative(19399): ?anon_0_@1:3815172
12-06 11:55:03.706 E/unknown:ReactNative(19399): SyntheticError@1:164048
12-06 11:55:03.706 E/unknown:ReactNative(19399): Wrapper@1:164563
12-06 11:55:03.706 E/unknown:ReactNative(19399): _callSuper@1:149436
12-06 11:55:03.706 E/unknown:ReactNative(19399): _construct@1:164911
12-06 11:55:03.706 E/unknown:ReactNative(19399): _next@1:595900
```

### 110 audit 3 min
```
12-06 11:56:44.266 E/ReactNativeJS(19399): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbsasht-45d62cbad2a62423","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":9188.6,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":317.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":8209.2,"forwardWorkMs":8209.2,"navigationCommitMs":761.8,"firstReadyFrameMs":7447.4,"firstReadyFrameObserved":true,"readinessMs":7447.4,"backgroundSettleM…
12-06 11:56:44.267 E/unknown:ReactNative(19399): ?anon_0_@1:3809272
12-06 11:56:44.267 E/unknown:ReactNative(19399): ?anon_0_@1:3815172
12-06 11:56:44.267 E/unknown:ReactNative(19399): SyntheticError@1:164048
12-06 11:56:44.267 E/unknown:ReactNative(19399): Wrapper@1:164563
12-06 11:56:44.267 E/unknown:ReactNative(19399): _callSuper@1:149436
12-06 11:56:44.267 E/unknown:ReactNative(19399): _construct@1:164911
12-06 11:56:44.267 E/unknown:ReactNative(19399): _next@1:595900
```

### 111 audit 4 min
```
12-06 11:57:53.194 E/ReactNativeJS(19399): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbsasht-45d62cbad2a62423","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3096.9,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":83,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2353,"forwardWorkMs":2353,"navigationCommitMs":0,"firstReadyFrameMs":2353,"firstReadyFrameObserved":true,"readinessMs":2353,"backgroundSettleMs":660.3…
12-06 11:57:53.196 E/unknown:ReactNative(19399): ?anon_0_@1:3809272
12-06 11:57:53.196 E/unknown:ReactNative(19399): ?anon_0_@1:3815172
12-06 11:57:53.196 E/unknown:ReactNative(19399): SyntheticError@1:164048
12-06 11:57:53.196 E/unknown:ReactNative(19399): Wrapper@1:164563
12-06 11:57:53.196 E/unknown:ReactNative(19399): _callSuper@1:149436
12-06 11:57:53.196 E/unknown:ReactNative(19399): _construct@1:164911
12-06 11:57:53.196 E/unknown:ReactNative(19399): _next@1:595900
```

### 137 about for debug log
```
12-06 12:12:21.211 E/ReactNativeJS(19399): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbsasht-45d62cbad2a62423","check":{"id":"deep-first-pass.route.moves.moves.bank-rates.open","label":"route.moves: moves.bank-rates.open (first-pass)","kind":"journey","status":"fail","durationMs":1461.8,"metrics":{"journeyId":"route.moves.moves.bank-rates.open","journeyLabel":"route.moves: moves.bank-rates.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.bank-rates.open","depth":2,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"moves.response-chart","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"2026-12-06:Mortgage:2026-11-03:","renderRevisionAfter":"2026-12-06:Mortgage:2026-11-03:","actionMs":84,"preActionWaitMs":160.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJusti…
12-06 12:12:21.212 E/unknown:ReactNative(19399): ?anon_0_@1:3809272
12-06 12:12:21.212 E/unknown:ReactNative(19399): ?anon_0_@1:3815172
12-06 12:12:21.212 E/unknown:ReactNative(19399): SyntheticError@1:164048
12-06 12:12:21.212 E/unknown:ReactNative(19399): Wrapper@1:164563
12-06 12:12:21.212 E/unknown:ReactNative(19399): _callSuper@1:149436
12-06 12:12:21.212 E/unknown:ReactNative(19399): _construct@1:164911
12-06 12:12:21.212 E/unknown:ReactNative(19399): _next@1:595900
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 10 / 1806 |
| Savings | 6 / 95 | 6 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 45
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 338
CDR values within rate type and published term: value present 4737, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

