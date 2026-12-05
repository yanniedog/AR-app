# App explorer: 1.0.476 (532)

**Real-use session FAIL vs 1.0.401: 2 broken, 9 friction, 7 slower**

- Broken: "open product from saved rates" failed: UI assertion failed: missing [{"label":"Saved","cls":"Button","clickable":true,"selected":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.9 s after "start search from rates"
- Friction: No reaction for at least 6.0 s after "start filter rollback"
- Friction: No reaction for at least 5.6 s after "start save from rates"
- Friction: No reaction for at least 4.9 s after "open product from saved rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand constraints" content 0.0 s to 2.4 s
- Slower: "scroll product sources" content 0.8 s to 3.0 s
- Slower: "open saved" content 0.0 s to 2.5 s
- Slower: "start category switch" content 0.1 s to 3.3 s
- Slower: "start search from rates" reaction from 2.4 s to at least 5.9 s
- Slower: "start filter rollback" reaction from 2.5 s to at least 6.0 s
- Slower: "start save from rates" reaction from 2.2 s to at least 5.6 s

**Initial Rates readiness:** 57.2 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 6 passed, 1 failed, 3 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 135 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.401
**Audit live: outcome failed | 877 s | audit log 878066 bytes (audit-log.txt) https://paste.c-net.org/1d418561-7790-d7d0-9b20-028df33af1c9 | debug log 5728191 bytes read from host https://paste.c-net.org/0e3509b6-8051-3ec8-27e3-e3bf64c8b72c**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 51775 | +48388 | 973/1270 | 89 | 537 | 1 UI dump failures; 1 errors; start 2962ms |
| 2 | scroll rates 1 | 759 | +3 | 32/48 | 81 | 529 | boot js-start 698833, layout-mounted 699527, cache-read 699704, hydrated 699916, splash-hide 699916, manifest 700980, resolved 701464, core-fetched 707436, core-saved 708434, pricing-wait-suitability 708736, search-index-idle 708736, details-start 708930, details-fetched 723518, rows-prepared 734439, detail-filters-idle 734439, leading-requested 734439, last-pricing 734439, suitability-built 738127, post-refresh-wait 739268, leading-scoped 745923, leading-page 745923, pricing-ready 755577, last-rows 755577, rates-ready 756004, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 233, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18332, filter-runs 2, filter-rows 37686, filter-yields 13, filter-ms 293, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 45 |
| 3 | scroll rates 2 | 739 | -88 | 27/36 | 101 | 739 |  |
| 4 | scroll rates back | 694 | -3 |  |  | 654 |  |
| 5 | open product | 37 | -5697 | 38/58 | 81 | 627 |  |
| 6 | scroll product | 727 | -69 | 14/26 | 77 | 635 |  |
| 7 | expand visible fees | 21 | +3 |  |  | 642 |  |
| 8 | expand product facts | 43 | 0 | 59/96 | 81 | 626 |  |
| 9 | scroll product fees | 705 | -97 | 18/29 | 81 | 638 |  |
| 10 | scroll product eligibility | 787 | +32 | 33/53 | 85 | 662 |  |
| 11 | expand eligibility | 41 | -3 | 7/15 | 57 | 632 |  |
| 12 | expand constraints | 46 | +29 | 9/15 | 65 | 634 |  |
| 13 | scroll product sources | 731 | -88 | 23/36 | 73 | 640 |  |
| 14 | back to rates | 42 | -10 | 16/25 | 69 | 631 |  |
| 15 | open lenders | 40 | -19 | 17/23 | 250 | 638 |  |
| 16 | scroll lenders | 1040 | +152 | 20/22 | 150 | 648 |  |
| 17 | back from lenders | 43 | +1 | 7/7 | 150 | 639 |  |
| 18 | switch to savings and see a priced account | 48 | +3 | 39/52 | 81 | 656 |  |
| 19 | switch to term deposits and see a priced offer | 41 | -4 | 62/87 | 85 | 672 |  |
| 20 | switch to home loans | 40 | -4 | 16/29 | 65 | 697 |  |
| 21 | open filters | 51 | +5 | 21/25 | 150 | 701 |  |
| 22 | close filters | 43 | -2 | 8/9 | 125 | 701 |  |
| 23 | open market | 38 | -22 | 19/31 | 69 | 706 |  |
| 24 | open rba | 2451 | +2397 | 17/30 | 57 | 730 |  |
| 25 | scroll rba | 793 | +40 | 32/55 | 69 | 723 |  |
| 26 | back from rba | 43 | -75 | 12/19 | 73 | 723 |  |
| 27 | scroll market | 740 | -55 | 33/46 | 65 | 723 |  |
| 28 | open saved | 39 | -7 | 12/20 | 97 | 726 |  |
| 29 | return to rates | 41 | -10 | 26/47 | 65 | 732 |  |
| 30 | verify Income Plus rate history | 52 |  | 27/38 | 85 | 773 |  |
| 31 | start category switch | 72 | +18 | 17/25 | 65 | 773 |  |
| 32 | open term deposits | 50 | +4 | 18/29 | 61 | 782 |  |
| 33 | verify term deposit rates | 800 | -10 | 36/56 | 73 | 789 |  |
| 34 | inspect term deposit quote | 50 | +1 | 242/332 | 85 | 871 |  |
| 35 | return from term deposit quote | 203 |  | 48/75 | 81 | 872 |  |
| 36 | restore home loans | 44 |  | 16/27 | 65 | 774 |  |
| 37 | start search from rates | 57 | -31 | 2/2 | 16 | 767 |  |
| 38 | open savings search | 40 | -21 | 15/28 | 61 | 762 |  |
| 39 | inspect savings quote | 44 | -3 | 38/59 | 81 | 763 |  |
| 40 | return from savings quote | 44 |  | 13/23 | 57 | 766 |  |
| 41 | search Macquarie | 2772 |  | 99/105 | 150 | 787 | 1 errors |
| 42 | verify Macquarie result | 16 |  | 14/16 | 16 | 768 |  |
| 43 | clear query and restore results | 69 |  | 48/52 | 129 | 780 |  |
| 44 | return from savings search | 43 |  | 29/38 | 93 | 785 |  |
| 45 | start filter rollback | 92 | -55 | 17/20 | 19 | 797 |  |
| 46 | open mortgage filter draft | 44 | -11 | 23/26 | 200 | 784 |  |
| 47 | select fixed in draft | 46 |  | 11/14 | 105 | 783 |  |
| 48 | discard unsaved filter draft | 39 |  | 11/13 | 105 | 784 |  |
| 49 | verify fixed was not applied | 44 |  | 29/29 | 150 | 786 | 1 errors |
| 50 | close verified filter draft | 38 |  | 10/13 | 150 | 786 |  |
| 51 | start save from rates | 56 | +1 | 18/20 | 16 | 803 | 1 errors |
| 52 | open unsaved rate | 44 |  | 96/130 | 81 | 808 | 1 errors |
| 53 | save a rate | 44 |  | 9/15 | 61 | 804 | 1 errors |
| 54 | leave saved product | 40 |  | 16/22 | 65 | 804 |  |
| 55 | restart with a saved rate | 20662 |  | 359/495 | 85 | 355 | 3 errors; start 6074ms; boot js-start 1248045, layout-mounted 1248605, hydrated 1249290, cache-read 1250718, core-ready 1251548, rows-prepared 1251715, search-index-idle 1251715, detail-filters-idle 1251715, leading-requested 1251715, last-pricing 1251715, splash-hide 1251717, manifest 1254932, resolved 1256032, leading-scoped 1258190, leading-page 1258190, pricing-ready 1262961, last-rows 1262961, rates-ready 1263331, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 91, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7369, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 259, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 24 |
| 56 | verify saved rate after restart | 42 |  | 18/29 | 93 | 372 |  |
| 57 | open product from saved rates | 109 |  |  |  | 434 | UI assertion failed: missing [{"label":"Saved","cls":"Button","clickable":true,"selected":true},"Calculate"], still visible [] |
| 58 | start compare from rates | 2245 | +2184 | 21/32 | 150 | 445 |  |
| 59 | enter selection mode | 75 |  | 11/17 | 48 | 465 |  |
| 60 | select first comparison rate | 41 |  | 12/15 | 48 | 495 |  |
| 61 | select second comparison rate | 40 |  | 8/15 | 65 | 475 |  |
| 62 | open two-rate comparison | 53 |  | 21/33 | 93 | 486 |  |
| 63 | return from two-rate comparison | 41 |  | 20/31 | 89 | 485 |  |
| 64 | open savings profile | 41 | -104 | 22/30 | 81 | 503 |  |
| 65 | open savings features | 45 | 0 | 20/22 | 350 | 484 |  |
| 66 | require Card access | 44 | -14 | 12/15 | 93 | 499 |  |
| 67 | require PayID | 37 | -15 |  |  | 505 |  |
| 68 | require Unlimited transactions | 42 | -20 | 19/26 | 105 | 551 |  |
| 69 | require Bill payment | 51 | -13 |  |  | 530 |  |
| 70 | save four savings features | 42 | -6 | 30/32 | 129 | 552 |  |
| 71 | open savings rate kinds | 52 | -6 |  |  | 546 |  |
| 72 | choose ongoing savings | 54 | -70 | 42/50 | 150 | 549 |  |
| 73 | reconcile saved savings matches | 4639 | +2310 | 47/68 | 81 | 553 |  |
| 74 | narrow saved accounts to an empty search | 4967 |  | 92/100 | 150 | 555 | UI assertion failed: missing ["No matching products"], still visible [] |
| 75 | restore audit profile | 122 | +68 | 42/60 | 61 | 562 | 1 errors |
| 76 | clear audit requirements | 50 | -2 | 37/67 | 81 | 577 |  |
| 77 | leave savings profile | 47 | -4 |  |  | 568 |  |
| 78 | cold start | 13851 | -930 | 27/33 | 150 | 383 | 3 errors; start 4410ms; boot js-start 1531587, layout-mounted 1531809, hydrated 1531847, cache-read 1533242, core-ready 1534044, rows-prepared 1534173, search-index-idle 1534173, detail-filters-idle 1534173, leading-requested 1534173, last-pricing 1534173, splash-hide 1534175, manifest 1535793, leading-scoped 1536722, leading-page 1536722, resolved 1536760, pricing-ready 1538381, last-rows 1538381, rates-ready 1538897, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2529, filter-runs 2, filter-rows 37686, filter-yields 14, filter-ms 353, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 74 |
| 79 | /browse | 54 | +19 | 4/4 | 32 | 378 |  |
| 80 | /watchlist | 45 | +15 | 15/22 | 53 | 395 |  |
| 81 | /market | 58 | +27 |  |  | 451 |  |
| 82 | /tools | 5637 | +5610 | 16/26 | 150 | 474 |  |
| 83 | /trends | 54 | +27 | 27/39 | 109 | 477 |  |
| 84 | /search | 45 | +16 |  |  | 477 |  |
| 85 | /banks | 5413 | +5350 | 48/65 | 117 | 526 |  |
| 86 | /bank-rates | 55 | +23 | 20/28 | 69 | 501 |  |
| 87 | /categories | 3901 | +3868 | 43/52 | 81 | 559 |  |
| 88 | /catalogue | 69 | +35 | 33/47 | 117 | 513 |  |
| 89 | /compare | 58 | +1 | 13/17 | 133 | 508 |  |
| 90 | /matches | 53 | +16 | 33/42 | 101 | 503 |  |
| 91 | /calculator | 2708 | +2668 | 16/22 | 97 | 512 |  |
| 92 | /projections | 45 | +8 | 28/41 | 85 | 510 |  |
| 93 | /profile | 48 | +14 | 19/26 | 77 | 519 |  |
| 94 | /research | 49 | +16 | 21/29 | 77 | 523 |  |
| 95 | /rba | 46 | +8 | 16/27 | 57 | 514 |  |
| 96 | /rba-response | 44 | +13 | 24/33 | 73 | 541 |  |
| 97 | /settings | 46 | +16 | 27/42 | 81 | 528 |  |
| 98 | /about | 46 | +13 | 18/25 | 73 | 530 |  |
| 99 | /terms | 56 | +22 | 17/25 | 65 | 532 |  |
| 100 | /privacy | 50 | +15 | 2/2 | 16 | 556 |  |
| 101 | /third-party-notices | 54 | +18 | 17/25 | 73 | 557 |  |
| 102 | /node | 52 | +20 | 32/48 | 93 | 548 |  |
| 103 | /passthrough | 45 | +3 | 34/47 | 97 | 542 |  |
| 104 | /calculation-receipt | 49 | +19 | 16/25 | 69 | 539 |  |
| 105 | /rate-receipt | 51 | +14 | 8/13 | 61 | 554 |  |
| 106 | warm resume | 1172 | +934 | 7/7 | 250 | 555 | start 751ms |
| 107 | cold relaunch | 13508 | -1652 | 32/38 | 200 | 378 | 3 errors; start 4549ms; boot js-start 1800149, layout-mounted 1800372, hydrated 1800419, cache-read 1801855, core-ready 1802697, rows-prepared 1802835, search-index-idle 1802835, detail-filters-idle 1802835, leading-requested 1802835, last-pricing 1802835, splash-hide 1802837, manifest 1805164, leading-scoped 1805682, leading-page 1805682, resolved 1806273, pricing-ready 1807532, last-rows 1807532, rates-ready 1807875, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2293, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 254, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 26 |
| 108 | about | 48 | -2 | 13/21 | 69 | 375 |  |
| 109 | audit screen | 42 | +13 | 120/206 | 61 | 437 |  |
| 110 | audit 0 min | 0 | 0 | 31/35 | 89 | 622 |  |
| 111 | audit 2 min | 0 | 0 | 1256/1417 | 109 | 879 | 80 errors |
| 112 | audit 3 min | 0 |  | 958/1097 | 109 | 959 | 80 errors |
| 113 | audit 5 min | 0 | 0 | 708/794 | 105 | 1025 | 80 errors |
| 114 | audit 7 min | 0 | 0 | 792/876 | 121 | 994 | 80 errors |
| 115 | audit 8 min | 0 | 0 | 910/1053 | 113 | 1091 | 80 errors |
| 116 | audit 10 min | 0 | 0 | 423/492 | 101 | 1055 | 80 errors |
| 117 | audit 12 min | 0 |  | 872/996 | 113 | 1042 | 80 errors |
| 118 | audit 13 min | 0 | 0 | 158/191 | 48 | 1072 |  |
| 119 | audit 14 min | 0 | 0 | 32/47 | 77 | 1105 |  |
| 120 | audit finished | 0 | 0 | 91/165 | 69 | 1100 |  |
| 121 | audit result 1 | 0 | 0 |  |  | 1091 |  |
| 122 | audit result 2 | 0 | 0 |  |  | 1094 |  |
| 123 | audit result 3 | 0 | 0 |  |  | 1092 |  |
| 124 | audit result 4 | 0 | 0 |  |  | 1092 |  |
| 125 | audit result 5 | 0 | 0 |  |  | 1095 |  |
| 126 | audit result 6 | 0 | 0 |  |  | 1093 |  |
| 127 | audit result 7 | 0 | 0 |  |  | 1096 |  |
| 128 | audit result 8 | 0 | 0 |  |  | 1095 |  |
| 129 | audit result 9 | 0 | 0 |  |  | 1096 |  |
| 130 | audit result 10 | 0 | 0 |  |  | 1097 |  |
| 131 | audit result 11 | 0 | 0 |  |  | 1095 |  |
| 132 | audit result 12 | 0 | 0 |  |  | 1095 |  |
| 133 | about for debug log | 3926 | +563 | 23/32 | 61 | 1111 |  |
| 134 | debug log screen | 24 | +24 | 114/209 | 61 | 1122 |  |
| 135 | debug log uploaded | 0 | 0 | 21/30 | 150 | 1245 |  |

## Errors

### 1 open app
```
12-05 00:11:48.671 E/australianrates(13769): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 00:19:13.218 E/FrameTracker(13769): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 00:20:20.982 E/FrameTracker(13769): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 00:20:33.572 E/FrameTracker(13769): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 00:20:36.080 E/ImeBackDispatcher(13769): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 220002985
```

### 53 save a rate
```
12-05 00:20:46.541 E/FrameTracker(13769): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 00:20:58.360 E/australianrates(19856): Not starting debugger since process cannot load the jdwp agent.
12-05 00:21:04.298 E/SurfaceSyncGroup(19856): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:21:04.299 E/SurfaceSyncGroup(19856): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 75 restore audit profile
```
12-05 00:24:49.561 E/FrameTracker(19856): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 78 cold start
```
12-05 00:25:42.475 E/australianrates(23217): Not starting debugger since process cannot load the jdwp agent.
12-05 00:25:46.751 E/SurfaceSyncGroup(23217): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:25:46.756 E/SurfaceSyncGroup(23217): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 107 cold relaunch
```
12-05 00:30:11.145 E/australianrates(26509): Not starting debugger since process cannot load the jdwp agent.
12-05 00:30:15.425 E/SurfaceSyncGroup(26509): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:30:15.426 E/SurfaceSyncGroup(26509): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 111 audit 2 min
```
12-05 00:31:28.016 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9407.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":103.8,"liveStage:revision:verified:ms":68.2,"liveStage:Core asset:downloaded:ms":355.4,"liveStage:Core asset:hash-verified:ms":8.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":166.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":231.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":667.8,"liveStage:Details asset:downloaded:ms":1458.4,"liveStage:Details asset:hash-verified:ms":18.3,"liveStage:Details asset:native-inflated-and-…
12-05 00:31:28.017 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:31:28.017 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:31:28.017 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:31:28.017 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:31:28.017 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:31:28.017 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:31:28.017 E/unknown:ReactNative(26509): _next@1:595361
```

### 112 audit 3 min
```
12-05 00:33:46.276 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":5127.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-15","actionMs":139.8,"preActionWaitMs":1.1,"preActionQuietWindowReused":true…
12-05 00:33:46.277 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:33:46.277 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:33:46.277 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:33:46.277 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:33:46.277 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:33:46.277 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:33:46.277 E/unknown:ReactNative(26509): _next@1:595361
```

### 113 audit 5 min
```
12-05 00:35:27.913 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1662.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Suncorp%20Bank%7CKS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CKids%20Savings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2…
12-05 00:35:27.915 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:35:27.915 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:35:27.915 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:35:27.915 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:35:27.915 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:35:27.915 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:35:27.915 E/unknown:ReactNative(26509): _next@1:595361
```

### 114 audit 7 min
```
12-05 00:37:08.776 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-first-pass.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (first-pass)","kind":"journey","status":"fail","durationMs":938.9,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":230.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0…
12-05 00:37:08.777 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:37:08.777 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:37:08.777 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:37:08.777 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:37:08.777 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:37:08.777 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:37:08.777 E/unknown:ReactNative(26509): _next@1:595361
```

### 115 audit 8 min
```
12-05 00:38:29.781 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":5997.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-10","actionMs":145.2,"preActionWaitMs":660.9,"preActionQuietWindowReused":false,"preActi…
12-05 00:38:29.782 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:38:29.782 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:38:29.782 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:38:29.782 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:38:29.782 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:38:29.782 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:38:29.782 E/unknown:ReactNative(26509): _next@1:595361
```

### 116 audit 10 min
```
12-05 00:40:10.279 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1617.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Suncorp%20Bank%7CKS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CKids%20Savings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-05:…
12-05 00:40:10.280 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:40:10.280 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:40:10.280 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:40:10.280 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:40:10.280 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:40:10.280 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:40:10.280 E/unknown:ReactNative(26509): _next@1:595361
```

### 117 audit 12 min
```
12-05 00:41:10.814 E/ReactNativeJS(26509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ofvsx-3662b9db739ca591","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10011.6,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-05 00:41:10.816 E/unknown:ReactNative(26509): ?anon_0_@1:3763237
12-05 00:41:10.816 E/unknown:ReactNative(26509): ?anon_0_@1:3769137
12-05 00:41:10.816 E/unknown:ReactNative(26509): SyntheticError@1:163508
12-05 00:41:10.816 E/unknown:ReactNative(26509): Wrapper@1:164023
12-05 00:41:10.816 E/unknown:ReactNative(26509): _callSuper@1:148896
12-05 00:41:10.816 E/unknown:ReactNative(26509): _construct@1:164371
12-05 00:41:10.816 E/unknown:ReactNative(26509): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 10 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 7 / 85 | 8 / 595 |

Visible tier observations: matched 45
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: none measured
Direct bank CDR product checks: register brand unresolved 56, read 284
CDR values within rate type and published term: value present 3925, unmatched scope 3, source unit unverified 2, value absent 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

