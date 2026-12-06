# App explorer: 1.0.508 (564)

**Real-use session FAIL vs 1.0.505: 3 broken, 10 friction, 4 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.8 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 5.2 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.2 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "start search from rates" reaction from 3.0 s to at least 5.2 s
- Slower: "start filter rollback" reaction from 3.0 s to at least 6.2 s
- Slower: "start save from rates" reaction from 2.2 s to at least 5.2 s
- Slower: "start compare from rates" content 2.2 s to 3.9 s

**Initial Rates readiness:** 85.6 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 135 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 23
Baseline 1.0.505
**Audit live: outcome unverified | runner: stalled at 84 / 2,771 | 960 s | audit log not uploaded | debug log Debug log row not found**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54044 | -50067 | 1445/2154 | 81 | 515 | 1 UI dump failures; 1 errors; start 4186ms |
| 2 | scroll rates 1 | 774 | -105 | 19/34 | 61 | 587 | boot js-start 70021, layout-mounted 70520, cache-read 70721, hydrated 71070, splash-hide 71070, manifest 72826, resolved 73717, core-fetched 88992, core-saved 91060, pricing-wait-suitability 92047, search-index-idle 92048, details-start 93805, details-fetched 109878, rows-prepared 130117, detail-filters-idle 130117, leading-requested 130117, last-pricing 130117, suitability-built 130842, post-refresh-wait 133297, leading-scoped 145029, leading-page 145029, pricing-ready 154965, last-rows 154965, refresh-done 155169, rates-ready 155664, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 196, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21669, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 356, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 49 |
| 3 | scroll rates 2 | 861 | +32 | 30/49 | 77 | 676 |  |
| 4 | scroll rates back | 752 | +40 | 6/16 | 38 | 559 |  |
| 5 | open product | 32 | -26 | 13/26 | 61 | 575 |  |
| 6 | scroll product | 789 | -127 | 53/89 | 73 | 654 |  |
| 7 | expand visible fees | 36 | -24 | 9/15 | 69 | 646 |  |
| 8 | expand product facts | 34 | -15 | 61/126 | 77 | 647 |  |
| 9 | scroll product fees | 767 | +8 | 30/56 | 65 | 664 |  |
| 10 | scroll product eligibility | 753 | -37 | 32/60 | 69 | 665 |  |
| 11 | expand eligibility | 13 | -4 | 202/312 | 77 | 640 |  |
| 12 | expand constraints | 13 | -4 | 200/328 | 73 | 641 |  |
| 13 | scroll product sources | 784 | -18 | 22/37 | 73 | 629 |  |
| 14 | back to rates | 44 | -7 | 12/24 | 69 | 635 |  |
| 15 | open lenders | 34 | -16 | 22/25 | 200 | 635 |  |
| 16 | scroll lenders | 846 | +70 | 21/23 | 133 | 633 |  |
| 17 | back from lenders | 33 | -12 | 7/9 | 150 | 635 |  |
| 18 | switch to savings and see a priced account | 62 | +14 | 35/56 | 85 | 646 |  |
| 19 | switch to term deposits and see a priced offer | 37 | -15 | 49/79 | 77 | 655 |  |
| 20 | switch to home loans | 37 | -19 | 17/29 | 57 | 666 |  |
| 21 | open filters | 38 | -16 | 25/28 | 150 | 666 |  |
| 22 | close filters | 33 | -12 | 9/10 | 150 | 664 |  |
| 23 | open market | 36 | -22 | 19/33 | 61 | 675 |  |
| 24 | open bank response | 41 | -9 | 17/37 | 77 | 681 |  |
| 25 | back from bank response | 43 | -4 | 14/25 | 61 | 677 |  |
| 26 | open rba | 2390 | -122 | 11/27 | 53 | 695 |  |
| 27 | scroll rba | 762 | -58 | 29/59 | 61 | 688 |  |
| 28 | back from rba | 33 | -13 | 9/20 | 48 | 688 |  |
| 29 | scroll market | 751 | -39 | 28/59 | 65 | 687 |  |
| 30 | open saved | 34 | -16 | 13/25 | 69 | 691 |  |
| 31 | return to rates | 36 | -16 | 16/32 | 53 | 693 |  |
| 32 | verify Income Plus rate history | 64 | +10 | 16/25 | 69 | 718 |  |
| 33 | start category switch | 37 | -16 | 13/25 | 65 | 715 |  |
| 34 | open term deposits | 38 | -13 | 15/31 | 61 | 728 |  |
| 35 | verify term deposit rates | 799 |  | 35/57 | 77 | 739 |  |
| 36 | inspect term deposit quote | 33 |  | 16/30 | 61 | 748 |  |
| 37 | return from term deposit quote | 38 |  | 13/23 | 57 | 750 |  |
| 38 | restore home loans | 40 |  | 16/29 | 57 | 783 |  |
| 39 | start search from rates | 40 | -43 | 2/2 | 16 | 783 |  |
| 40 | open savings search | 32 | -24 | 14/30 | 69 | 796 |  |
| 41 | inspect savings quote | 33 |  | 15/29 | 65 | 800 |  |
| 42 | return from savings quote | 31 |  | 16/26 | 73 | 789 |  |
| 43 | search Macquarie | 1515 |  | 61/67 | 150 | 756 |  |
| 44 | verify Macquarie result | 19 |  | 15/15 | 16 | 739 |  |
| 45 | clear query and restore results | 34 |  | 34/41 | 150 | 752 |  |
| 46 | return from savings search | 31 |  | 31/39 | 73 | 762 |  |
| 47 | start filter rollback | 44 | -17 | 17/20 | 17 | 751 |  |
| 48 | open mortgage filter draft | 36 | -13 | 24/28 | 150 | 757 |  |
| 49 | select fixed in draft | 37 |  | 12/13 | 109 | 756 |  |
| 50 | discard unsaved filter draft | 31 |  | 12/14 | 105 | 757 |  |
| 51 | verify fixed was not applied | 33 |  | 23/27 | 150 | 761 | 1 errors |
| 52 | close verified filter draft | 33 |  | 11/12 | 109 | 760 |  |
| 53 | start save from rates | 52 | -3 | 19/19 | 20 | 764 | 1 errors |
| 54 | open unsaved rate | 34 |  | 3/4 | 105 | 757 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 46 | -11 | 2/2 | 16 | 784 | 1 errors |
| 56 | enter selection mode | 50 |  | 6/10 | 117 | 770 |  |
| 57 | select first comparison rate | 36 |  | 7/13 | 61 | 764 |  |
| 58 | select second comparison rate | 41 |  | 7/14 | 53 | 767 |  |
| 59 | open two-rate comparison | 41 |  | 20/33 | 85 | 777 |  |
| 60 | return from two-rate comparison | 35 |  | 20/31 | 89 | 778 |  |
| 61 | open savings profile | 41 | -148 | 16/27 | 69 | 780 |  |
| 62 | open savings features | 41 | -11 | 19/27 | 150 | 775 |  |
| 63 | require Card access | 53 | +4 | 13/15 | 81 | 789 |  |
| 64 | require PayID | 38 | -11 |  |  | 790 |  |
| 65 | require Unlimited transactions | 46 | -15 | 25/28 | 109 | 835 |  |
| 66 | require Bill payment | 46 | -2 |  |  | 796 |  |
| 67 | save four savings features | 41 | -15 | 21/26 | 73 | 784 |  |
| 68 | open savings rate kinds | 42 | -16 |  |  | 799 |  |
| 69 | choose ongoing savings | 41 | -4 | 45/51 | 150 | 792 |  |
| 70 | reconcile saved savings matches | 4509 | -240 | 46/70 | 69 | 793 |  |
| 71 | narrow saved accounts to an empty search | 4964 | -1953 | 121/154 | 133 | 767 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 89 | -18 | 41/57 | 48 | 767 | 1 errors |
| 73 | clear audit requirements | 36 | -8 | 38/64 | 73 | 780 |  |
| 74 | leave savings profile | 39 | -9 |  |  | 784 |  |
| 75 | cold start | 13643 | -237 | 31/41 | 150 | 379 | 1 errors; start 4449ms; boot js-start 932743, layout-mounted 932958, hydrated 932958, cache-read 934169, core-ready 934782, rows-prepared 934962, search-index-idle 934962, detail-filters-idle 934962, leading-requested 934962, last-pricing 934962, splash-hide 934963, manifest 937004, leading-scoped 937588, leading-page 937588, resolved 938143, pricing-ready 939153, last-rows 939153, rates-ready 939505, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1986, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 231, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 30 |
| 76 | /browse | 51 | -8 | 2/2 | 16 | 415 |  |
| 77 | /watchlist | 44 | -2 | 5/5 | 32 | 399 |  |
| 78 | /market | 52 | -6 |  |  | 441 |  |
| 79 | /tools | 4439 | -3182 | 17/28 | 101 | 448 |  |
| 80 | /trends | 53 | +1 | 28/40 | 85 | 457 |  |
| 81 | /search | 4453 | -170 | 24/34 | 150 | 496 |  |
| 82 | /banks | 42 | -3787 | 33/42 | 109 | 520 |  |
| 83 | /bank-rates | 43 | -6 | 22/31 | 77 | 501 |  |
| 84 | /categories | 51 | -4014 | 35/52 | 85 | 491 |  |
| 85 | /catalogue | 40 | -9 | 36/50 | 85 | 517 |  |
| 86 | /compare | 40 | -12 | 13/18 | 133 | 507 |  |
| 87 | /matches | 38 | -3059 | 33/51 | 77 | 527 |  |
| 88 | /calculator | 41 | -3478 | 16/25 | 73 | 501 |  |
| 89 | /projections | 40 | -8 | 28/39 | 81 | 498 |  |
| 90 | /profile | 44 | -8 | 17/25 | 69 | 523 |  |
| 91 | /research | 43 | -9 | 19/29 | 69 | 511 |  |
| 92 | /rba | 65 | +2 | 14/29 | 48 | 524 |  |
| 93 | /rba-response | 49 | +5 | 16/35 | 61 | 546 |  |
| 94 | /settings | 44 | -11 | 28/44 | 69 | 530 |  |
| 95 | /about | 41 | -4 | 15/25 | 69 | 539 |  |
| 96 | /terms | 50 | +1 | 13/22 | 69 | 574 |  |
| 97 | /privacy | 48 | -2 | 2/2 | 48 | 550 |  |
| 98 | /third-party-notices | 44 | -5 | 13/25 | 61 | 582 |  |
| 99 | /node | 40 | -8 | 36/49 | 85 | 592 |  |
| 100 | /passthrough | 44 | +1 | 40/56 | 77 | 591 |  |
| 101 | /calculation-receipt | 43 | -4 | 13/25 | 69 | 581 |  |
| 102 | /rate-receipt | 48 | +2 | 9/11 | 73 | 584 |  |
| 103 | warm resume | 413 | -108 | 4/5 | 61 | 537 |  |
| 104 | cold relaunch | 9481 | -168 | 24/37 | 250 | 345 | 3 errors; start 4368ms; boot js-start 1193010, layout-mounted 1193189, hydrated 1193261, cache-read 1194423, core-ready 1195031, rows-prepared 1195160, pricing-ready 1195160, search-index-idle 1195160, detail-filters-idle 1195160, last-catalogue 1195160, splash-hide 1195162, manifest 1196512, resolved 1197525, details-cache-read 1200088, suitability-built 1200089, rates-ready 1200232 |
| 105 | about | 80 | +6 |  |  | 382 |  |
| 106 | audit screen | 34 | -18 | 128/273 | 65 | 393 |  |
| 107 | audit 0 min | 0 | 0 | 26/30 | 101 | 471 |  |
| 108 | audit 1 min | 0 |  | 961/1190 | 101 | 810 | 80 errors |
| 109 | audit 3 min | 0 | 0 | 313/344 | 97 | 777 | 80 errors |
| 110 | audit 5 min | 0 | 0 | 791/977 | 97 | 838 | 80 errors |
| 111 | audit 6 min | 0 | 0 | 141/170 | 81 | 882 | 57 errors |
| 112 | audit 7 min | 0 |  |  |  | 871 |  |
| 113 | audit 8 min | 0 | 0 |  |  | 868 |  |
| 114 | audit 9 min | 0 | 0 |  |  | 869 |  |
| 115 | audit 10 min | 0 | 0 |  |  | 868 |  |
| 116 | audit 11 min | 0 | 0 |  |  | 868 |  |
| 117 | audit 12 min | 0 |  |  |  | 868 |  |
| 118 | audit 13 min | 0 | 0 |  |  | 868 |  |
| 119 | audit 14 min | 0 | 0 |  |  | 868 |  |
| 120 | audit 15 min | 0 |  |  |  | 868 |  |
| 121 | audit stalled | 0 |  |  |  | 868 | stalled at 84 / 2,771 |
| 122 | audit finished | 0 | 0 |  |  | 868 | no uploaded log URL (stalled at 84 / 2,771) |
| 123 | audit result 1 | 0 | 0 |  |  | 868 |  |
| 124 | audit result 2 | 0 | 0 | 274/351 | 89 | 949 | 80 errors |
| 125 | audit result 3 | 0 | 0 | 326/404 | 97 | 1055 | 80 errors |
| 126 | audit result 4 | 0 | 0 | 25/32 | 77 | 962 | 19 errors |
| 127 | audit result 5 | 0 | 0 | 297/338 | 109 | 904 | 80 errors |
| 128 | audit result 6 | 0 | 0 | 209/244 | 109 | 966 | 80 errors |
| 129 | audit result 7 | 0 | 0 | 226/245 | 97 | 927 | 80 errors |
| 130 | audit result 8 | 0 | 0 | 80/86 | 93 | 945 | 57 errors |
| 131 | audit result 9 | 0 | 0 | 7/8 | 101 | 946 | 38 errors |
| 132 | audit result 10 | 0 | 0 | 36/43 | 121 | 929 |  |
| 133 | audit result 11 | 0 | 0 | 33/37 | 101 | 912 | 19 errors |
| 134 | audit result 12 | 0 | 0 | 36/45 | 105 | 925 | 19 errors |
| 135 | about for debug log | 46809 | +46756 | 534/663 | 101 | 1036 | no settle; 1 UI dump failures; 80 errors |

## Errors

### 1 open app
```
12-06 10:49:07.404 E/australianrates( 4901): Not starting debugger since process cannot load the jdwp agent.
```

### 51 verify fixed was not applied
```
12-06 10:59:32.854 E/FrameTracker( 4901): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-06 10:59:45.271 E/FrameTracker( 4901): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 10:59:56.873 E/FrameTracker( 4901): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 11:02:34.353 E/FrameTracker( 4901): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 11:02:39.371 E/FrameTracker( 4901): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-06 11:03:32.006 E/australianrates(16542): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold relaunch
```
12-06 11:07:51.892 E/australianrates(19905): Not starting debugger since process cannot load the jdwp agent.
12-06 11:07:56.043 E/SurfaceSyncGroup(19905): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-06 11:07:56.043 E/SurfaceSyncGroup(19905): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 108 audit 1 min
```
12-06 11:09:07.171 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6783.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":241.6,"liveStage:revision:verified:ms":97.7,"liveStage:Core asset:downloaded:ms":364.6,"liveStage:Core asset:hash-verified:ms":4.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":132.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":174.2,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":607.1,"liveStage:Details asset:downloaded:ms":1087.6,"liveStage:Details asset:hash-verified:ms":24.2,"liveStage:Details asset:native-inflated-and-te…
12-06 11:09:07.173 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:09:07.173 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:09:07.173 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:09:07.173 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:09:07.173 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:09:07.173 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:09:07.173 E/unknown:ReactNative(19905): _next@1:595900
```

### 109 audit 3 min
```
12-06 11:10:57.161 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":9100.2,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":353.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":8066.4,"forwardWorkMs":8066.4,"navigationCommitMs":749.7,"firstReadyFrameMs":7316.7,"firstReadyFrameObserved":true,"readinessMs":7316.7,"backgroundSettleM…
12-06 11:10:57.162 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:10:57.162 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:10:57.162 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:10:57.162 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:10:57.162 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:10:57.162 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:10:57.162 E/unknown:ReactNative(19905): _next@1:595900
```

### 110 audit 5 min
```
12-06 11:12:18.945 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3262.5,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":167.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2441.8,"forwardWorkMs":2441.8,"navigationCommitMs":0,"firstReadyFrameMs":2441.7,"firstReadyFrameObserved":true,"readinessMs":2441.7,"backgroundSett…
12-06 11:12:18.946 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:12:18.946 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:12:18.946 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:12:18.946 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:12:18.946 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:12:18.946 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:12:18.946 E/unknown:ReactNative(19905): _next@1:595900
```

### 111 audit 6 min
```
12-06 11:13:48.862 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1281.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Macquarie%20Bank%20Limited%7CLN001MBLSTD001%7CRESIDENTIAL_MORTGAGES%7CMacquarie%20Offset%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevis…
12-06 11:13:48.863 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:13:48.863 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:13:48.863 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:13:48.863 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:13:48.863 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:13:48.863 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:13:48.863 E/unknown:ReactNative(19905): _next@1:595900
```

### 124 audit result 2
```
12-06 11:25:06.830 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.moves.moves.response.share","label":"route.moves: moves.response.share (first-pass)","kind":"journey","status":"fail","metrics":{"journeyId":"route.moves.moves.response.share","journeyLabel":"route.moves: moves.response.share","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.response.share","depth":1,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout":false,"skipSafe…
12-06 11:25:06.831 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:25:06.831 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:25:06.831 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:25:06.831 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:25:06.831 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:25:06.831 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:25:06.831 E/unknown:ReactNative(19905): _next@1:595900
```

### 125 audit result 3
```
12-06 11:25:53.729 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (first-pass)","kind":"journey","status":"fail","durationMs":10010.3,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"option…
12-06 11:25:53.731 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:25:53.731 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:25:53.731 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:25:53.731 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:25:53.731 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:25:53.731 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:25:53.731 E/unknown:ReactNative(19905): _next@1:595900
```

### 126 audit result 4
```
12-06 11:26:33.363 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.not-found.not-found.open","label":"route.not-found: not-found.open (first-pass)","kind":"journey","status":"fail","durationMs":900.4,"metrics":{"journeyId":"route.not-found.not-found.open","journeyLabel":"route.not-found: not-found.open","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.open","depth":0,"plannedExpectedPath":"/__audit-not-found__","expectedPath":"/__audit-not-found__","expectedSurface":"not-found.recovery","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":224.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":62.8,"forwardWorkMs":62.8,"navigationCommitMs":0,"firstReadyFrameMs":62.7,"firstReadyFram…
12-06 11:26:33.364 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:26:33.364 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:26:33.364 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:26:33.364 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:26:33.364 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:26:33.364 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:26:33.364 E/unknown:ReactNative(19905): _next@1:595900
```

### 127 audit result 5
```
12-06 11:26:41.649 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":8219.9,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":135.4,"preActionWaitMs":0.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-06 11:26:41.650 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:26:41.650 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:26:41.650 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:26:41.650 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:26:41.650 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:26:41.650 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:26:41.650 E/unknown:ReactNative(19905): _next@1:595900
```

### 128 audit result 6
```
12-06 11:27:04.611 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-first-pass.redirect.changes.redirect.changes.verify","label":"redirect.changes: redirect.changes.verify (first-pass)","kind":"journey","status":"fail","durationMs":3483.2,"metrics":{"journeyId":"redirect.changes.redirect.changes.verify","journeyLabel":"redirect.changes: redirect.changes.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.changes","semanticActionId":"redirect.changes.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":118.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2700.2,"forwardWorkMs":2700.2,"navigationCommitMs":409.3,"firstRead…
12-06 11:27:04.612 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:27:04.612 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:27:04.612 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:27:04.612 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:27:04.612 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:27:04.612 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:27:04.612 E/unknown:ReactNative(19905): _next@1:595900
```

### 129 audit result 7
```
12-06 11:27:27.400 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":5099.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":0.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-06 11:27:27.401 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:27:27.401 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:27:27.401 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:27:27.401 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:27:27.401 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:27:27.401 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:27:27.401 E/unknown:ReactNative(19905): _next@1:595900
```

### 130 audit result 8
```
12-06 11:28:23.371 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":9324.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":37,"actionRevisionAfter":38,"renderRevisionBefore":"state-10","renderRevisionAfter":"state-17","actionMs":90.5,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQ…
12-06 11:28:23.372 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:28:23.372 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:28:23.372 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:28:23.372 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:28:23.372 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:28:23.372 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:28:23.372 E/unknown:ReactNative(19905): _next@1:595900
```

### 131 audit result 9
```
12-06 11:28:42.695 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":3453.8,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":252.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2538.8,"forwardWorkMs":2538.8,"navigationCommitMs":0.1,"firstReadyFrameMs":2538.8,"firstReadyFrameObserved":true,"readinessMs":2538.8,"backgroundSettleMs":662.…
12-06 11:28:42.696 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:28:42.696 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:28:42.696 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:28:42.696 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:28:42.696 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:28:42.696 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:28:42.696 E/unknown:ReactNative(19905): _next@1:595900
```

### 133 audit result 11
```
12-06 11:28:51.445 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":3947.3,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":11,"actionRevisionAfter":12,"renderRevisionBefore":"state-1","actionMs":2289,"preActionWaitMs":445.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFiel…
12-06 11:28:51.447 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:28:51.447 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:28:51.447 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:28:51.447 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:28:51.447 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:28:51.447 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:28:51.447 E/unknown:ReactNative(19905): _next@1:595900
```

### 134 audit result 12
```
12-06 11:28:56.012 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.route.market.market.rba.open","label":"route.market: market.rba.open (repeat)","kind":"journey","status":"fail","durationMs":4517.7,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-1","actionMs":2396.4,"preActionWaitMs":126.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterrupt…
12-06 11:28:56.013 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:28:56.013 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:28:56.013 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:28:56.013 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:28:56.013 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:28:56.013 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:28:56.013 E/unknown:ReactNative(19905): _next@1:595900
```

### 135 about for debug log
```
12-06 11:29:05.240 E/ReactNativeJS(19905): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbqnpo9-1767521b6cde3a53","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":1964.2,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":124.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1073.9,"forwardWorkMs":1073.9,"navigationCommitMs":943,"firstReadyFrameMs":130.9,"firstReadyFrameObserved":true…
12-06 11:29:05.242 E/unknown:ReactNative(19905): ?anon_0_@1:3809272
12-06 11:29:05.242 E/unknown:ReactNative(19905): ?anon_0_@1:3815172
12-06 11:29:05.242 E/unknown:ReactNative(19905): SyntheticError@1:164048
12-06 11:29:05.242 E/unknown:ReactNative(19905): Wrapper@1:164563
12-06 11:29:05.242 E/unknown:ReactNative(19905): _callSuper@1:149436
12-06 11:29:05.242 E/unknown:ReactNative(19905): _construct@1:164911
12-06 11:29:05.242 E/unknown:ReactNative(19905): _next@1:595900
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 7 / 1806 |
| Savings | 4 / 95 | 4 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 41
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 7
Direct bank CDR product checks: read 332
CDR values within rate type and published term: value present 4720, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify Macquarie result: No visible product rows
- scroll rates 1: No visible product rows

