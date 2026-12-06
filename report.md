# App explorer: 1.0.503 (559)

**Real-use session FAIL vs 1.0.502: 4 broken, 9 friction, 5 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "inspect term deposit quote" failed: UI assertion failed: missing [{"id":"selected-offer-rate"}], still visible []
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.7 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "open app" reaction from 23.2 s to 50.9 s
- Slower: "expand visible fees" content 0.0 s to 4.5 s
- Slower: "inspect term deposit quote" reaction from 2.5 s to at least 4.5 s
- Slower: "start search from rates" content 0.1 s to 2.1 s
- Slower: "clear audit requirements" content 0.0 s to 2.4 s

**Initial Rates readiness:** 56.5 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 3 passed, 1 failed, 2 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 132 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.502
**Audit live: outcome unverified | runner: result upload failed | 877 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3673 | -70799 | 850/1408 | 73 | 485 | 1 errors; start 3471ms |
| 2 | scroll rates 1 | 805 | -5701 | 32/55 | 65 | 491 | boot js-start 68821, layout-mounted 69679, cache-read 69924, hydrated 70352, splash-hide 70352, manifest 71498, resolved 72733, core-fetched 81196, core-saved 82646, pricing-wait-suitability 83553, search-index-idle 83553, details-start 84884, details-fetched 98678, rows-prepared 105560, detail-filters-idle 105560, leading-requested 105560, last-pricing 105560, suitability-built 105966, post-refresh-wait 108836, leading-scoped 115072, leading-page 115072, pricing-ready 124973, last-rows 124973, rates-ready 125328, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 187, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16711, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 125, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 19 |
| 3 | scroll rates 2 | 840 | +29 | 23/34 | 129 | 545 |  |
| 4 | scroll rates back | 700 | -36 |  |  | 536 |  |
| 5 | open product | 34 | -16 | 12/27 | 81 | 545 |  |
| 6 | scroll product | 828 | +130 | 48/86 | 89 | 635 |  |
| 7 | expand visible fees | 2340 | +2324 | 7/17 | 34 | 635 |  |
| 8 | expand product facts | 36 | -2658 | 90/199 | 69 | 638 |  |
| 9 | scroll product fees | 756 | -95 | 25/64 | 65 | 665 |  |
| 10 | scroll product eligibility | 708 | -69 | 11/31 | 57 | 637 |  |
| 11 | expand eligibility | 14 | -33 | 185/329 | 69 | 629 |  |
| 12 | expand constraints | 34 | -78 | 6/15 | 46 | 626 |  |
| 13 | scroll product sources | 774 | +70 | 21/39 | 77 | 629 |  |
| 14 | back to rates | 37 | -6897 | 14/25 | 65 | 625 |  |
| 15 | open lenders | 37 | -6 | 20/26 | 150 | 630 |  |
| 16 | scroll lenders | 780 | -71 | 23/25 | 113 | 627 |  |
| 17 | back from lenders | 36 | -5 | 8/10 | 150 | 631 |  |
| 18 | switch to savings and see a priced account | 41 | -41 | 35/67 | 77 | 645 |  |
| 19 | switch to term deposits and see a priced offer | 36 | -17 | 40/72 | 65 | 650 |  |
| 20 | switch to home loans | 44 | -21 | 12/31 | 48 | 671 |  |
| 21 | open filters | 43 | -2 | 22/25 | 150 | 664 |  |
| 22 | close filters | 36 | -3 | 6/9 | 133 | 662 |  |
| 23 | open market | 41 | +3 | 13/34 | 61 | 675 |  |
| 24 | open bank response | 39 | -10 | 23/48 | 69 | 678 |  |
| 25 | back from bank response | 39 | -3 | 12/26 | 57 | 673 |  |
| 26 | open rba | 2703 | +25 | 75/108 | 57 | 692 |  |
| 27 | scroll rba | 774 | -59 | 28/62 | 61 | 684 |  |
| 28 | back from rba | 53 | +4 | 8/21 | 53 | 684 |  |
| 29 | scroll market | 754 | -54 | 29/61 | 61 | 684 |  |
| 30 | open saved | 51 | -24 | 11/17 | 57 | 715 |  |
| 31 | return to rates | 41 | -9 | 17/35 | 53 | 715 |  |
| 32 | verify Income Plus rate history | 70 | 0 | 12/24 | 48 | 700 |  |
| 33 | start category switch | 43 | -2265 | 11/24 | 73 | 701 |  |
| 34 | open term deposits | 37 | -13 | 14/29 | 53 | 724 |  |
| 35 | verify term deposit rates | 832 | +112 | 30/59 | 65 | 729 |  |
| 36 | inspect term deposit quote | 38 | -8 |  |  | 723 | UI assertion failed: missing [{"id":"selected-offer-rate"}], still visible [] |
| 37 | start search from rates | 45 | -8 |  |  | 725 |  |
| 38 | open savings search | 42 | -6 | 14/30 | 57 | 750 |  |
| 39 | inspect savings quote | 78 | +39 | 15/28 | 89 | 753 |  |
| 40 | return from savings quote | 39 | -11 | 13/24 | 65 | 752 |  |
| 41 | search Macquarie | 1436 | -1461 | 65/76 | 150 | 790 |  |
| 42 | verify Macquarie result | 14 | -1 | 11/15 | 19 | 775 | 1 errors |
| 43 | clear query and restore results | 39 | -5 | 32/40 | 150 | 796 |  |
| 44 | return from savings search | 50 | +2 | 31/40 | 85 | 823 |  |
| 45 | start filter rollback | 46 | -4 | 9/15 | 16 | 734 |  |
| 46 | open mortgage filter draft | 37 | -4 | 21/29 | 200 | 739 |  |
| 47 | select fixed in draft | 39 | -37 | 8/11 | 81 | 737 |  |
| 48 | discard unsaved filter draft | 37 | +1 | 10/13 | 93 | 738 |  |
| 49 | verify fixed was not applied | 38 | -3 | 27/30 | 200 | 741 | 1 errors |
| 50 | close verified filter draft | 44 | +2 | 12/14 | 125 | 740 |  |
| 51 | start save from rates | 74 | +24 | 15/16 | 19 | 739 |  |
| 52 | open unsaved rate | 39 | +1 | 3/4 | 57 | 741 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 53 | start compare from rates | 48 | -5 |  |  | 745 | 1 errors |
| 54 | enter selection mode | 51 | +7 | 9/14 | 61 | 753 |  |
| 55 | select first comparison rate | 46 | -23 | 8/13 | 65 | 747 |  |
| 56 | select second comparison rate | 42 | -5 | 8/14 | 57 | 750 |  |
| 57 | open two-rate comparison | 40 | -7 | 20/34 | 97 | 763 |  |
| 58 | return from two-rate comparison | 48 | +8 | 18/31 | 73 | 760 |  |
| 59 | open savings profile | 49 | -12 | 12/26 | 77 | 759 |  |
| 60 | open savings features | 39 | -6 | 19/21 | 150 | 756 |  |
| 61 | require Card access | 41 | -1 | 9/15 | 69 | 764 |  |
| 62 | require PayID | 34 | -25 |  |  | 775 |  |
| 63 | require Unlimited transactions | 41 |  | 24/30 | 73 | 824 |  |
| 64 | require Bill payment | 41 |  | 13/16 | 101 | 775 |  |
| 65 | save four savings features | 57 |  | 14/16 | 85 | 776 |  |
| 66 | open savings rate kinds | 4446 |  | 25/28 | 150 | 783 |  |
| 67 | choose ongoing savings | 52 |  | 25/29 | 97 | 784 |  |
| 68 | reconcile saved savings matches | 2293 |  | 16/40 | 65 | 774 |  |
| 69 | narrow saved accounts to an empty search | 3388 |  | 69/88 | 109 | 785 | UI assertion failed: missing ["No matching products"], still visible [] |
| 70 | restore audit profile | 94 | +43 | 36/57 | 53 | 777 | 1 errors |
| 71 | clear audit requirements | 79 | +64 | 34/56 | 150 | 794 |  |
| 72 | leave savings profile | 56 |  |  |  | 786 |  |
| 73 | cold start | 9632 | +163 | 32/44 | 150 | 372 | 1 errors; start 3931ms; boot js-start 833439, layout-mounted 833633, hydrated 833741, cache-read 834905, core-ready 835448, rows-prepared 835595, search-index-idle 835595, detail-filters-idle 835595, leading-requested 835595, last-pricing 835595, splash-hide 835596, manifest 836986, leading-scoped 837670, leading-page 837670, resolved 837997, pricing-ready 838288, last-rows 838288, rates-ready 839351, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1892, filter-runs 3, filter-rows 48718, filter-yields 11, filter-cancels 1, filter-ms 338, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 22 |
| 74 | /browse | 49 | -2293 |  |  | 409 |  |
| 75 | /watchlist | 38 | -4 | 3/3 | 32 | 426 |  |
| 76 | /market | 57 | -3 |  |  | 440 |  |
| 77 | /tools | 2235 | +2192 | 16/26 | 69 | 455 |  |
| 78 | /trends | 41 | -5871 | 26/42 | 93 | 474 |  |
| 79 | /search | 4539 | +4495 | 32/44 | 101 | 481 |  |
| 80 | /banks | 39 | -95 | 29/39 | 113 | 511 |  |
| 81 | /bank-rates | 41 | -3 | 15/30 | 65 | 499 |  |
| 82 | /categories | 47 | -5 | 31/47 | 81 | 519 |  |
| 83 | /catalogue | 51 | -3 | 35/48 | 89 | 521 |  |
| 84 | /compare | 49 | +6 | 13/16 | 150 | 532 |  |
| 85 | /matches | 52 | +10 | 35/52 | 81 | 531 |  |
| 86 | /calculator | 42 | -6 | 13/23 | 65 | 518 |  |
| 87 | /projections | 45 | -9 | 22/35 | 81 | 520 |  |
| 88 | /profile | 43 | +1 | 14/28 | 61 | 521 |  |
| 89 | /research | 52 | +9 | 15/32 | 65 | 530 |  |
| 90 | /rba | 73 | -4 | 13/28 | 81 | 542 |  |
| 91 | /rba-response | 47 | +4 | 15/33 | 65 | 543 |  |
| 92 | /settings | 48 | 0 | 15/32 | 61 | 547 |  |
| 93 | /about | 43 | -5 | 11/23 | 57 | 548 |  |
| 94 | /terms | 45 | -8 | 12/24 | 69 | 550 |  |
| 95 | /privacy | 41 | -9 |  |  | 549 |  |
| 96 | /third-party-notices | 42 | -19 | 12/24 | 61 | 551 |  |
| 97 | /node | 56 | +12 | 29/45 | 85 | 576 |  |
| 98 | /passthrough | 53 | +9 | 33/52 | 81 | 555 |  |
| 99 | /calculation-receipt | 43 | -5 | 14/29 | 61 | 550 |  |
| 100 | /rate-receipt | 44 | -6 | 7/10 | 69 | 551 |  |
| 101 | warm resume | 764 | +300 | 5/5 | 105 | 550 | start 436ms |
| 102 | cold relaunch | 9397 | +1015 | 32/44 | 113 | 351 | 1 errors; start 3308ms; boot js-start 1065433, layout-mounted 1065589, hydrated 1065675, cache-read 1066742, core-ready 1067277, rows-prepared 1067398, search-index-idle 1067398, detail-filters-idle 1067398, leading-requested 1067398, last-pricing 1067398, splash-hide 1067399, manifest 1068834, resolved 1069053, leading-scoped 1069458, leading-page 1069458, pricing-ready 1070200, last-rows 1070200, rates-ready 1071222, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1850, filter-runs 3, filter-rows 48718, filter-yields 9, filter-cancels 1, filter-ms 286, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 25 |
| 103 | about | 49 | -84 | 9/23 | 69 | 410 |  |
| 104 | audit screen | 35 | -8 | 95/227 | 53 | 424 |  |
| 105 | audit 0 min | 0 | 0 | 19/25 | 77 | 513 | 19 errors |
| 106 | audit 2 min | 0 |  | 1212/1493 | 97 | 821 | 80 errors |
| 107 | audit 3 min | 0 | 0 | 639/814 | 97 | 894 | 80 errors |
| 108 | audit 5 min | 0 | 0 | 679/837 | 93 | 951 | 80 errors |
| 109 | audit 6 min | 0 | 0 | 593/686 | 109 | 950 | 80 errors |
| 110 | audit 7 min | 0 | 0 | 123/150 | 105 | 924 | 80 errors |
| 111 | audit 8 min | 0 |  | 892/1104 | 97 | 1028 | 80 errors |
| 112 | audit 9 min | 0 | 0 | 538/658 | 105 | 1090 | 80 errors |
| 113 | audit 11 min | 0 | 0 | 358/444 | 85 | 1012 | 80 errors |
| 114 | audit 12 min | 0 | 0 | 49/67 | 69 | 1002 |  |
| 115 | audit 13 min | 0 |  | 13/20 | 53 | 1050 |  |
| 116 | audit 14 min | 0 | 0 | 205/529 | 57 | 1056 |  |
| 117 | audit finished | 0 | 0 | 11/30 | 48 | 1057 | no uploaded log URL (result upload failed) |
| 118 | audit result 1 | 0 | 0 |  |  | 1057 |  |
| 119 | audit result 2 | 0 | 0 |  |  | 1058 |  |
| 120 | audit result 3 | 0 | 0 |  |  | 1056 |  |
| 121 | audit result 4 | 0 | 0 |  |  | 1059 |  |
| 122 | audit result 5 | 0 | 0 |  |  | 1057 |  |
| 123 | audit result 6 | 0 | 0 |  |  | 1057 |  |
| 124 | audit result 7 | 0 | 0 |  |  | 1060 |  |
| 125 | audit result 8 | 0 | 0 |  |  | 1058 |  |
| 126 | audit result 9 | 0 | 0 |  |  | 1062 |  |
| 127 | audit result 10 | 0 | 0 |  |  | 1060 |  |
| 128 | audit result 11 | 0 | 0 |  |  | 1060 |  |
| 129 | audit result 12 | 0 | 0 |  |  | 1063 |  |
| 130 | about for debug log | 11587 | +8416 | 28/47 | 46 | 1090 |  |
| 131 | debug log screen | 15 | -3 | 91/235 | 48 | 1094 |  |
| 132 | debug log uploaded | 0 | 0 | 20/27 | 97 | 1234 | debug log upload URL not shown |

## Errors

### 1 open app
```
12-06 07:47:31.241 E/australianrates( 4855): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-06 07:55:32.581 E/FrameTracker( 4855): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-06 07:56:34.876 E/FrameTracker( 4855): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-06 07:56:47.557 E/FrameTracker( 4855): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start compare from rates
```
12-06 07:56:58.852 E/FrameTracker( 4855): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 70 restore audit profile
```
12-06 07:59:31.044 E/FrameTracker( 4855): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 73 cold start
```
12-06 08:00:16.441 E/australianrates(15872): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-06 08:04:08.908 E/australianrates(19148): Not starting debugger since process cannot load the jdwp agent.
```

### 105 audit 0 min
```
12-06 08:05:15.752 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6554.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":238.5,"liveStage:revision:verified:ms":47.8,"liveStage:Core asset:downloaded:ms":281.8,"liveStage:Core asset:hash-verified:ms":18.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":149.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":247.7,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":504,"liveStage:Details asset:downloaded:ms":957.8,"liveStage:Details asset:hash-verified:ms":16.9,"liveStage:Details asset:native-inflated-and-…
12-06 08:05:15.754 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:05:15.754 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:05:15.754 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:05:15.754 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:05:15.754 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:05:15.754 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:05:15.754 E/unknown:ReactNative(19148): _next@1:595681
```

### 106 audit 2 min
```
12-06 08:05:16.540 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"maximum-coverage-profile","label":"Maximum safe audit coverage preparation","kind":"data","status":"fail","durationMs":711.2,"metrics":{"profile":"maximum-safe-coverage-v1","maximumSafeFeaturesEnabled":true,"enabledSections":"Mortgage,Savings,TD","includeNonStandard":true,"deepSearchEnabled":true,"historyExplorerEnabled":true,"depositRankMetric":"max","mortgageRateMetric":"comparison","requiredAssets":8,"availableAssets":8,"localCacheOnly":false,"bankInsightsPreparationAttempted":true,"bankInsightsCacheOnly":false,"executionAttempted":true,"measurementAvailable":true,"nonTimingFailure":false,"eventLoopSamples":6,"eventLoopMeasurementAvailable":true,"eventLoopP95Ms":370.5,"maxEventLoopLagMs":370.5,"stallsOver100Ms":1,"frameSamples":11,"frameMeasurementAvailable":true,"frameP95Ms":389.1,"maxFrameGapMs":389.1,"framesOver50Ms":3}}}
12-06 08:05:16.542 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:05:16.542 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:05:16.542 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:05:16.542 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:05:16.542 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:05:16.542 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:05:16.542 E/unknown:ReactNative(19148): _next@1:595681
```

### 107 audit 3 min
```
12-06 08:07:34.700 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":2583.9,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":261.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1663.9,"forwardWorkMs":1663.9,"navigationCommitMs":0,"firstReadyFrameMs":1663.9,"firstReadyFrameObserved":true,"readinessMs":1663.9,"backgroundSett…
12-06 08:07:34.705 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:07:34.705 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:07:34.705 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:07:34.705 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:07:34.705 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:07:34.705 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:07:34.705 E/unknown:ReactNative(19148): _next@1:595681
```

### 108 audit 5 min
```
12-06 08:08:48.949 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":956.7,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-06:6f712f6459ac…:state-11","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":251.7,"preActionWaitMs":5.2,"preActionQuietWindowReus…
12-06 08:08:48.950 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:08:48.950 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:08:48.950 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:08:48.950 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:08:48.950 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:08:48.950 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:08:48.950 E/unknown:ReactNative(19148): _next@1:595681
```

### 109 audit 6 min
```
12-06 08:10:27.508 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":2101.7,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":79.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1336.5,"forwardWorkMs":1336.5,"navigationCommitMs":1129.2,"firstReadyFrameMs":20…
12-06 08:10:27.513 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:10:27.513 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:10:27.513 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:10:27.513 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:10:27.513 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:10:27.513 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:10:27.513 E/unknown:ReactNative(19148): _next@1:595681
```

### 110 audit 7 min
```
12-06 08:11:33.585 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":7395.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":84.3,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQu…
12-06 08:11:33.586 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:11:33.586 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:11:33.586 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:11:33.586 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:11:33.586 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:11:33.586 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:11:33.586 E/unknown:ReactNative(19148): _next@1:595681
```

### 111 audit 8 min
```
12-06 08:11:50.733 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-repeat.route.market.market.rba.open","label":"route.market: market.rba.open (repeat)","kind":"journey","status":"fail","durationMs":3368,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-1","actionMs":2266.5,"preActionWaitMs":97.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruption…
12-06 08:11:50.734 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:11:50.734 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:11:50.734 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:11:50.734 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:11:50.734 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:11:50.734 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:11:50.734 E/unknown:ReactNative(19148): _next@1:595681
```

### 112 audit 9 min
```
12-06 08:13:48.583 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10009,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTim…
12-06 08:13:48.585 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:13:48.585 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:13:48.585 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:13:48.585 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:13:48.585 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:13:48.585 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:13:48.585 E/unknown:ReactNative(19148): _next@1:595681
```

### 113 audit 11 min
```
12-06 08:14:47.415 E/ReactNativeJS(19148): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbk3ez0-aeeb52af94178f8b","check":{"id":"deep-repeat.redirect.changes.redirect.changes.verify","label":"redirect.changes: redirect.changes.verify (repeat)","kind":"journey","status":"fail","durationMs":2594.2,"metrics":{"journeyId":"redirect.changes.redirect.changes.verify","journeyLabel":"redirect.changes: redirect.changes.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.changes","semanticActionId":"redirect.changes.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":33.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1904.3,"forwardWorkMs":1904.3,"navigationCommitMs":186.6,"firstReadyFrameMs":171…
12-06 08:14:47.417 E/unknown:ReactNative(19148): ?anon_0_@1:3794691
12-06 08:14:47.417 E/unknown:ReactNative(19148): ?anon_0_@1:3800591
12-06 08:14:47.417 E/unknown:ReactNative(19148): SyntheticError@1:163828
12-06 08:14:47.417 E/unknown:ReactNative(19148): Wrapper@1:164343
12-06 08:14:47.417 E/unknown:ReactNative(19148): _callSuper@1:149216
12-06 08:14:47.417 E/unknown:ReactNative(19148): _construct@1:164691
12-06 08:14:47.417 E/unknown:ReactNative(19148): _next@1:595681
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 9 / 81 | 10 / 621 |

Visible tier observations: matched 53
List-to-detail quotes: Mortgage matched, Savings matched, TD unverified
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 339
CDR values within rate type and published term: value present 4750, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- restore home loans: Checkpoint missing

