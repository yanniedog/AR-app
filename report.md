# App explorer: 1.0.480 (536)

**Real-use session FAIL vs 1.0.479: 7 broken, 3 friction, 6 slower**

- Broken: "open term deposits" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open savings search" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: "expand product facts" content 0.0 s to 2.4 s
- Slower: "scroll product fees" content 0.8 s to 3.2 s
- Slower: "scroll product eligibility" content 0.9 s to 3.1 s
- Slower: "start search from rates" content 0.1 s to 2.1 s
- Slower: "start filter rollback" content 0.1 s to 2.1 s
- Slower: "start save from rates" content 0.1 s to 2.2 s

**Initial Rates readiness:** 42.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 1 passed, 1 failed, 4 blocked
- Search and clear: 1 passed, 1 failed, 6 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 9 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 104 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 14
Baseline 1.0.479
**Audit live: outcome failed | 1043 s | audit log 882946 bytes (audit-log.txt) https://paste.c-net.org/d328927b-8b82-dff1-78ea-340ee127df0d | debug log 5703282 bytes read from host https://paste.c-net.org/a883a506-493c-7adb-c2cf-f3abee614c21**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3022 | -517 | 620/838 | 85 | 488 | 1 errors; start 2905ms |
| 2 | scroll rates 1 | 3361 | +2545 | 46/64 | 85 | 595 | boot js-start 639105, layout-mounted 639576, cache-read 639712, hydrated 639931, splash-hide 639931, manifest 641063, resolved 641589, core-fetched 647755, core-saved 648647, pricing-wait-suitability 649100, search-index-idle 649100, details-start 649311, details-fetched 659225, rows-prepared 665665, detail-filters-idle 665665, leading-requested 665665, last-pricing 665665, suitability-built 666888, post-refresh-wait 667633, leading-scoped 669757, leading-page 669757, pricing-ready 681135, last-rows 681135, rates-ready 681550, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 3, pricing-yields 231, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14449, filter-runs 2, filter-rows 37686, filter-yields 14, filter-ms 288, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 43 |
| 3 | scroll rates 2 | 879 | -16 | 24/30 | 101 | 653 |  |
| 4 | scroll rates back | 692 | -15 |  |  | 549 |  |
| 5 | open product | 71 | +19 | 38/56 | 101 | 646 | 3 errors |
| 6 | scroll product | 741 | +17 | 33/52 | 89 | 653 |  |
| 7 | expand visible fees | 29 | +9 | 1/1 | 16 | 655 |  |
| 8 | expand product facts | 43 | +24 | 72/120 | 85 | 667 |  |
| 9 | scroll product fees | 785 | -48 | 30/50 | 81 | 674 |  |
| 10 | scroll product eligibility | 803 | -50 | 22/32 | 101 | 651 |  |
| 11 | expand eligibility | 15 | -6 | 211/286 | 85 | 651 |  |
| 12 | expand constraints | 37 | -16 | 8/15 | 38 | 644 |  |
| 13 | scroll product sources | 794 | -92 | 23/35 | 89 | 646 |  |
| 14 | back to rates | 46 | -6 | 14/23 | 69 | 642 |  |
| 15 | open lenders | 37 | -17 | 19/22 | 200 | 645 |  |
| 16 | scroll lenders | 925 | +31 | 18/21 | 150 | 644 |  |
| 17 | back from lenders | 38 | -13 | 7/9 | 129 | 647 |  |
| 18 | switch to savings and see a priced account | 54 | -2 | 43/67 | 89 | 663 |  |
| 19 | switch to term deposits and see a priced offer | 44 | -10 | 43/63 | 77 | 669 |  |
| 20 | switch to home loans | 40 | -32 | 15/26 | 61 | 681 |  |
| 21 | open filters | 52 | -35 | 22/25 | 150 | 679 |  |
| 22 | close filters | 36 | -20 | 9/10 | 150 | 677 |  |
| 23 | open market | 39 | -44 | 17/30 | 69 | 680 |  |
| 24 | open rba | 2697 | -195 | 63/76 | 69 | 696 |  |
| 25 | scroll rba | 735 | -92 | 30/53 | 73 | 689 |  |
| 26 | back from rba | 49 | -3 | 9/20 | 69 | 689 |  |
| 27 | scroll market | 771 | -16 | 27/41 | 77 | 688 |  |
| 28 | open saved | 36 | -18 | 9/17 | 81 | 692 |  |
| 29 | return to rates | 44 | -64 | 20/35 | 69 | 694 |  |
| 30 | verify Income Plus rate history | 56 | -42 | 27/37 | 89 | 711 | 3 errors |
| 31 | start category switch | 52 | -18 | 15/24 | 77 | 714 |  |
| 32 | open term deposits | 41 | -34 | 15/26 | 65 | 720 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 33 | start search from rates | 48 | -13 |  |  | 713 |  |
| 34 | open savings search | 39 | -31 | 7/13 | 65 | 719 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 35 | start filter rollback | 49 | -46 |  |  | 718 |  |
| 36 | open mortgage filter draft | 45 | -12 | 18/22 | 150 | 728 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 37 | start save from rates | 43 | -59 | 1/1 | 16 | 731 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 38 | start compare from rates | 65 | -2345 |  |  | 732 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 39 | open savings profile | 131 | +71 | 17/27 | 150 | 740 |  |
| 40 | open savings features | 41 | -35 | 20/24 | 150 | 733 |  |
| 41 | require Card access | 38 | -32 | 12/14 | 81 | 780 |  |
| 42 | require PayID | 51 | -5 |  |  | 737 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 43 | restore audit profile | 48 | -26 | 12/15 | 101 | 741 |  |
| 44 | clear audit requirements | 15 | -7 | 49/57 | 97 | 759 | not found: {"contains":"Clear all saved requirements"} |
| 45 | cold start | 8803 | -906 | 23/30 | 350 | 328 | 3 errors; start 4627ms; boot js-start 1200027, layout-mounted 1200229, hydrated 1200311, cache-read 1201677, core-ready 1202482, pricing-wait-suitability 1202575, search-index-idle 1202575, splash-hide 1202579, manifest 1204648, resolved 1205215, details-cache-read 1207089, suitability-built 1207173, rows-prepared 1207413, pricing-ready 1207413, detail-filters-idle 1207413, rates-ready 1207413 |
| 46 | /browse | 50 | -2364 |  |  | 388 |  |
| 47 | /watchlist | 39 | -35 |  |  | 395 |  |
| 48 | /market | 2240 | +2181 | 14/21 | 73 | 393 |  |
| 49 | /tools | 49 | -11 |  |  | 392 |  |
| 50 | /trends | 40 | -4489 | 24/36 | 89 | 409 |  |
| 51 | /search | 64 | -1 | 28/41 | 93 | 444 |  |
| 52 | /banks | 44 | -32 | 34/43 | 93 | 427 |  |
| 53 | /bank-rates | 48 | -5 | 19/28 | 93 | 428 |  |
| 54 | /categories | 40 | -18 | 39/50 | 81 | 454 |  |
| 55 | /catalogue | 42 | -34 | 30/41 | 101 | 453 |  |
| 56 | /compare | 45 | -13 | 14/15 | 109 | 447 |  |
| 57 | /matches | 52 | -10 | 31/48 | 89 | 453 |  |
| 58 | /calculator | 50 | -11 | 13/22 | 77 | 438 |  |
| 59 | /projections | 43 | -16 | 21/33 | 93 | 442 |  |
| 60 | /profile | 55 | -10 | 13/25 | 69 | 444 |  |
| 61 | /research | 49 | -14 | 18/29 | 69 | 450 |  |
| 62 | /rba | 45 | -16 | 12/23 | 101 | 463 |  |
| 63 | /rba-response | 55 | -8 | 14/27 | 61 | 462 |  |
| 64 | /settings | 50 | -13 | 19/27 | 77 | 470 |  |
| 65 | /about | 44 | -12 | 13/22 | 81 | 469 |  |
| 66 | /terms | 47 | -3 | 12/24 | 77 | 470 |  |
| 67 | /privacy | 51 | -11 |  |  | 470 |  |
| 68 | /third-party-notices | 41 | -14 | 14/22 | 73 | 473 |  |
| 69 | /node | 53 | -11 | 35/49 | 89 | 502 |  |
| 70 | /passthrough | 45 | -22 | 33/44 | 85 | 473 |  |
| 71 | /calculation-receipt | 43 | -10 | 15/25 | 73 | 470 |  |
| 72 | /rate-receipt | 50 | -10 | 7/10 | 121 | 472 |  |
| 73 | warm resume | 1287 | +799 | 5/5 | 113 | 471 | start 661ms |
| 74 | cold relaunch | 9057 | -328 | 26/32 | 133 | 315 | 1 errors; start 4246ms; boot js-start 1425837, layout-mounted 1426046, hydrated 1426135, cache-read 1427506, core-ready 1428328, pricing-wait-suitability 1428408, search-index-idle 1428408, splash-hide 1428412, manifest 1430687, resolved 1431082, details-cache-read 1433201, suitability-built 1433285, rows-prepared 1433531, pricing-ready 1433531, detail-filters-idle 1433531, rates-ready 1433531 |
| 75 | about | 54 | -3 |  |  | 390 |  |
| 76 | audit screen | 36 | -17 | 126/217 | 73 | 393 |  |
| 77 | audit 0 min | 0 | 0 | 30/35 | 85 | 516 |  |
| 78 | audit 2 min | 0 | 0 | 1118/1293 | 109 | 807 | 80 errors |
| 79 | audit 3 min | 0 |  | 383/428 | 109 | 814 | 80 errors |
| 80 | audit 5 min | 0 | 0 | 752/881 | 105 | 891 | 80 errors |
| 81 | audit 6 min | 0 | 0 | 627/724 | 109 | 985 | 80 errors |
| 82 | audit 8 min | 0 |  | 610/686 | 121 | 917 | 80 errors |
| 83 | audit 9 min | 0 | 0 | 225/245 | 105 | 948 | 80 errors |
| 84 | audit 10 min | 0 | 0 | 936/1078 | 109 | 993 | 80 errors |
| 85 | audit 12 min | 0 | 0 | 400/464 | 105 | 1076 | 80 errors |
| 86 | audit 14 min | 0 | 0 | 868/998 | 109 | 1083 | 80 errors |
| 87 | audit 16 min | 0 | 0 | 204/244 | 46 | 1007 |  |
| 88 | audit 17 min | 0 | 0 | 20/25 | 85 | 1174 |  |
| 89 | audit finished | 0 | 0 | 89/146 | 73 | 1027 |  |
| 90 | audit result 1 | 0 | 0 |  |  | 1022 |  |
| 91 | audit result 2 | 0 | 0 |  |  | 1020 |  |
| 92 | audit result 3 | 0 | 0 |  |  | 1020 |  |
| 93 | audit result 4 | 0 | 0 |  |  | 1023 |  |
| 94 | audit result 5 | 0 | 0 |  |  | 1021 |  |
| 95 | audit result 6 | 0 | 0 |  |  | 1024 |  |
| 96 | audit result 7 | 0 | 0 |  |  | 1023 |  |
| 97 | audit result 8 | 0 | 0 |  |  | 1022 |  |
| 98 | audit result 9 | 0 | 0 |  |  | 1025 |  |
| 99 | audit result 10 | 0 | 0 |  |  | 1022 |  |
| 100 | audit result 11 | 0 | 0 |  |  | 1025 |  |
| 101 | audit result 12 | 0 | 0 |  |  | 1023 |  |
| 102 | about for debug log | 3296 | -190 | 25/39 | 65 | 1036 |  |
| 103 | debug log screen | 22 | 0 | 112/203 | 61 | 1044 |  |
| 104 | debug log uploaded | 0 | 0 | 28/32 | 97 | 1152 |  |

## Errors

### 1 open app
```
12-05 03:05:16.461 E/australianrates(13976): Not starting debugger since process cannot load the jdwp agent.
```

### 5 open product
```
12-05 03:06:36.614 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:06:36.997 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:06:38.303 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 30 verify Income Plus rate history
```
12-05 03:11:16.507 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:11:17.238 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:11:18.023 W/ReactNativeJS(13976): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 45 cold start
```
12-05 03:14:38.483 E/australianrates(20175): Not starting debugger since process cannot load the jdwp agent.
12-05 03:14:42.815 E/SurfaceSyncGroup(20175): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 03:14:42.815 E/SurfaceSyncGroup(20175): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 74 cold relaunch
```
12-05 03:18:24.652 E/australianrates(23394): Not starting debugger since process cannot load the jdwp agent.
```

### 78 audit 2 min
```
12-05 03:19:43.534 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10483.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":333.5,"liveStage:revision:verified:ms":65.6,"liveStage:Core asset:downloaded:ms":599.6,"liveStage:Core asset:hash-verified:ms":16.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":185.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":247.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":682.4,"liveStage:Details asset:downloaded:ms":1844.1,"liveStage:Details asset:hash-verified:ms":31.9,"liveStage:Details asset:native-inflated-an…
12-05 03:19:43.536 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:19:43.536 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:19:43.536 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:19:43.536 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:19:43.536 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:19:43.536 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:19:43.536 E/unknown:ReactNative(23394): _next@1:595361
```

### 79 audit 3 min
```
12-05 03:21:45.353 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6166.4,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-30","actionMs":0.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-05 03:21:45.354 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:21:45.354 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:21:45.354 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:21:45.354 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:21:45.354 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:21:45.354 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:21:45.354 E/unknown:ReactNative(23394): _next@1:595361
```

### 80 audit 5 min
```
12-05 03:23:23.484 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-first-pass.route.bank-rates.bank-rates.open","label":"route.bank-rates: bank-rates.open (first-pass)","kind":"journey","status":"fail","durationMs":1654.5,"metrics":{"journeyId":"route.bank-rates.bank-rates.open","journeyLabel":"route.bank-rates: bank-rates.open","iteration":"cold","passId":"first-pass","scenarioId":"route.bank-rates","semanticActionId":"bank-rates.open","depth":0,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":312.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":679.5,"forwardWorkMs":679.5,"navigationCommitMs":0.1,"firstReadyFrameMs":679.4,"firstReadyFram…
12-05 03:23:23.488 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:23:23.488 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:23:23.488 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:23:23.488 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:23:23.488 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:23:23.488 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:23:23.488 E/unknown:ReactNative(23394): _next@1:595361
```

### 81 audit 6 min
```
12-05 03:24:52.248 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1078.7,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":341.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":107.5,"forwardWorkMs":107.5,"navigationCommitMs":0,"firstReadyFrameMs":107.5,"firstRea…
12-05 03:24:52.249 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:24:52.249 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:24:52.249 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:24:52.249 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:24:52.249 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:24:52.249 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:24:52.249 E/unknown:ReactNative(23394): _next@1:595361
```

### 82 audit 8 min
```
12-05 03:26:27.698 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-first-pass.route.about.about.open","label":"route.about: about.open (first-pass)","kind":"journey","status":"fail","durationMs":992.2,"metrics":{"journeyId":"route.about.about.open","journeyLabel":"route.about: about.open","iteration":"cold","passId":"first-pass","scenarioId":"route.about","semanticActionId":"about.open","depth":0,"plannedExpectedPath":"/about","expectedPath":"/about","expectedSurface":"about.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":317,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":15.2,"forwardWorkMs":15.2,"navigationCommitMs":0,"firstReadyFrameMs":15.1,"firstReadyFrameObserved":true,"readinessMs":15.1,"backgroundSettleMs":659.5,"readinessQu…
12-05 03:26:27.699 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:26:27.699 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:26:27.699 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:26:27.699 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:26:27.699 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:26:27.699 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:26:27.699 E/unknown:ReactNative(23394): _next@1:595361
```

### 83 audit 9 min
```
12-05 03:27:33.339 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":7296.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":0.3,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-05 03:27:33.341 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:27:33.341 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:27:33.341 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:27:33.341 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:27:33.341 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:27:33.341 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:27:33.341 E/unknown:ReactNative(23394): _next@1:595361
```

### 84 audit 10 min
```
12-05 03:28:31.217 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10004.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":253.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":329.4,"firstReadyFrameObserved":false,"readinessMs":9417.8,"backgroundSettleMs":0…
12-05 03:28:31.219 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:28:31.219 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:28:31.219 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:28:31.219 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:28:31.219 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:28:31.219 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:28:31.219 E/unknown:ReactNative(23394): _next@1:595361
```

### 85 audit 12 min
```
12-05 03:30:43.131 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":1015.8,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-05:f2eec3d26e9b…:state-10","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":278.7,"preActionWaitMs":1.6,"preActionQuietWindowReused":true,…
12-05 03:30:43.133 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:30:43.133 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:30:43.133 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:30:43.133 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:30:43.133 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:30:43.133 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:30:43.133 E/unknown:ReactNative(23394): _next@1:595361
```

### 86 audit 14 min
```
12-05 03:31:42.533 E/ReactNativeJS(23394): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9ug3kw-3a0d42d00d923c62","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10011.5,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-05 03:31:42.535 E/unknown:ReactNative(23394): ?anon_0_@1:3763237
12-05 03:31:42.535 E/unknown:ReactNative(23394): ?anon_0_@1:3769137
12-05 03:31:42.535 E/unknown:ReactNative(23394): SyntheticError@1:163508
12-05 03:31:42.535 E/unknown:ReactNative(23394): Wrapper@1:164023
12-05 03:31:42.535 E/unknown:ReactNative(23394): _callSuper@1:148896
12-05 03:31:42.535 E/unknown:ReactNative(23394): _construct@1:164371
12-05 03:31:42.535 E/unknown:ReactNative(23394): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 4 / 85 | 4 / 595 |

Visible tier observations: matched 31
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 2, history unavailable 3
Direct bank CDR product checks: register brand unresolved 56, read 282
CDR values within rate type and published term: value present 4073, unmatched scope 3, value absent 4, source unit unverified 2
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing

