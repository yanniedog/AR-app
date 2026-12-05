# App explorer: 1.0.488 (544)

**Real-use session FAIL vs 1.0.487: 2 broken, 9 friction, 12 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll product eligibility"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 6.2 s after "start search from rates"
- Friction: No reaction for at least 6.1 s after "start filter rollback"
- Friction: No reaction for at least 5.6 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: "scroll product eligibility" reaction from 3.1 s to at least 5.4 s
- Slower: "expand eligibility" content 0.0 s to 2.3 s
- Slower: "expand constraints" content 0.0 s to 2.4 s
- Slower: "scroll product sources" content 0.8 s to 3.1 s
- Slower: "open lenders" content 3.2 s to 4.8 s
- Slower: Dropped frames 62% to 77% on "verify Income Plus rate history"
- Slower: "start search from rates" reaction from 2.9 s to at least 6.2 s
- Slower: "start filter rollback" reaction from 3.7 s to at least 6.1 s
- Slower: "start save from rates" reaction from 2.2 s to at least 5.6 s
- Slower: "start compare from rates" content 2.2 s to 4.3 s
- Slower: Dropped frames 62% to 81% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.2 s to at least 4.3 s

**Initial Rates readiness:** 52.6 s from JS start (at or above the 3 s target) · last blocker: rows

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
Baseline 1.0.487
**Audit live: outcome failed | 936 s | audit log 876934 bytes (audit-log.txt) https://paste.c-net.org/7822e1f6-4c83-87d0-db70-4f2298b442a3 | debug log 5681578 bytes read from host https://paste.c-net.org/ad2d7f83-2196-76aa-4941-12beadd49766**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 2993 | -23 | 865/1122 | 89 | 503 | 1 errors; start 2861ms |
| 2 | scroll rates 1 | 784 | +43 | 45/64 | 77 | 582 | boot js-start 789433, layout-mounted 790076, cache-read 790233, hydrated 790428, splash-hide 790428, manifest 791624, resolved 791899, core-fetched 797416, core-saved 798106, pricing-wait-suitability 798593, search-index-idle 798593, details-start 799019, details-fetched 810161, rows-prepared 820157, detail-filters-idle 820157, leading-requested 820157, last-pricing 820157, suitability-built 823331, post-refresh-wait 824081, leading-scoped 831320, leading-page 831321, pricing-ready 841511, last-rows 841511, rates-ready 842042, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 236, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19058, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 186, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 55 |
| 3 | scroll rates 2 | 903 | +102 | 25/39 | 81 | 657 |  |
| 4 | scroll rates back | 707 | +15 |  |  | 561 |  |
| 5 | open product | 39 | 0 | 34/57 | 85 | 632 |  |
| 6 | scroll product | 807 | +68 | 35/52 | 85 | 668 |  |
| 7 | expand visible fees | 4570 | +51 | 10/17 | 77 | 653 |  |
| 8 | expand product facts | 14 | -25 | 235/339 | 81 | 642 |  |
| 9 | scroll product fees | 819 | +66 | 21/34 | 77 | 632 |  |
| 10 | scroll product eligibility | 763 | +5 | 27/34 | 77 | 632 |  |
| 11 | expand eligibility | 38 | +22 | 8/15 | 57 | 633 |  |
| 12 | expand constraints | 33 | +19 | 7/15 | 48 | 639 |  |
| 13 | scroll product sources | 721 | -90 | 27/41 | 93 | 650 |  |
| 14 | back to rates | 44 | -1 | 14/24 | 77 | 637 |  |
| 15 | open lenders | 2349 | +2310 | 21/24 | 350 | 651 |  |
| 16 | scroll lenders | 894 | +143 | 19/20 | 150 | 650 |  |
| 17 | back from lenders | 34 | -3 | 6/8 | 101 | 643 |  |
| 18 | switch to savings and see a priced account | 50 | +11 | 48/72 | 81 | 653 |  |
| 19 | switch to term deposits and see a priced offer | 37 | -23 | 72/106 | 93 | 660 |  |
| 20 | switch to home loans | 43 | -13 | 16/28 | 65 | 668 |  |
| 21 | open filters | 40 | -1 | 23/26 | 150 | 669 |  |
| 22 | close filters | 46 | +4 | 10/10 | 133 | 667 |  |
| 23 | open market | 37 | -1 | 20/30 | 69 | 670 |  |
| 24 | open rba | 2534 | +2477 | 17/31 | 57 | 686 |  |
| 25 | scroll rba | 745 | -24 | 34/54 | 73 | 680 |  |
| 26 | back from rba | 50 | +5 | 11/20 | 53 | 679 |  |
| 27 | scroll market | 732 | -34 | 36/49 | 81 | 679 |  |
| 28 | open saved | 54 | +15 | 15/21 | 89 | 682 |  |
| 29 | return to rates | 41 | -10 | 17/31 | 69 | 684 |  |
| 30 | verify Income Plus rate history | 59 | +2 | 30/39 | 85 | 728 |  |
| 31 | start category switch | 74 | +20 | 18/27 | 65 | 731 |  |
| 32 | open term deposits | 43 | -5 | 15/30 | 65 | 729 |  |
| 33 | verify term deposit rates | 857 |  | 36/52 | 77 | 735 |  |
| 34 | inspect term deposit quote | 40 |  | 265/347 | 89 | 794 |  |
| 35 | return from term deposit quote | 231 |  | 54/81 | 81 | 819 |  |
| 36 | restore home loans | 42 |  | 15/27 | 65 | 785 |  |
| 37 | start search from rates | 48 | -8 | 2/2 | 16 | 798 |  |
| 38 | open savings search | 74 | +28 | 16/28 | 69 | 797 |  |
| 39 | inspect savings quote | 47 |  | 249/350 | 89 | 786 |  |
| 40 | return from savings quote | 241 |  | 56/77 | 85 | 802 |  |
| 41 | search Macquarie | 1598 |  | 64/72 | 150 | 761 | 1 errors |
| 42 | verify Macquarie result | 15 |  | 12/15 | 16 | 742 |  |
| 43 | clear query and restore results | 38 |  | 37/45 | 150 | 751 |  |
| 44 | return from savings search | 40 |  | 29/41 | 93 | 761 |  |
| 45 | start filter rollback | 55 | +3 | 16/20 | 17 | 753 |  |
| 46 | open mortgage filter draft | 38 | -2 | 26/29 | 300 | 758 |  |
| 47 | select fixed in draft | 37 |  | 9/13 | 93 | 757 |  |
| 48 | discard unsaved filter draft | 36 |  | 9/12 | 117 | 758 |  |
| 49 | verify fixed was not applied | 40 |  | 23/27 | 200 | 761 | 1 errors |
| 50 | close verified filter draft | 40 |  | 13/14 | 101 | 761 |  |
| 51 | start save from rates | 48 | -2 | 18/20 | 22 | 761 | 1 errors |
| 52 | open unsaved rate | 45 |  | 117/153 | 85 | 802 | 1 errors |
| 53 | save a rate | 48 |  | 8/15 | 57 | 776 | 1 errors |
| 54 | leave saved product | 44 |  | 16/23 | 73 | 777 |  |
| 55 | restart with a saved rate | 21315 |  | 335/445 | 81 | 358 | 3 errors; start 6379ms; boot js-start 1401005, layout-mounted 1401531, hydrated 1402764, cache-read 1403762, core-ready 1404582, rows-prepared 1404761, search-index-idle 1404761, detail-filters-idle 1404761, leading-requested 1404761, last-pricing 1404761, splash-hide 1404762, manifest 1408057, resolved 1409414, leading-scoped 1411445, leading-page 1411445, pricing-ready 1416332, last-rows 1416332, rates-ready 1416681, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 88, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7603, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 208, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 57 |
| 56 | verify saved rate after restart | 43 |  | 28/40 | 85 | 430 |  |
| 57 | open product from saved rates | 43 |  |  |  | 428 |  |
| 58 | remove saved rate | 43 |  | 51/78 | 89 | 468 |  |
| 59 | leave removed product | 4490 |  | 6/11 | 65 | 470 |  |
| 60 | follow browse rates recovery | 42 |  | 17/28 | 69 | 466 |  |
| 61 | start compare from rates | 49 | -18 | 3/4 | 32 | 496 |  |
| 62 | enter selection mode | 40 |  | 10/15 | 65 | 482 |  |
| 63 | select first comparison rate | 38 |  | 11/15 | 65 | 476 |  |
| 64 | select second comparison rate | 42 |  | 10/14 | 61 | 478 |  |
| 65 | open two-rate comparison | 48 |  | 19/32 | 97 | 490 |  |
| 66 | return from two-rate comparison | 43 |  | 22/27 | 93 | 488 |  |
| 67 | open savings profile | 51 | -74 | 20/27 | 61 | 487 |  |
| 68 | open savings features | 39 | -15 | 22/25 | 350 | 486 |  |
| 69 | require Card access | 75 | +32 | 12/15 | 105 | 540 |  |
| 70 | require PayID | 50 | +8 |  |  | 523 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 44 | -79 | 15/18 | 89 | 525 |  |
| 72 | clear audit requirements | 18 | -34 | 46/57 | 105 | 545 | not found: {"contains":"Clear all saved requirements"} |
| 73 | cold start | 10121 | -2928 | 24/32 | 93 | 271 | 3 errors; start 4429ms |
| 74 | /browse | 2324 | -1035 | 8/10 | 150 | 345 | boot js-start 1619463, layout-mounted 1619684, hydrated 1619796, cache-read 1621068, core-ready 1621866, pricing-wait-suitability 1622005, search-index-idle 1622005, splash-hide 1622006, manifest 1624031, resolved 1624332, details-cache-read 1627448, suitability-built 1627530, rows-prepared 1627558, detail-filters-idle 1627558, last-pricing 1627558, post-refresh-wait 1627857, pricing-ready 1635869, last-rows 1635869, rates-ready 1636762, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 195, pricing-scope-ms 8136, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 219, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 52 |
| 75 | /watchlist | 44 | -1 | 3/4 | 81 | 392 |  |
| 76 | /market | 52 | +4 |  |  | 394 |  |
| 77 | /tools | 44 | -12 |  |  | 385 |  |
| 78 | /trends | 41 | -5485 | 36/42 | 113 | 449 |  |
| 79 | /search | 39 | -19 |  |  | 437 |  |
| 80 | /banks | 198 | +110 | 60/78 | 113 | 477 |  |
| 81 | /bank-rates | 51 | -4 | 23/32 | 73 | 458 |  |
| 82 | /categories | 3939 | +3891 | 39/49 | 101 | 475 |  |
| 83 | /catalogue | 50 | -3226 | 36/46 | 85 | 478 |  |
| 84 | /compare | 41 | -5 | 11/14 | 133 | 481 |  |
| 85 | /matches | 3090 | -6 | 35/49 | 113 | 497 |  |
| 86 | /calculator | 42 | +1 | 16/25 | 69 | 487 |  |
| 87 | /projections | 48 | +7 | 26/36 | 97 | 498 |  |
| 88 | /profile | 48 | +2 | 17/27 | 65 | 511 |  |
| 89 | /research | 40 | -2 | 20/28 | 85 | 522 |  |
| 90 | /rba | 41 | -31 | 14/25 | 77 | 532 |  |
| 91 | /rba-response | 42 | -6 | 22/38 | 65 | 489 |  |
| 92 | /settings | 47 | +4 | 26/40 | 81 | 498 |  |
| 93 | /about | 45 | -10 | 17/23 | 73 | 507 |  |
| 94 | /terms | 56 | +8 | 14/23 | 69 | 504 |  |
| 95 | /privacy | 42 | -3 | 1/2 | 16 | 521 |  |
| 96 | /third-party-notices | 49 | -2 | 17/23 | 69 | 507 |  |
| 97 | /node | 50 | -7 | 36/51 | 93 | 509 |  |
| 98 | /passthrough | 2958 | +2911 | 35/49 | 93 | 523 |  |
| 99 | /calculation-receipt | 49 | +1 | 17/26 | 65 | 517 |  |
| 100 | /rate-receipt | 45 | -5 | 11/12 | 89 | 500 |  |
| 101 | warm resume | 269 | -750 | 5/6 | 150 | 510 |  |
| 102 | cold relaunch | 10286 | -3425 | 23/29 | 400 | 266 | 3 errors; start 4534ms |
| 103 | about | 55 | +10 | 12/19 | 150 | 279 |  |
| 104 | audit screen | 40 | 0 | 158/288 | 61 | 377 |  |
| 105 | audit 0 min | 0 | 0 | 28/33 | 89 | 654 |  |
| 106 | audit 1 min | 0 | 0 | 1131/1301 | 113 | 788 | 80 errors |
| 107 | audit 3 min | 0 |  | 799/910 | 109 | 846 | 80 errors |
| 108 | audit 4 min | 0 | 0 | 336/379 | 105 | 954 | 80 errors |
| 109 | audit 5 min | 0 | 0 | 688/780 | 105 | 1008 | 80 errors |
| 110 | audit 7 min | 0 |  | 757/851 | 117 | 937 | 80 errors |
| 111 | audit 9 min | 0 | 0 | 991/1142 | 109 | 995 | 80 errors |
| 112 | audit 10 min | 0 |  | 435/490 | 101 | 1117 | 80 errors |
| 113 | audit 12 min | 0 | 0 | 831/950 | 117 | 1092 | 80 errors |
| 114 | audit 13 min | 0 | 0 | 186/232 | 38 | 1132 |  |
| 115 | audit 15 min | 0 | 0 | 42/51 | 73 | 1016 |  |
| 116 | audit finished | 0 | 0 | 128/208 | 73 | 1027 |  |
| 117 | audit result 1 | 0 | 0 |  |  | 1016 |  |
| 118 | audit result 2 | 0 | 0 |  |  | 1018 |  |
| 119 | audit result 3 | 0 | 0 |  |  | 1019 |  |
| 120 | audit result 4 | 0 | 0 |  |  | 1017 |  |
| 121 | audit result 5 | 0 | 0 |  |  | 1021 |  |
| 122 | audit result 6 | 0 | 0 |  |  | 1020 |  |
| 123 | audit result 7 | 0 | 0 |  |  | 1020 |  |
| 124 | audit result 8 | 0 | 0 |  |  | 1022 |  |
| 125 | audit result 9 | 0 | 0 |  |  | 1020 |  |
| 126 | audit result 10 | 0 | 0 |  |  | 1020 |  |
| 127 | audit result 11 | 0 | 0 |  |  | 1023 |  |
| 128 | audit result 12 | 0 | 0 |  |  | 1023 |  |
| 129 | about for debug log | 4217 | +4158 | 27/36 | 73 | 1051 |  |
| 130 | debug log screen | 20 | -1 | 111/213 | 61 | 1056 |  |
| 131 | debug log uploaded | 0 | 0 | 27/30 | 133 | 1159 |  |

## Errors

### 1 open app
```
12-05 10:35:08.231 E/australianrates(15385): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 10:43:37.994 E/FrameTracker(15385): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 10:44:43.342 E/FrameTracker(15385): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 10:44:56.273 E/FrameTracker(15385): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 10:44:58.771 E/ImeBackDispatcher(15385): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 134042316
```

### 53 save a rate
```
12-05 10:45:09.307 E/FrameTracker(15385): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 10:45:19.969 E/australianrates(21998): Not starting debugger since process cannot load the jdwp agent.
12-05 10:45:26.286 E/SurfaceSyncGroup(21998): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 10:45:26.287 E/SurfaceSyncGroup(21998): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 73 cold start
```
12-05 10:48:59.209 E/australianrates(24450): Not starting debugger since process cannot load the jdwp agent.
12-05 10:49:03.528 E/SurfaceSyncGroup(24450): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 10:49:03.528 E/SurfaceSyncGroup(24450): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 102 cold relaunch
```
12-05 10:53:16.927 E/australianrates(27737): Not starting debugger since process cannot load the jdwp agent.
12-05 10:53:21.346 E/SurfaceSyncGroup(27737): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 10:53:21.346 E/SurfaceSyncGroup(27737): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 106 audit 1 min
```
12-05 10:54:39.136 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9144.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":212,"liveStage:revision:verified:ms":33.1,"liveStage:Core asset:downloaded:ms":395.3,"liveStage:Core asset:hash-verified:ms":19.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":173.7,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":257.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":659.8,"liveStage:Details asset:downloaded:ms":1367.3,"liveStage:Details asset:hash-verified:ms":18.4,"liveStage:Details asset:native-inflated-and…
12-05 10:54:39.137 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 10:54:39.137 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 10:54:39.137 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 10:54:39.137 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 10:54:39.137 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 10:54:39.137 E/unknown:ReactNative(27737): _construct@1:164403
12-05 10:54:39.137 E/unknown:ReactNative(27737): _next@1:595393
```

### 107 audit 3 min
```
12-05 10:56:39.317 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-first-pass.route.rates.search.filters.apply","label":"route.rates: search.filters.apply (first-pass)","kind":"journey","status":"fail","durationMs":1637.1,"metrics":{"journeyId":"route.rates.search.filters.apply","journeyLabel":"route.rates: search.filters.apply","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.apply","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-33","actionMs":169.7,"preActionWaitMs":5.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"…
12-05 10:56:39.318 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 10:56:39.318 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 10:56:39.318 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 10:56:39.318 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 10:56:39.318 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 10:56:39.318 E/unknown:ReactNative(27737): _construct@1:164403
12-05 10:56:39.318 E/unknown:ReactNative(27737): _next@1:595393
```

### 108 audit 4 min
```
12-05 10:58:18.521 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2096.1,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Police%20Credit%20Union%20Ltd","expectedPath":"/bank/Police%20Credit%20Union%20Ltd","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"actionResultEvidence":"{\"expectedPath\":\"/bank/Police%20Credit%20Union%20Ltd\"}","actionMs":797.8,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuie…
12-05 10:58:18.524 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 10:58:18.524 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 10:58:18.524 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 10:58:18.524 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 10:58:18.524 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 10:58:18.524 E/unknown:ReactNative(27737): _construct@1:164403
12-05 10:58:18.524 E/unknown:ReactNative(27737): _next@1:595393
```

### 109 audit 5 min
```
12-05 10:58:57.540 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1489.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI76_TERM_DEPOSIT%7CTERM_DEPOSITS%7CYORKETOWN%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter"…
12-05 10:58:57.545 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 10:58:57.545 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 10:58:57.545 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 10:58:57.545 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 10:58:57.545 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 10:58:57.545 E/unknown:ReactNative(27737): _construct@1:164403
12-05 10:58:57.545 E/unknown:ReactNative(27737): _next@1:595393
```

### 110 audit 7 min
```
12-05 11:00:41.200 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-first-pass.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (first-pass)","kind":"journey","status":"fail","durationMs":970.8,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"cold","passId":"first-pass","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":304.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":13.2,"forwardWorkMs":13.2,"navigationCommitMs":0,"firstReadyFrameMs":13.1,"firstReadyFrameObserved":true,"read…
12-05 11:00:41.201 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 11:00:41.201 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 11:00:41.201 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 11:00:41.201 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 11:00:41.201 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 11:00:41.201 E/unknown:ReactNative(27737): _construct@1:164403
12-05 11:00:41.201 E/unknown:ReactNative(27737): _next@1:595393
```

### 111 audit 9 min
```
12-05 11:01:55.308 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10057.7,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-31","actionMs":197.6,"preActionWaitMs":2.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-05 11:01:55.310 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 11:01:55.310 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 11:01:55.310 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 11:01:55.310 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 11:01:55.310 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 11:01:55.310 E/unknown:ReactNative(27737): _construct@1:164403
12-05 11:01:55.310 E/unknown:ReactNative(27737): _next@1:595393
```

### 112 audit 10 min
```
12-05 11:03:54.768 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1518.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI76_TERM_DEPOSIT%7CTERM_DEPOSITS%7CYORKETOWN%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"render…
12-05 11:03:54.769 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 11:03:54.769 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 11:03:54.769 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 11:03:54.769 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 11:03:54.769 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 11:03:54.769 E/unknown:ReactNative(27737): _construct@1:164403
12-05 11:03:54.769 E/unknown:ReactNative(27737): _next@1:595393
```

### 113 audit 12 min
```
12-05 11:04:55.485 E/ReactNativeJS(27737): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxaapb7n-c0eb54ab52ce4da7","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10006.8,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-05 11:04:55.487 E/unknown:ReactNative(27737): ?anon_0_@1:3767173
12-05 11:04:55.487 E/unknown:ReactNative(27737): ?anon_0_@1:3773073
12-05 11:04:55.487 E/unknown:ReactNative(27737): SyntheticError@1:163540
12-05 11:04:55.487 E/unknown:ReactNative(27737): Wrapper@1:164055
12-05 11:04:55.487 E/unknown:ReactNative(27737): _callSuper@1:148928
12-05 11:04:55.487 E/unknown:ReactNative(27737): _construct@1:164403
12-05 11:04:55.487 E/unknown:ReactNative(27737): _next@1:595393
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 8 / 85 | 8 / 595 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 342, bank response unavailable 4, register brand unresolved 1
CDR values within rate type and published term: value present 4805, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 2
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

