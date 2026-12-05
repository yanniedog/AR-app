# App explorer: 1.0.497 (553)

**Real-use session FAIL vs 1.0.496: 4 broken, 9 friction, 7 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.0 s after "start search from rates"
- Friction: No reaction for at least 5.9 s after "start filter rollback"
- Friction: No reaction for at least 5.0 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open unsaved rate"
- Friction: No reaction for at least 4.2 s after "select second comparison rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.3 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: Dropped frames 34% to 61% on "scroll rates 1"
- Slower: "scroll rates back" content 0.7 s to 2.7 s
- Slower: Dropped frames 33% to 50% on "inspect term deposit quote"
- Slower: Dropped frames 65% to 84% on "open savings features"
- Slower: "save four savings features" content 0.0 s to 2.3 s
- Slower: "open savings rate kinds" reaction from 2.3 s to at least 4.3 s
- Slower: Dropped frames 37% to 56% on "reconcile saved savings matches"

**Initial Rates readiness:** 58.2 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 129 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.496
**Audit live: outcome failed | 763 s | audit log 853073 bytes (audit-log.txt) https://paste.c-net.org/683a8566-e374-064c-74c9-c6bc73405023 | debug log 5622873 bytes read from host https://paste.c-net.org/2352b6fa-e0d3-2c33-f3c3-f85197d7a29c**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52679 | +3636 | 894/1679 | 73 | 541 | 1 UI dump failures; 1 errors; start 4165ms; boot js-start 72036, layout-mounted 72517, cache-read 72759, hydrated 73071, splash-hide 73071, manifest 74282, resolved 75543, core-fetched 83627, core-saved 85212, pricing-wait-suitability 86171, search-index-idle 86171, details-start 87800, details-fetched 99229, rows-prepared 110279, detail-filters-idle 110279, leading-requested 110279, last-pricing 110279, suitability-built 110604, post-refresh-wait 111972, leading-scoped 123496, leading-page 123496, pricing-ready 129709, last-rows 129709, rates-ready 130237, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 154, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18037, filter-runs 2, filter-rows 36482, filter-yields 12, filter-ms 224, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 46 |
| 2 | scroll rates 1 | 802 | +79 | 33/54 | 73 | 706 |  |
| 3 | scroll rates 2 | 788 | +28 | 31/75 | 53 | 582 |  |
| 4 | scroll rates back | 695 | -4 | 5/15 | 34 | 563 |  |
| 5 | open product | 34 | +2 | 15/29 | 69 | 569 |  |
| 6 | scroll product | 755 | +3 | 44/93 | 65 | 605 |  |
| 7 | expand visible fees | 4410 | +46 | 4/18 | 32 | 654 |  |
| 8 | expand product facts | 31 | +4 | 44/148 | 61 | 668 |  |
| 9 | scroll product fees | 730 | -12 | 20/65 | 57 | 671 |  |
| 10 | scroll product eligibility | 794 | +82 | 15/42 | 61 | 646 |  |
| 11 | expand eligibility | 13 | +2 | 164/363 | 65 | 644 |  |
| 12 | expand constraints | 11 | +1 | 152/381 | 57 | 649 |  |
| 13 | scroll product sources | 752 | -5 | 19/40 | 61 | 640 |  |
| 14 | back to rates | 37 | +6 | 8/27 | 48 | 650 |  |
| 15 | open lenders | 31 | +3 | 18/26 | 150 | 656 |  |
| 16 | scroll lenders | 818 | -1 | 22/28 | 117 | 653 |  |
| 17 | back from lenders | 32 | -23 | 6/8 | 150 | 658 |  |
| 18 | switch to savings and see a priced account | 29 | +1 | 29/68 | 61 | 677 |  |
| 19 | switch to term deposits and see a priced offer | 33 | +7 | 42/82 | 65 | 694 |  |
| 20 | switch to home loans | 32 | +5 | 11/32 | 46 | 724 |  |
| 21 | open filters | 30 | +3 | 23/30 | 125 | 720 |  |
| 22 | close filters | 36 | +8 | 7/10 | 150 | 721 |  |
| 23 | open market | 31 | +4 | 12/33 | 44 | 710 |  |
| 24 | open bank response | 31 | +1 | 12/35 | 48 | 683 |  |
| 25 | back from bank response | 35 | -29 | 8/28 | 44 | 679 |  |
| 26 | open rba | 2315 | -41 | 9/27 | 44 | 695 |  |
| 27 | scroll rba | 729 | -22 | 20/64 | 53 | 686 |  |
| 28 | back from rba | 36 | +1 | 5/22 | 40 | 687 |  |
| 29 | scroll market | 715 | -34 | 23/64 | 57 | 685 |  |
| 30 | open saved | 32 | +6 | 11/27 | 69 | 689 |  |
| 31 | return to rates | 29 | -11 | 12/36 | 53 | 690 |  |
| 32 | verify Income Plus rate history | 59 | +27 | 10/26 | 61 | 700 |  |
| 33 | start category switch | 39 | +3 | 10/28 | 44 | 727 |  |
| 34 | open term deposits | 39 | +7 | 12/33 | 57 | 710 |  |
| 35 | verify term deposit rates | 777 | +44 | 26/62 | 57 | 710 |  |
| 36 | inspect term deposit quote | 33 | -3 | 16/32 | 65 | 713 |  |
| 37 | return from term deposit quote | 37 | +8 | 10/24 | 65 | 712 |  |
| 38 | restore home loans | 30 | -1 | 12/28 | 48 | 729 |  |
| 39 | start search from rates | 36 | +5 | 2/2 | 16 | 726 |  |
| 40 | open savings search | 32 | +3 | 10/31 | 48 | 732 |  |
| 41 | inspect savings quote | 35 | -8 | 13/32 | 53 | 732 |  |
| 42 | return from savings quote | 30 | 0 | 12/26 | 53 | 731 |  |
| 43 | search Macquarie | 2099 | +407 | 60/73 | 150 | 766 |  |
| 44 | verify Macquarie result | 12 | +1 | 11/15 | 16 | 747 | 1 errors |
| 45 | clear query and restore results | 31 | +2 | 23/27 | 113 | 759 |  |
| 46 | return from savings search | 31 | 0 | 28/43 | 65 | 775 |  |
| 47 | start filter rollback | 33 | -2 | 15/20 | 32 | 779 |  |
| 48 | open mortgage filter draft | 55 | +27 | 25/31 | 105 | 769 |  |
| 49 | select fixed in draft | 27 | 0 | 11/11 | 85 | 770 |  |
| 50 | discard unsaved filter draft | 33 | +9 | 11/14 | 77 | 771 |  |
| 51 | verify fixed was not applied | 36 | -14 | 24/30 | 101 | 776 |  |
| 52 | close verified filter draft | 29 | +4 | 11/14 | 77 | 775 | 1 errors |
| 53 | start save from rates | 40 | -13 | 15/18 | 16 | 784 |  |
| 54 | open unsaved rate | 29 | -2 | 4/4 | 65 | 773 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 50 | +2 | 2/2 | 16 | 804 | 1 errors |
| 56 | enter selection mode | 31 | +6 | 5/16 | 48 | 789 |  |
| 57 | select first comparison rate | 27 | +1 | 5/17 | 46 | 782 |  |
| 58 | select second comparison rate | 10 | -1 |  |  | 782 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 59 | open savings profile | 35 | 0 | 9/28 | 48 | 785 |  |
| 60 | open savings features | 27 | -1 | 21/25 | 150 | 785 |  |
| 61 | require Card access | 26 | -1 | 9/16 | 77 | 828 |  |
| 62 | require PayID | 29 | +1 |  |  | 836 |  |
| 63 | require Unlimited transactions | 36 | +5 | 21/29 | 73 | 776 |  |
| 64 | require Bill payment | 37 | -4283 | 10/15 | 69 | 768 |  |
| 65 | save four savings features | 38 | -1 | 13/17 | 81 | 771 |  |
| 66 | open savings rate kinds | 40 | +6 | 12/15 | 150 | 765 |  |
| 67 | choose ongoing savings | 39 | +10 | 29/39 | 77 | 768 |  |
| 68 | reconcile saved savings matches | 48 | +13 | 24/43 | 69 | 774 |  |
| 69 | narrow saved accounts to an empty search | 4241 | +580 | 106/136 | 113 | 764 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 70 | restore audit profile | 90 | +58 | 35/58 | 42 | 779 | 1 errors |
| 71 | clear audit requirements | 42 | +11 | 30/72 | 48 | 784 |  |
| 72 | leave savings profile | 50 | +12 |  |  | 786 |  |
| 73 | cold start | 13885 | +1421 | 33/45 | 200 | 378 | 1 errors; start 3434ms; boot js-start 857039, layout-mounted 857213, hydrated 857214, cache-read 858102, core-ready 858569, rows-prepared 858671, search-index-idle 858671, detail-filters-idle 858671, leading-requested 858671, last-pricing 858671, splash-hide 858672, manifest 859952, leading-scoped 860471, leading-page 860471, resolved 861061, pricing-ready 862102, last-rows 862102, rates-ready 862377, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2194, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 176, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 20 |
| 74 | /browse | 46 | +7 | 2/2 | 16 | 417 |  |
| 75 | /watchlist | 39 | -2168 |  |  | 439 |  |
| 76 | /market | 2279 | +2238 | 11/30 | 34 | 447 |  |
| 77 | /tools | 4350 | +59 | 12/28 | 109 | 460 |  |
| 78 | /trends | 38 | +6 | 19/43 | 73 | 462 |  |
| 79 | /search | 51 | +18 | 24/39 | 113 | 512 |  |
| 80 | /banks | 42 | +9 | 27/51 | 77 | 508 |  |
| 81 | /bank-rates | 33 | 0 | 14/32 | 57 | 518 |  |
| 82 | /categories | 36 | +3 | 27/57 | 73 | 549 |  |
| 83 | /catalogue | 32 | 0 | 28/54 | 73 | 541 |  |
| 84 | /compare | 34 | -11 | 14/18 | 85 | 540 |  |
| 85 | /matches | 33 | +4 | 27/59 | 65 | 526 |  |
| 86 | /calculator | 46 | +15 | 10/29 | 48 | 511 |  |
| 87 | /projections | 38 | +9 | 17/34 | 48 | 530 |  |
| 88 | /profile | 41 | +1 | 12/29 | 57 | 537 |  |
| 89 | /research | 38 | +6 | 17/33 | 53 | 530 |  |
| 90 | /rba | 38 | -5 | 10/28 | 38 | 531 |  |
| 91 | /rba-response | 39 | 0 | 9/30 | 65 | 539 |  |
| 92 | /settings | 40 | +3 | 15/50 | 48 | 554 |  |
| 93 | /about | 38 | +5 | 11/28 | 48 | 546 |  |
| 94 | /terms | 42 | +6 | 9/29 | 61 | 546 |  |
| 95 | /privacy | 39 | +6 | 2/2 | 16 | 578 |  |
| 96 | /third-party-notices | 38 | -9 | 9/28 | 48 | 555 |  |
| 97 | /node | 39 | +6 | 25/46 | 65 | 549 |  |
| 98 | /passthrough | 33 | -1 | 22/47 | 73 | 547 |  |
| 99 | /calculation-receipt | 38 | +4 | 15/29 | 81 | 558 |  |
| 100 | /rate-receipt | 39 | -2 | 6/13 | 40 | 560 |  |
| 101 | warm resume | 613 | -167 | 5/7 | 101 | 548 | start 179ms |
| 102 | cold relaunch | 13254 | +894 | 29/45 | 150 | 379 | 1 errors; start 2907ms; boot js-start 1099119, layout-mounted 1099281, hydrated 1099282, cache-read 1100141, core-ready 1100583, rows-prepared 1100673, search-index-idle 1100673, detail-filters-idle 1100673, leading-requested 1100673, last-pricing 1100673, splash-hide 1100675, manifest 1101976, leading-scoped 1102444, leading-page 1102444, resolved 1103004, pricing-ready 1103931, last-rows 1103931, rates-ready 1104220, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1872, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 171, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 43 |
| 103 | about | 38 | -10 |  |  | 439 |  |
| 104 | audit screen | 28 | -2 | 93/304 | 48 | 441 |  |
| 105 | audit 0 min | 0 | 0 | 484/640 | 85 | 804 | 80 errors |
| 106 | audit 2 min | 0 | 0 | 675/858 | 89 | 834 | 80 errors |
| 107 | audit 3 min | 0 | 0 | 681/900 | 89 | 909 | 80 errors |
| 108 | audit 4 min | 0 |  | 618/819 | 89 | 961 | 80 errors |
| 109 | audit 6 min | 0 |  | 892/1122 | 97 | 1042 | 80 errors |
| 110 | audit 7 min | 0 | 0 | 342/443 | 89 | 1029 | 80 errors |
| 111 | audit 8 min | 0 | 0 | 759/1000 | 89 | 1043 | 80 errors |
| 112 | audit 10 min | 0 | 0 | 376/484 | 85 | 1074 | 80 errors |
| 113 | audit 12 min | 0 |  | 118/162 | 48 | 1102 |  |
| 114 | audit finished | 0 | 0 | 87/207 | 53 | 1185 |  |
| 115 | audit result 1 | 0 | 0 |  |  | 1178 |  |
| 116 | audit result 2 | 0 | 0 |  |  | 1178 |  |
| 117 | audit result 3 | 0 | 0 |  |  | 1181 |  |
| 118 | audit result 4 | 0 | 0 |  |  | 1179 |  |
| 119 | audit result 5 | 0 | 0 |  |  | 1183 |  |
| 120 | audit result 6 | 0 | 0 |  |  | 1181 |  |
| 121 | audit result 7 | 0 | 0 |  |  | 1184 |  |
| 122 | audit result 8 | 0 | 0 |  |  | 1182 |  |
| 123 | audit result 9 | 0 | 0 |  |  | 1182 |  |
| 124 | audit result 10 | 0 | 0 |  |  | 1185 |  |
| 125 | audit result 11 | 0 | 0 |  |  | 1183 |  |
| 126 | audit result 12 | 0 | 0 |  |  | 1187 |  |
| 127 | about for debug log | 62 | -10 | 10/27 | 53 | 1201 |  |
| 128 | debug log screen | 17 | +2 | 75/246 | 46 | 1205 |  |
| 129 | debug log uploaded | 0 | 0 | 22/32 | 85 | 1278 |  |

## Errors

### 1 open app
```
12-05 18:55:40.006 E/australianrates( 5252): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-05 19:04:15.422 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-05 19:05:14.764 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 19:05:26.433 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 19:05:37.547 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 69 narrow saved accounts to an empty search
```
12-05 19:07:56.659 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 70 restore audit profile
```
12-05 19:08:01.029 E/FrameTracker( 5252): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 73 cold start
```
12-05 19:08:47.095 E/australianrates(16249): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-05 19:12:49.477 E/australianrates(19609): Not starting debugger since process cannot load the jdwp agent.
```

### 105 audit 0 min
```
12-05 19:13:59.587 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5365.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":285.2,"liveStage:revision:verified:ms":66.9,"liveStage:Core asset:downloaded:ms":287.1,"liveStage:Core asset:hash-verified:ms":12.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":116.5,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":174.5,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":382.5,"liveStage:Details asset:downloaded:ms":710.6,"liveStage:Details asset:hash-verified:ms":34.5,"liveStage:Details asset:native-inflated-and-…
12-05 19:13:59.589 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:13:59.589 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:13:59.589 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:13:59.589 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:13:59.589 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:13:59.589 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:13:59.589 E/unknown:ReactNative(19609): _next@1:595553
```

### 106 audit 2 min
```
12-05 19:14:50.199 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":1974.1,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1177.3,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1177.3,"firstReadyFrameObserved":true,"firstReadyFrameMs":179.28256800002418,"backgroundSettleMs":579.6,"destinationReadinessMs":179.3,"backgroundTasks":"Product details, Search index availability","backMs":46.1,"firstBackMs":46.1,"firstBackDestination":"/performance-audit","ori…
12-05 19:14:50.200 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:14:50.200 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:14:50.200 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:14:50.200 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:14:50.200 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:14:50.200 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:14:50.200 E/unknown:ReactNative(19609): _next@1:595553
```

### 107 audit 3 min
```
12-05 19:16:07.018 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":8144.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-15","actionMs":110.6,"preActionWaitMs":0.8,"preActionQuietWindowReused":true…
12-05 19:16:07.019 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:16:07.019 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:16:07.019 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:16:07.019 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:16:07.019 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:16:07.019 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:16:07.019 E/unknown:ReactNative(19609): _next@1:595553
```

### 108 audit 4 min
```
12-05 19:17:26.756 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-first-pass.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (first-pass)","kind":"journey","status":"fail","durationMs":944.3,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-06:6f712f6459ac…:state-11","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":250.9,"preActionWaitMs":2.8,"preActionQuietWindowReus…
12-05 19:17:26.757 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:17:26.757 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:17:26.757 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:17:26.757 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:17:26.757 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:17:26.757 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:17:26.757 E/unknown:ReactNative(19609): _next@1:595553
```

### 109 audit 6 min
```
12-05 19:19:06.423 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":2071.8,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":101.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1277.1,"forwardWorkMs":1277.1,"navigationCommitMs":1134.5,"firstReadyFrameMs":1…
12-05 19:19:06.424 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:19:06.424 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:19:06.424 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:19:06.424 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:19:06.424 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:19:06.424 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:19:06.424 E/unknown:ReactNative(19609): _next@1:595553
```

### 110 audit 7 min
```
12-05 19:20:44.223 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-repeat.route.lender.product.open","label":"route.lender: product.open (repeat)","kind":"journey","status":"fail","durationMs":1326.6,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Broken%20Hill%20Bank%7C20%7CTRANS_AND_SAVINGS_ACCOUNTS%7CeCall%20Savings%20Account","expectedPath":"/product/Broken%20Hill%20Bank%7C20%7CTRANS_AND_SAVINGS_ACCOUNTS%7CeCall%20Savings%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":375.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":…
12-05 19:20:44.224 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:20:44.224 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:20:44.224 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:20:44.224 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:20:44.224 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:20:44.224 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:20:44.224 E/unknown:ReactNative(19609): _next@1:595553
```

### 111 audit 8 min
```
12-05 19:21:25.073 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":948.4,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":227,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":70.3,"forwardWorkMs":70.3,"navigationCommitMs":0,"firstReadyFrameMs":70.3,"firstReadyFrameObserved":t…
12-05 19:21:25.074 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:21:25.074 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:21:25.074 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:21:25.074 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:21:25.074 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:21:25.074 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:21:25.074 E/unknown:ReactNative(19609): _next@1:595553
```

### 112 audit 10 min
```
12-05 19:23:09.206 E/ReactNativeJS(19609): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxasjl4w-7f2162268c5ca314","check":{"id":"deep-repeat.redirect.catalogue.redirect.catalogue.verify","label":"redirect.catalogue: redirect.catalogue.verify (repeat)","kind":"journey","status":"fail","durationMs":2335.5,"metrics":{"journeyId":"redirect.catalogue.redirect.catalogue.verify","journeyLabel":"redirect.catalogue: redirect.catalogue.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.catalogue","semanticActionId":"redirect.catalogue.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":43.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1623.3,"forwardWorkMs":1623.3,"navigationCommitMs":1352.1,"fir…
12-05 19:23:09.207 E/unknown:ReactNative(19609): ?anon_0_@1:3785276
12-05 19:23:09.207 E/unknown:ReactNative(19609): ?anon_0_@1:3791176
12-05 19:23:09.207 E/unknown:ReactNative(19609): SyntheticError@1:163700
12-05 19:23:09.207 E/unknown:ReactNative(19609): Wrapper@1:164215
12-05 19:23:09.207 E/unknown:ReactNative(19609): _callSuper@1:149088
12-05 19:23:09.207 E/unknown:ReactNative(19609): _construct@1:164563
12-05 19:23:09.207 E/unknown:ReactNative(19609): _next@1:595553
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 135 | 7 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 35
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 334
CDR values within rate type and published term: value present 4718, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- scroll rates 2: No visible product rows

