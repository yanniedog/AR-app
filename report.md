# App explorer: 1.0.482 (538)

**Real-use session FAIL vs 1.0.481: 2 broken, 7 friction, 11 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: Dropped frames 55% to 71% on "scroll rates 2"
- Slower: "expand product facts" content 0.0 s to 2.4 s
- Slower: "scroll product fees" content 0.8 s to 3.2 s
- Slower: Dropped frames 47% to 63% on "open market"
- Slower: Dropped frames 54% to 73% on "return from term deposit quote"
- Slower: "search Macquarie" content 4.2 s to 7.7 s
- Slower: "leave removed product" content 2.2 s to 4.9 s
- Slower: "start compare from rates" content 0.1 s to 4.3 s
- Slower: Dropped frames 66% to 85% on "return from two-rate comparison"
- Slower: Dropped frames 61% to 80% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.4 s

**Initial Rates readiness:** 45.5 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 135 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.481
**Audit live: outcome failed | 1154 s | audit log 888642 bytes (audit-log.txt) https://paste.c-net.org/273ac935-cdfa-2dc4-3331-0fb783f5902a | debug log 5795399 bytes read from host https://paste.c-net.org/c0df0816-6e53-6eb0-9136-13921b0abab2**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3313 | -27903 | 754/1006 | 85 | 501 | 1 errors; start 3153ms |
| 2 | scroll rates 1 | 792 | +37 | 37/53 | 81 | 498 | boot js-start 658337, layout-mounted 658953, cache-read 659104, hydrated 659277, splash-hide 659277, manifest 660419, resolved 661054, core-fetched 667099, core-saved 667981, pricing-wait-suitability 668552, search-index-idle 668552, details-start 668840, details-fetched 679555, rows-prepared 687394, detail-filters-idle 687394, leading-requested 687394, last-pricing 687394, suitability-built 688653, post-refresh-wait 689112, leading-scoped 694124, leading-page 694124, pricing-ready 703516, last-rows 703516, rates-ready 703812, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 218, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15153, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 191, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 3 | scroll rates 2 | 724 | -2737 | 24/34 | 93 | 654 |  |
| 4 | scroll rates back | 704 | +7 |  |  | 558 |  |
| 5 | open product | 43 | -4 | 35/48 | 85 | 644 |  |
| 6 | scroll product | 741 | -24 | 31/49 | 89 | 645 |  |
| 7 | expand visible fees | 52 | +9 | 8/15 | 73 | 651 |  |
| 8 | expand product facts | 40 | +26 | 85/151 | 77 | 669 |  |
| 9 | scroll product fees | 752 | -7 | 34/54 | 81 | 665 |  |
| 10 | scroll product eligibility | 813 | +46 | 32/55 | 81 | 667 |  |
| 11 | expand eligibility | 14 | -1 | 202/277 | 81 | 646 |  |
| 12 | expand constraints | 49 | +8 | 8/14 | 53 | 633 |  |
| 13 | scroll product sources | 800 | -41 | 22/32 | 81 | 636 |  |
| 14 | back to rates | 47 | +2 | 13/23 | 77 | 632 |  |
| 15 | open lenders | 45 | +6 | 18/22 | 200 | 638 |  |
| 16 | scroll lenders | 813 | -43 | 20/22 | 133 | 636 |  |
| 17 | back from lenders | 45 | +7 | 6/7 | 200 | 638 |  |
| 18 | switch to savings and see a priced account | 56 | -14 | 46/75 | 93 | 650 |  |
| 19 | switch to term deposits and see a priced offer | 53 | -3 | 55/78 | 85 | 656 |  |
| 20 | switch to home loans | 43 | -11 | 17/28 | 65 | 668 |  |
| 21 | open filters | 73 | +33 | 20/23 | 150 | 667 |  |
| 22 | close filters | 38 | 0 | 8/9 | 200 | 666 |  |
| 23 | open market | 39 | +1 | 19/30 | 69 | 668 |  |
| 24 | open rba | 2670 | +239 | 74/90 | 69 | 683 |  |
| 25 | scroll rba | 761 | -39 | 32/52 | 69 | 676 |  |
| 26 | back from rba | 50 | +6 | 10/20 | 61 | 677 |  |
| 27 | scroll market | 766 | +10 | 26/39 | 85 | 676 |  |
| 28 | open saved | 40 | -1 | 11/16 | 65 | 679 |  |
| 29 | return to rates | 54 | +12 | 17/31 | 73 | 681 |  |
| 30 | verify Income Plus rate history | 46 | +4 | 27/38 | 85 | 706 |  |
| 31 | start category switch | 42 | -13 | 14/22 | 77 | 712 |  |
| 32 | open term deposits | 75 | +25 | 15/28 | 65 | 729 |  |
| 33 | verify term deposit rates | 714 | -84 | 19/30 | 77 | 726 |  |
| 34 | inspect term deposit quote | 44 | +6 | 235/331 | 81 | 801 |  |
| 35 | return from term deposit quote | 103 | +63 | 52/71 | 77 | 790 |  |
| 36 | restore home loans | 36 | -2 | 16/28 | 65 | 781 |  |
| 37 | start search from rates | 65 | +10 |  |  | 773 |  |
| 38 | open savings search | 39 | +2 | 18/28 | 69 | 787 |  |
| 39 | inspect savings quote | 42 | +3 | 261/357 | 85 | 858 |  |
| 40 | return from savings quote | 162 | -43 | 49/75 | 85 | 849 |  |
| 41 | search Macquarie | 2803 | -1516 | 81/92 | 150 | 836 | 1 errors |
| 42 | verify Macquarie result | 16 | 0 | 14/16 | 32 | 748 |  |
| 43 | clear query and restore results | 58 | +15 | 36/45 | 150 | 758 |  |
| 44 | return from savings search | 43 | 0 | 33/40 | 69 | 765 |  |
| 45 | start filter rollback | 58 | 0 | 13/16 | 16 | 757 |  |
| 46 | open mortgage filter draft | 39 | -17 | 21/26 | 250 | 763 |  |
| 47 | select fixed in draft | 39 | -6 | 12/13 | 109 | 761 |  |
| 48 | discard unsaved filter draft | 36 | -2 | 11/13 | 105 | 763 |  |
| 49 | verify fixed was not applied | 51 | +11 | 26/29 | 150 | 766 | 1 errors |
| 50 | close verified filter draft | 36 | -5 | 12/12 | 97 | 765 |  |
| 51 | start save from rates | 59 | +12 | 12/16 | 16 | 763 |  |
| 52 | open unsaved rate | 47 | -7 | 47/60 | 85 | 776 | 2 errors |
| 53 | save a rate | 48 | +11 | 7/16 | 46 | 775 |  |
| 54 | leave saved product | 46 | +4 | 13/22 | 81 | 776 |  |
| 55 | restart with a saved rate | 18140 | +4596 | 339/462 | 81 | 341 | 3 errors; start 6265ms; boot js-start 1230680, layout-mounted 1231403, hydrated 1231615, cache-read 1233029, core-ready 1233839, rows-prepared 1234009, search-index-idle 1234009, detail-filters-idle 1234009, leading-requested 1234009, last-pricing 1234009, splash-hide 1234010, manifest 1236367, resolved 1237008, leading-scoped 1239997, leading-page 1239997, pricing-ready 1244108, last-rows 1244108, rates-ready 1244462, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 81, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7219, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 221, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 44 |
| 56 | verify saved rate after restart | 53 | +13 | 22/38 | 109 | 429 |  |
| 57 | open product from saved rates | 42 | -4391 |  |  | 427 |  |
| 58 | remove saved rate | 44 | -4509 | 51/72 | 101 | 463 |  |
| 59 | leave removed product | 2277 | +2238 | 7/11 | 65 | 462 |  |
| 60 | follow browse rates recovery | 41 | 0 | 16/27 | 73 | 461 |  |
| 61 | start compare from rates | 2257 | +2206 | 2/2 | 32 | 475 |  |
| 62 | enter selection mode | 58 | +17 | 11/15 | 61 | 489 |  |
| 63 | select first comparison rate | 47 | +8 | 10/15 | 65 | 476 |  |
| 64 | select second comparison rate | 43 | +3 | 8/12 | 73 | 478 |  |
| 65 | open two-rate comparison | 45 | +2 | 18/29 | 200 | 491 |  |
| 66 | return from two-rate comparison | 42 | +1 | 22/26 | 109 | 489 |  |
| 67 | open savings profile | 58 | +15 | 16/30 | 73 | 487 |  |
| 68 | open savings features | 37 | -3 | 20/20 | 250 | 485 |  |
| 69 | require Card access | 45 | +9 | 13/14 | 121 | 536 |  |
| 70 | require PayID | 51 | +12 |  |  | 520 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 54 | +3 | 11/17 | 105 | 525 |  |
| 72 | clear audit requirements | 14 | -29 | 45/56 | 109 | 528 | not found: {"contains":"Clear all saved requirements"} |
| 73 | cold start | 23808 | +9043 | 36/44 | 121 | 350 | 3 errors; start 4615ms; boot js-start 1447994, layout-mounted 1448199, hydrated 1448305, cache-read 1449648, core-ready 1450496, pricing-wait-suitability 1450634, search-index-idle 1450634, splash-hide 1450635, manifest 1451976, resolved 1452943, details-cache-read 1455679, suitability-built 1455890, rows-prepared 1456002, detail-filters-idle 1456002, last-pricing 1456002, post-refresh-wait 1456554, pricing-ready 1469947, last-rows 1469947, rates-ready 1470524, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 245, pricing-scope-ms 13591, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 203, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 44 |
| 74 | /browse | 51 | +4 | 2/2 | 16 | 413 |  |
| 75 | /watchlist | 48 | -11 | 3/5 | 48 | 382 |  |
| 76 | /market | 45 | -4 |  |  | 425 |  |
| 77 | /tools | 70 | -4475 |  |  | 423 |  |
| 78 | /trends | 5679 | +5632 | 38/56 | 150 | 455 |  |
| 79 | /search | 52 | -4449 | 15/19 | 150 | 466 |  |
| 80 | /banks | 61 | +10 | 41/56 | 89 | 489 |  |
| 81 | /bank-rates | 59 | +13 | 23/34 | 65 | 476 |  |
| 82 | /categories | 43 | -3 | 35/49 | 105 | 521 |  |
| 83 | /catalogue | 3193 | +3142 | 32/44 | 93 | 492 |  |
| 84 | /compare | 43 | +4 | 15/18 | 105 | 515 |  |
| 85 | /matches | 44 | +5 | 38/51 | 85 | 486 |  |
| 86 | /calculator | 2585 | +2542 | 16/24 | 69 | 477 |  |
| 87 | /projections | 43 | +1 | 26/41 | 85 | 472 |  |
| 88 | /profile | 43 | +1 | 19/26 | 81 | 507 |  |
| 89 | /research | 48 | +3 | 18/27 | 69 | 489 |  |
| 90 | /rba | 53 | -4 | 16/27 | 65 | 505 |  |
| 91 | /rba-response | 53 | +8 | 23/36 | 69 | 495 |  |
| 92 | /settings | 43 | +4 | 29/42 | 65 | 502 |  |
| 93 | /about | 53 | +11 | 12/24 | 65 | 497 |  |
| 94 | /terms | 49 | +4 | 17/25 | 77 | 515 |  |
| 95 | /privacy | 49 | +4 | 2/2 | 38 | 502 |  |
| 96 | /third-party-notices | 48 | 0 | 17/24 | 69 | 531 |  |
| 97 | /node | 54 | +14 | 35/46 | 89 | 525 |  |
| 98 | /passthrough | 53 | +2 | 31/43 | 93 | 500 |  |
| 99 | /calculation-receipt | 47 | +2 | 16/23 | 97 | 514 |  |
| 100 | /rate-receipt | 51 | -4 | 8/11 | 65 | 518 |  |
| 101 | warm resume | 977 | +505 | 5/7 | 300 | 512 | start 434ms |
| 102 | cold relaunch | 10125 | +650 | 24/33 | 133 | 283 | 1 errors; start 4518ms |
| 103 | about | 52 | -7 | 14/22 | 150 | 267 |  |
| 104 | audit screen | 39 | +2 | 153/276 | 65 | 387 |  |
| 105 | audit 0 min | 0 | 0 | 31/35 | 109 | 537 | 19 errors |
| 106 | audit 1 min | 0 |  | 969/1112 | 109 | 731 | 80 errors |
| 107 | audit 2 min | 0 | 0 | 177/197 | 105 | 869 | 80 errors |
| 108 | audit 4 min | 0 | 0 | 843/943 | 113 | 841 | 80 errors |
| 109 | audit 5 min | 0 | 0 | 431/490 | 101 | 909 | 80 errors |
| 110 | audit 6 min | 0 | 0 | 686/778 | 109 | 1014 | 80 errors |
| 111 | audit 8 min | 0 | 0 | 304/351 | 117 | 897 | 80 errors |
| 112 | audit 10 min | 0 | 0 | 533/582 | 113 | 952 | 80 errors |
| 113 | audit 11 min | 0 | 0 | 303/339 | 121 | 956 | 80 errors |
| 114 | audit 12 min | 0 |  | 755/865 | 101 | 1030 | 80 errors |
| 115 | audit 13 min | 0 | 0 | 605/683 | 109 | 1039 | 80 errors |
| 116 | audit 15 min | 0 |  | 285/325 | 113 | 1045 | 76 errors |
| 117 | audit 16 min | 0 |  | 372/436 | 113 | 1011 | 80 errors |
| 118 | audit 18 min | 0 |  | 267/323 | 48 | 1066 |  |
| 119 | audit 19 min | 0 |  | 22/29 | 77 | 1103 |  |
| 120 | audit finished | 0 | 0 | 109/176 | 73 | 1140 |  |
| 121 | audit result 1 | 0 | 0 |  |  | 1139 |  |
| 122 | audit result 2 | 0 | 0 |  |  | 1139 |  |
| 123 | audit result 3 | 0 | 0 |  |  | 1137 |  |
| 124 | audit result 4 | 0 | 0 |  |  | 1141 |  |
| 125 | audit result 5 | 0 | 0 |  |  | 1139 |  |
| 126 | audit result 6 | 0 | 0 |  |  | 1139 |  |
| 127 | audit result 7 | 0 | 0 |  |  | 1142 |  |
| 128 | audit result 8 | 0 | 0 |  |  | 1140 |  |
| 129 | audit result 9 | 0 | 0 |  |  | 1143 |  |
| 130 | audit result 10 | 0 | 0 |  |  | 1141 |  |
| 131 | audit result 11 | 0 | 0 |  |  | 1143 |  |
| 132 | audit result 12 | 0 | 0 |  |  | 1144 |  |
| 133 | about for debug log | 4324 | +4268 | 21/36 | 61 | 1010 |  |
| 134 | debug log screen | 25 | +5 | 114/213 | 69 | 1019 |  |
| 135 | debug log uploaded | 0 | 0 | 25/30 | 129 | 1107 |  |

## Errors

### 1 open app
```
12-05 04:43:53.879 E/australianrates(14040): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 04:51:47.224 E/FrameTracker(14040): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 04:52:52.015 E/FrameTracker(14040): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 04:53:04.604 E/FrameTracker(14040): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 04:53:05.960 E/ImeBackDispatcher(14040): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 130577328
```

### 55 restart with a saved rate
```
12-05 04:53:26.253 E/australianrates(20331): Not starting debugger since process cannot load the jdwp agent.
12-05 04:53:32.360 E/SurfaceSyncGroup(20331): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 04:53:32.360 E/SurfaceSyncGroup(20331): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 73 cold start
```
12-05 04:57:04.562 E/australianrates(22790): Not starting debugger since process cannot load the jdwp agent.
12-05 04:57:08.985 E/SurfaceSyncGroup(22790): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 04:57:08.985 E/SurfaceSyncGroup(22790): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 102 cold relaunch
```
12-05 05:01:35.404 E/australianrates(26153): Not starting debugger since process cannot load the jdwp agent.
```

### 105 audit 0 min
```
12-05 05:02:55.659 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"audit-entry-start-response","label":"Audit start response","kind":"runtime","status":"fail","durationMs":330.4,"metrics":{"actionMs":34.5,"forwardWorkMs":330.4,"entryFeedbackObserved":true,"entryFirstCallbackMs":307.8,"executionAttempted":true,"measurementAvailable":true,"nonTimingFailure":false}}}
12-05 05:02:55.668 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:02:55.668 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:02:55.668 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:02:55.668 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:02:55.668 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:02:55.668 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:02:55.668 E/unknown:ReactNative(26153): _next@1:595361
```

### 106 audit 1 min
```
12-05 05:03:05.408 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9659.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":214.4,"liveStage:revision:verified:ms":46.2,"liveStage:Core asset:downloaded:ms":389.5,"liveStage:Core asset:hash-verified:ms":10.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":245.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":262.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":693.3,"liveStage:Details asset:downloaded:ms":1427.4,"liveStage:Details asset:hash-verified:ms":36.5,"liveStage:Details asset:native-inflated-a…
12-05 05:03:05.410 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:03:05.410 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:03:05.410 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:03:05.410 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:03:05.410 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:03:05.410 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:03:05.410 E/unknown:ReactNative(26153): _next@1:595361
```

### 107 audit 2 min
```
12-05 05:04:47.644 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"journey-lender-warm","label":"Lender details (warm)","kind":"journey","status":"fail","durationMs":1954.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":715.9,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"warm","expectedPath":"/bank/MyState%20Bank","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":715.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":96.06343999993987,"backgroundSettleMs":809.6,"destinationReadinessMs":96.1,"backgroundTasks":"Bank response analysis","backMs":152.9,"firstBackMs":152.9,"firstBackDestination":"/performance-audit","originReadinessMs":0.4,"backDestinat…
12-05 05:04:47.651 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:04:47.651 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:04:47.651 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:04:47.651 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:04:47.651 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:04:47.651 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:04:47.651 E/unknown:ReactNative(26153): _next@1:595361
```

### 108 audit 4 min
```
12-05 05:05:10.108 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":7001.4,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-29","actionMs":0.2,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-05 05:05:10.109 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:05:10.109 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:05:10.109 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:05:10.109 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:05:10.109 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:05:10.109 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:05:10.109 E/unknown:ReactNative(26153): _next@1:595361
```

### 109 audit 5 min
```
12-05 05:07:36.158 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":2044.3,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/MyState%20Bank%7C8ef148c1-1466-483d-ac3c-ecc133bf1a20%7CRESIDENTIAL_MORTGAGES%7CStandard%20Variable%20Loan","expectedPath":"/product/MyState%20Bank%7C8ef148c1-1466-483d-ac3c-ecc133bf1a20%7CRESIDENTIAL_MORTGAGES%7CStandard%20Variable%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":584.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-05 05:07:36.160 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:07:36.160 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:07:36.160 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:07:36.160 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:07:36.160 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:07:36.160 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:07:36.160 E/unknown:ReactNative(26153): _next@1:595361
```

### 110 audit 6 min
```
12-05 05:08:20.610 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1503,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/MyState%20Bank%7C8ef148c1-1466-483d-ac3c-ecc133bf1a20%7CRESIDENTIAL_MORTGAGES%7CStandard%20Variable%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRev…
12-05 05:08:20.611 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:08:20.611 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:08:20.611 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:08:20.611 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:08:20.611 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:08:20.611 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:08:20.611 E/unknown:ReactNative(26153): _next@1:595361
```

### 111 audit 8 min
```
12-05 05:09:59.556 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-first-pass.route.about.about.open","label":"route.about: about.open (first-pass)","kind":"journey","status":"fail","durationMs":1123.7,"metrics":{"journeyId":"route.about.about.open","journeyLabel":"route.about: about.open","iteration":"cold","passId":"first-pass","scenarioId":"route.about","semanticActionId":"about.open","depth":0,"plannedExpectedPath":"/about","expectedPath":"/about","expectedSurface":"about.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":316,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":140,"forwardWorkMs":140,"navigationCommitMs":0,"firstReadyFrameMs":140,"firstReadyFrameObserved":true,"readinessMs":140,"backgroundSettleMs":667.1,"readinessQuiet…
12-05 05:09:59.558 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:09:59.558 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:09:59.558 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:09:59.558 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:09:59.558 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:09:59.558 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:09:59.558 E/unknown:ReactNative(26153): _next@1:595361
```

### 112 audit 10 min
```
12-05 05:10:57.993 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-first-pass.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (first-pass)","kind":"journey","status":"fail","durationMs":10020.4,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":49.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":264.6,"firstReadyFrameObserved":false,"readinessMs":9695.1,"…
12-05 05:10:57.995 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:10:57.995 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:10:57.995 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:10:57.995 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:10:57.995 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:10:57.995 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:10:57.995 E/unknown:ReactNative(26153): _next@1:595361
```

### 113 audit 11 min
```
12-05 05:12:24.903 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":6944.6,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":37,"actionRevisionAfter":38,"renderRevisionBefore":"state-4","renderRevisionAfter":"state-11","actionMs":0.2,"preActionWaitMs":667.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-05 05:12:24.905 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:12:24.905 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:12:24.905 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:12:24.905 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:12:24.905 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:12:24.905 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:12:24.905 E/unknown:ReactNative(26153): _next@1:595361
```

### 114 audit 12 min
```
12-05 05:13:37.595 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":10018.3,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":98.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1337.1,"firstReadyFrameObserved":false,"readinessMs":8561.5,"backgroundSettleMs":0,"backgroundUnsettle…
12-05 05:13:37.597 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:13:37.597 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:13:37.597 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:13:37.597 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:13:37.597 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:13:37.597 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:13:37.597 E/unknown:ReactNative(26153): _next@1:595361
```

### 115 audit 13 min
```
12-05 05:15:08.328 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1555,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/MyState%20Bank%7C8ef148c1-1466-483d-ac3c-ecc133bf1a20%7CRESIDENTIAL_MORTGAGES%7CStandard%20Variable%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter"…
12-05 05:15:08.330 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:15:08.330 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:15:08.330 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:15:08.330 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:15:08.330 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:15:08.330 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:15:08.330 E/unknown:ReactNative(26153): _next@1:595361
```

### 116 audit 15 min
```
12-05 05:17:00.306 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-repeat.route.not-found.not-found.open","label":"route.not-found: not-found.open (repeat)","kind":"journey","status":"fail","durationMs":1121.2,"metrics":{"journeyId":"route.not-found.not-found.open","journeyLabel":"route.not-found: not-found.open","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.open","depth":0,"plannedExpectedPath":"/__audit-not-found__","expectedPath":"/__audit-not-found__","expectedSurface":"not-found.recovery","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":411.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":70,"forwardWorkMs":70,"navigationCommitMs":0.1,"firstReadyFrameMs":70,"firstReadyFrameObserved":true…
12-05 05:17:00.308 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:17:00.308 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:17:00.308 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:17:00.308 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:17:00.308 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:17:00.308 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:17:00.308 E/unknown:ReactNative(26153): _next@1:595361
```

### 117 audit 16 min
```
12-05 05:17:41.625 E/ReactNativeJS(26153): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9y51m9-9a0aa92d2ad66384","check":{"id":"deep-repeat.redirect.banks.redirect.banks.verify","label":"redirect.banks: redirect.banks.verify (repeat)","kind":"journey","status":"fail","durationMs":10006.5,"metrics":{"journeyId":"redirect.banks.redirect.banks.verify","journeyLabel":"redirect.banks: redirect.banks.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.banks","semanticActionId":"redirect.banks.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":226.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":689.3,"firstReadyFrameObserved":false,"readinessMs":9085.8,"backgroundSettleMs":0,"backgrou…
12-05 05:17:41.626 E/unknown:ReactNative(26153): ?anon_0_@1:3763237
12-05 05:17:41.626 E/unknown:ReactNative(26153): ?anon_0_@1:3769137
12-05 05:17:41.626 E/unknown:ReactNative(26153): SyntheticError@1:163508
12-05 05:17:41.626 E/unknown:ReactNative(26153): Wrapper@1:164023
12-05 05:17:41.626 E/unknown:ReactNative(26153): _callSuper@1:148896
12-05 05:17:41.626 E/unknown:ReactNative(26153): _construct@1:164371
12-05 05:17:41.626 E/unknown:ReactNative(26153): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 7 / 85 | 7 / 595 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: register brand unresolved 56, read 285
CDR values within rate type and published term: value present 4115, unmatched scope 3, source unit unverified 2, value absent 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

