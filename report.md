# App explorer: 1.0.483 (539)

**Real-use session FAIL vs 1.0.482: 2 broken, 9 friction, 5 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll product eligibility"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 5.8 s after "start search from rates"
- Friction: No reaction for at least 6.0 s after "start filter rollback"
- Friction: No reaction for at least 5.5 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: Dropped frames 63% to 81% on "scroll product fees"
- Slower: Dropped frames 58% to 74% on "scroll product eligibility"
- Slower: "scroll product eligibility" reaction from 3.2 s to at least 5.6 s
- Slower: Dropped frames 55% to 70% on "return to rates"
- Slower: Dropped frames 62% to 83% on "open two-rate comparison"

**Initial Rates readiness:** 60.9 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 131 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.482
**Audit live: outcome failed | 932 s | audit log 874330 bytes (audit-log.txt) https://paste.c-net.org/241eacc1-ebcd-03eb-6d09-dabb3a69f5e1 | debug log 5691090 bytes read from host https://paste.c-net.org/57f1c2ae-78b5-7358-3425-0445506cc985**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 51683 | +48370 | 1006/1364 | 89 | 495 | 1 UI dump failures; 1 errors; start 2973ms |
| 2 | scroll rates 1 | 805 | +13 | 31/50 | 97 | 488 | boot js-start 679939, layout-mounted 680379, cache-read 680518, hydrated 680695, splash-hide 680695, manifest 682053, resolved 682364, core-fetched 688883, core-saved 689738, pricing-wait-suitability 690188, search-index-idle 690188, details-start 690438, details-fetched 706078, rows-prepared 719313, detail-filters-idle 719313, leading-requested 719313, last-pricing 719313, suitability-built 722297, post-refresh-wait 723349, leading-scoped 728974, leading-page 728974, pricing-ready 740160, last-rows 740160, rates-ready 740870, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 242, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18620, filter-runs 2, filter-rows 37686, filter-yields 21, filter-ms 558, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 44 |
| 3 | scroll rates 2 | 824 | +100 | 22/35 | 105 | 651 |  |
| 4 | scroll rates back | 711 | +7 |  |  | 569 |  |
| 5 | open product | 59 | +16 | 40/56 | 93 | 654 |  |
| 6 | scroll product | 761 | +20 | 35/49 | 85 | 653 |  |
| 7 | expand visible fees | 2317 | +2265 | 11/15 | 69 | 654 |  |
| 8 | expand product facts | 15 | -25 | 235/336 | 81 | 693 |  |
| 9 | scroll product fees | 790 | +38 | 25/31 | 73 | 638 |  |
| 10 | scroll product eligibility | 749 | -64 | 25/34 | 77 | 650 |  |
| 11 | expand eligibility | 14 | 0 | 220/302 | 81 | 650 |  |
| 12 | expand constraints | 13 | -36 | 219/301 | 81 | 649 |  |
| 13 | scroll product sources | 823 | +23 | 25/34 | 85 | 637 |  |
| 14 | back to rates | 37 | -10 | 14/23 | 69 | 668 |  |
| 15 | open lenders | 36 | -9 | 20/25 | 200 | 645 |  |
| 16 | scroll lenders | 857 | +44 | 17/22 | 150 | 642 |  |
| 17 | back from lenders | 36 | -9 | 6/6 | 150 | 645 |  |
| 18 | switch to savings and see a priced account | 51 | -5 | 42/56 | 81 | 653 |  |
| 19 | switch to term deposits and see a priced offer | 44 | -9 | 50/75 | 85 | 664 |  |
| 20 | switch to home loans | 53 | +10 | 17/28 | 57 | 690 |  |
| 21 | open filters | 52 | -21 | 20/21 | 200 | 694 |  |
| 22 | close filters | 35 | -3 | 8/9 | 150 | 694 |  |
| 23 | open market | 36 | -3 | 16/31 | 61 | 701 |  |
| 24 | open rba | 2508 | -162 | 19/29 | 65 | 722 |  |
| 25 | scroll rba | 711 | -50 | 34/51 | 69 | 716 |  |
| 26 | back from rba | 42 | -8 | 12/20 | 61 | 716 |  |
| 27 | scroll market | 727 | -39 | 14/24 | 65 | 715 |  |
| 28 | open saved | 44 | +4 | 21/31 | 81 | 720 |  |
| 29 | return to rates | 37 | -17 | 21/30 | 69 | 725 |  |
| 30 | verify Income Plus rate history | 55 | +9 | 29/38 | 81 | 776 |  |
| 31 | start category switch | 67 | +25 | 17/25 | 77 | 771 |  |
| 32 | open term deposits | 41 | -34 | 17/29 | 57 | 778 |  |
| 33 | verify term deposit rates | 702 | -12 | 16/32 | 65 | 774 |  |
| 34 | inspect term deposit quote | 38 | -6 | 239/344 | 93 | 831 |  |
| 35 | return from term deposit quote | 234 | +131 | 45/69 | 81 | 851 |  |
| 36 | restore home loans | 45 | +9 | 17/28 | 69 | 835 |  |
| 37 | start search from rates | 43 | -22 | 2/2 | 16 | 842 |  |
| 38 | open savings search | 53 | +14 | 16/30 | 61 | 817 |  |
| 39 | inspect savings quote | 49 | +7 | 40/59 | 85 | 767 |  |
| 40 | return from savings quote | 41 | -121 | 14/24 | 85 | 771 |  |
| 41 | search Macquarie | 3367 | +564 | 78/88 | 150 | 793 | 1 errors |
| 42 | verify Macquarie result | 24 | +8 | 14/15 | 16 | 773 |  |
| 43 | clear query and restore results | 37 | -21 | 39/43 | 150 | 783 |  |
| 44 | return from savings search | 48 | +5 | 30/38 | 73 | 788 |  |
| 45 | start filter rollback | 54 | -4 | 18/21 | 16 | 804 |  |
| 46 | open mortgage filter draft | 43 | +4 | 19/23 | 150 | 790 |  |
| 47 | select fixed in draft | 44 | +5 | 12/13 | 109 | 787 |  |
| 48 | discard unsaved filter draft | 37 | +1 | 11/13 | 113 | 788 |  |
| 49 | verify fixed was not applied | 45 | -6 | 24/29 | 150 | 792 | 1 errors |
| 50 | close verified filter draft | 37 | +1 | 12/14 | 150 | 790 |  |
| 51 | start save from rates | 55 | -4 | 19/20 | 32 | 810 | 1 errors |
| 52 | open unsaved rate | 55 | +8 | 112/155 | 85 | 832 | 1 errors |
| 53 | save a rate | 52 | +4 | 9/17 | 57 | 809 | 1 errors |
| 54 | leave saved product | 55 | +9 | 13/22 | 69 | 809 |  |
| 55 | restart with a saved rate | 20424 | +2284 | 372/526 | 85 | 374 | 1 errors; start 6029ms; boot js-start 1374089, layout-mounted 1374557, hydrated 1375769, cache-read 1376773, core-ready 1377590, rows-prepared 1377753, search-index-idle 1377753, detail-filters-idle 1377753, leading-requested 1377754, last-pricing 1377754, splash-hide 1377755, manifest 1381396, resolved 1382324, leading-scoped 1384648, leading-page 1384648, pricing-ready 1389364, last-rows 1389364, rates-ready 1389722, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7620, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 209, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 59 |
| 56 | verify saved rate after restart | 47 | -6 | 30/43 | 85 | 439 |  |
| 57 | open product from saved rates | 45 | +3 |  |  | 438 |  |
| 58 | remove saved rate | 45 | +1 | 52/79 | 81 | 480 |  |
| 59 | leave removed product | 4802 | +2525 | 7/11 | 65 | 469 |  |
| 60 | follow browse rates recovery | 49 | +8 | 16/29 | 117 | 473 |  |
| 61 | start compare from rates | 58 | -2199 | 4/4 | 16 | 502 |  |
| 62 | enter selection mode | 44 | -14 | 10/13 | 81 | 481 |  |
| 63 | select first comparison rate | 43 | -4 | 10/13 | 65 | 468 |  |
| 64 | select second comparison rate | 45 | +2 | 9/12 | 73 | 475 |  |
| 65 | open two-rate comparison | 39 | -6 | 25/30 | 150 | 482 |  |
| 66 | return from two-rate comparison | 45 | +3 | 22/28 | 109 | 482 |  |
| 67 | open savings profile | 63 | +5 | 19/31 | 73 | 484 |  |
| 68 | open savings features | 79 | +42 | 19/21 | 300 | 480 |  |
| 69 | require Card access | 42 | -3 | 12/14 | 89 | 527 |  |
| 70 | require PayID | 39 | -12 |  |  | 538 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 57 | +3 | 14/17 | 150 | 523 |  |
| 72 | clear audit requirements | 14 | 0 | 47/58 | 101 | 547 | not found: {"contains":"Clear all saved requirements"} |
| 73 | cold start | 10167 | -13641 | 24/31 | 350 | 277 | 1 errors; start 4353ms |
| 74 | /browse | 49 | -2 | 7/10 | 113 | 347 | boot js-start 1595222, layout-mounted 1595420, hydrated 1595537, cache-read 1596872, core-ready 1597714, pricing-wait-suitability 1597844, search-index-idle 1597844, splash-hide 1597846, manifest 1600064, resolved 1600441, details-cache-read 1603546, suitability-built 1603629, rows-prepared 1603651, detail-filters-idle 1603651, last-pricing 1603651, post-refresh-wait 1603943, pricing-ready 1611945, last-rows 1611945, rates-ready 1612503, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 194, pricing-scope-ms 8116, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 213, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 45 |
| 75 | /watchlist | 55 | +7 | 5/5 | 48 | 405 |  |
| 76 | /market | 42 | -3 |  |  | 390 |  |
| 77 | /tools | 44 | -26 |  |  | 388 |  |
| 78 | /trends | 2355 | -3324 | 38/54 | 105 | 436 |  |
| 79 | /search | 42 | -10 | 23/28 | 125 | 464 |  |
| 80 | /banks | 54 | -7 | 38/48 | 101 | 452 |  |
| 81 | /bank-rates | 45 | -14 | 25/29 | 101 | 476 |  |
| 82 | /categories | 48 | +5 | 38/50 | 101 | 501 |  |
| 83 | /catalogue | 3182 | -11 | 31/40 | 101 | 472 |  |
| 84 | /compare | 40 | -3 | 13/14 | 113 | 484 |  |
| 85 | /matches | 2879 | +2835 | 34/42 | 81 | 491 |  |
| 86 | /calculator | 44 | -2541 | 19/25 | 77 | 486 |  |
| 87 | /projections | 49 | +6 | 19/27 | 81 | 497 |  |
| 88 | /profile | 46 | +3 | 17/26 | 81 | 499 |  |
| 89 | /research | 53 | +5 | 22/30 | 77 | 505 |  |
| 90 | /rba | 81 | +28 | 17/26 | 65 | 505 |  |
| 91 | /rba-response | 45 | -8 | 26/38 | 65 | 513 |  |
| 92 | /settings | 47 | +4 | 31/45 | 65 | 540 |  |
| 93 | /about | 52 | -1 | 19/26 | 65 | 513 |  |
| 94 | /terms | 46 | -3 | 17/25 | 73 | 514 |  |
| 95 | /privacy | 52 | +3 | 1/2 | 16 | 526 |  |
| 96 | /third-party-notices | 47 | -1 | 15/26 | 65 | 516 |  |
| 97 | /node | 40 | -14 | 33/45 | 97 | 500 |  |
| 98 | /passthrough | 3049 | +2996 | 33/47 | 101 | 498 |  |
| 99 | /calculation-receipt | 48 | +1 | 14/25 | 73 | 508 |  |
| 100 | /rate-receipt | 48 | -3 | 10/12 | 69 | 504 |  |
| 101 | warm resume | 883 | -94 | 6/6 | 200 | 499 |  |
| 102 | cold relaunch | 9835 | -290 | 18/23 | 400 | 270 | 3 errors; start 4602ms |
| 103 | about | 3024 | +2972 | 20/26 | 150 | 400 | boot js-start 1854845, layout-mounted 1855065, hydrated 1855148, cache-read 1856537, core-ready 1857358, pricing-wait-suitability 1857483, search-index-idle 1857483, splash-hide 1857485, manifest 1859191, resolved 1859660, details-cache-read 1862783, suitability-built 1862869, rows-prepared 1862897, detail-filters-idle 1862897, last-pricing 1862897, post-refresh-wait 1863204, pricing-ready 1871198, last-rows 1871198, rates-ready 1871792, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 193, pricing-scope-ms 8119, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 203, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 104 | audit screen | 46 | +7 | 122/206 | 69 | 389 |  |
| 105 | audit 0 min | 0 | 0 | 28/34 | 89 | 678 |  |
| 106 | audit 2 min | 0 | 0 | 1329/1509 | 113 | 900 | 80 errors |
| 107 | audit 4 min | 0 | 0 | 887/1012 | 109 | 881 | 80 errors |
| 108 | audit 5 min | 0 | 0 | 679/773 | 101 | 1042 | 80 errors |
| 109 | audit 7 min | 0 |  | 748/836 | 121 | 995 | 80 errors |
| 110 | audit 8 min | 0 | 0 | 598/676 | 113 | 965 | 80 errors |
| 111 | audit 9 min | 0 |  | 353/391 | 105 | 989 | 80 errors |
| 112 | audit 10 min | 0 | 0 | 674/769 | 105 | 1090 | 80 errors |
| 113 | audit 12 min | 0 | 0 | 589/676 | 113 | 1098 | 80 errors |
| 114 | audit 13 min | 0 | 0 | 251/313 | 44 | 998 |  |
| 115 | audit 15 min | 0 | 0 | 22/31 | 93 | 1129 |  |
| 116 | audit finished | 0 | 0 | 91/159 | 65 | 1076 |  |
| 117 | audit result 1 | 0 | 0 |  |  | 1059 |  |
| 118 | audit result 2 | 0 | 0 |  |  | 1058 |  |
| 119 | audit result 3 | 0 | 0 |  |  | 1061 |  |
| 120 | audit result 4 | 0 | 0 |  |  | 1059 |  |
| 121 | audit result 5 | 0 | 0 |  |  | 1059 |  |
| 122 | audit result 6 | 0 | 0 |  |  | 1063 |  |
| 123 | audit result 7 | 0 | 0 |  |  | 1061 |  |
| 124 | audit result 8 | 0 | 0 |  |  | 1064 |  |
| 125 | audit result 9 | 0 | 0 |  |  | 1062 |  |
| 126 | audit result 10 | 0 | 0 |  |  | 1061 |  |
| 127 | audit result 11 | 0 | 0 |  |  | 1065 |  |
| 128 | audit result 12 | 0 | 0 |  |  | 1063 |  |
| 129 | about for debug log | 78 | -4246 | 24/31 | 85 | 1078 |  |
| 130 | debug log screen | 17 | -8 | 113/215 | 57 | 1081 |  |
| 131 | debug log uploaded | 0 | 0 | 28/31 | 113 | 1194 |  |

## Errors

### 1 open app
```
12-05 05:39:28.655 E/australianrates(13826): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 05:49:20.408 E/FrameTracker(13826): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 05:50:26.084 E/FrameTracker(13826): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 05:50:39.344 E/FrameTracker(13826): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 05:50:41.845 E/ImeBackDispatcher(13826): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 110312458
```

### 53 save a rate
```
12-05 05:50:52.331 E/FrameTracker(13826): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 05:51:03.512 E/australianrates(21189): Not starting debugger since process cannot load the jdwp agent.
```

### 73 cold start
```
12-05 05:54:45.459 E/australianrates(23617): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold relaunch
```
12-05 05:59:04.758 E/australianrates(27004): Not starting debugger since process cannot load the jdwp agent.
12-05 05:59:09.281 E/SurfaceSyncGroup(27004): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 05:59:09.282 E/SurfaceSyncGroup(27004): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 106 audit 2 min
```
12-05 06:00:20.199 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9585.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":199.2,"liveStage:revision:verified:ms":76.1,"liveStage:Core asset:downloaded:ms":393.1,"liveStage:Core asset:hash-verified:ms":6.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":172.3,"liveStage:Core asset:inflated:ms":0.2,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":396.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":623.1,"liveStage:Details asset:downloaded:ms":1522.9,"liveStage:Details asset:hash-verified:ms":35.5,"liveStage:Details asset:native-inflated-an…
12-05 06:00:20.201 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:00:20.201 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:00:20.201 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:00:20.201 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:00:20.201 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:00:20.201 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:00:20.201 E/unknown:ReactNative(27004): _next@1:595361
```

### 107 audit 4 min
```
12-05 06:02:57.950 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10173.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-15","renderRevisionAfter":"state-20","actionMs":95.6,"preActionWaitMs":1.1,"preActionQuietWindowReused":tru…
12-05 06:02:57.956 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:02:57.956 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:02:57.956 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:02:57.956 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:02:57.956 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:02:57.956 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:02:57.956 E/unknown:ReactNative(27004): _next@1:595361
```

### 108 audit 5 min
```
12-05 06:04:41.523 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1699.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/gmcu%7CTerm_deposit_-_6_to_8_months%7CTERM_DEPOSITS%7CFixed%20Term%20Deposit%20-%206%20to%208%20months","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevis…
12-05 06:04:41.528 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:04:41.528 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:04:41.528 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:04:41.528 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:04:41.528 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:04:41.528 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:04:41.528 E/unknown:ReactNative(27004): _next@1:595361
```

### 109 audit 7 min
```
12-05 06:06:26.771 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":2383,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":184.5,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"sc…
12-05 06:06:26.774 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:06:26.774 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:06:26.774 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:06:26.774 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:06:26.774 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:06:26.774 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:06:26.774 E/unknown:ReactNative(27004): _next@1:595361
```

### 110 audit 8 min
```
12-05 06:07:34.675 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10022,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":200.6,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-05 06:07:34.677 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:07:34.677 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:07:34.677 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:07:34.677 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:07:34.677 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:07:34.677 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:07:34.677 E/unknown:ReactNative(27004): _next@1:595361
```

### 111 audit 9 min
```
12-05 06:09:00.190 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-repeat.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2257.2,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/gmcu","expectedPath":"/bank/gmcu","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"actionResultEvidence":"{\"expectedPath\":\"/bank/gmcu\"}","actionMs":974.1,"preActionWaitMs":2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-05 06:09:00.202 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:09:00.202 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:09:00.202 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:09:00.202 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:09:00.202 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:09:00.202 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:09:00.202 E/unknown:ReactNative(27004): _next@1:595361
```

### 112 audit 10 min
```
12-05 06:09:40.974 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1596.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/gmcu%7CTerm_deposit_-_6_to_8_months%7CTERM_DEPOSITS%7CFixed%20Term%20Deposit%20-%206%20to%208%20months","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":1…
12-05 06:09:40.975 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:09:40.975 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:09:40.975 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:09:40.975 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:09:40.975 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:09:40.975 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:09:40.975 E/unknown:ReactNative(27004): _next@1:595361
```

### 113 audit 12 min
```
12-05 06:11:18.204 E/ReactNativeJS(27004): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa06t2i-58416185acc66f9d","check":{"id":"deep-repeat.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (repeat)","kind":"journey","status":"fail","durationMs":908.5,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":208.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs"…
12-05 06:11:18.206 E/unknown:ReactNative(27004): ?anon_0_@1:3763237
12-05 06:11:18.206 E/unknown:ReactNative(27004): ?anon_0_@1:3769137
12-05 06:11:18.206 E/unknown:ReactNative(27004): SyntheticError@1:163508
12-05 06:11:18.206 E/unknown:ReactNative(27004): Wrapper@1:164023
12-05 06:11:18.206 E/unknown:ReactNative(27004): _callSuper@1:148896
12-05 06:11:18.206 E/unknown:ReactNative(27004): _construct@1:164371
12-05 06:11:18.206 E/unknown:ReactNative(27004): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 6 / 85 | 6 / 595 |

Visible tier observations: matched 44
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: register brand unresolved 56, read 280, bank response unavailable 2
CDR values within rate type and published term: value present 3911, unmatched scope 3, source unit unverified 2, value absent 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

