# App explorer: 1.0.511 (567)

**Real-use session FAIL vs 1.0.505: 4 broken, 7 friction, 6 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "clear audit requirements"
- Slower: "expand constraints" content 0.0 s to 2.5 s
- Slower: "scroll product sources" content 0.8 s to 3.1 s
- Slower: Dropped frames 58% to 92% on "open rba"
- Slower: "start save from rates" reaction from 2.2 s to at least 4.5 s
- Slower: Dropped frames 69% to 85% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.3 s

**Initial Rates readiness:** 114.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-07

Mode full | 129 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.505
**Audit live: outcome failed | 1143 s | audit log 854958 bytes (audit-log.txt) https://paste.c-net.org/d1b2798b-b947-2f19-9d9a-e38766dcf63a | debug log 5042114 bytes read from host https://paste.c-net.org/da342357-7196-600e-e26c-aa708873da15**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54692 | -49419 | 1791/2415 | 89 | 513 | 1 UI dump failures; 3 errors; start 4514ms |
| 2 | scroll rates 1 | 849 | -30 | 39/55 | 101 | 471 | boot js-start 80835, layout-mounted 81400, cache-read 81861, hydrated 82458, splash-hide 82458, manifest 86424, resolved 87309, core-fetched 99648, core-saved 101456, pricing-wait-suitability 102393, search-index-idle 102393, details-start 104092, details-fetched 127273, rows-prepared 154144, detail-filters-idle 154144, leading-requested 154144, last-pricing 154144, suitability-built 156255, post-refresh-wait 160473, leading-scoped 175019, leading-page 175019, refresh-done 191909, pricing-ready 194511, last-rows 194511, rates-ready 195277, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 273, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 35284, filter-runs 2, filter-rows 37762, filter-yields 14, filter-ms 300, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 81 |
| 3 | scroll rates 2 | 800 | -29 | 26/32 | 121 | 617 |  |
| 4 | scroll rates back | 699 | -13 |  |  | 573 |  |
| 5 | open product | 55 | -3 | 18/28 | 89 | 603 |  |
| 6 | scroll product | 724 | -192 | 31/49 | 101 | 645 |  |
| 7 | expand visible fees | 17 | -43 |  |  | 663 |  |
| 8 | expand product facts | 45 | -4 | 57/95 | 81 | 645 |  |
| 9 | scroll product fees | 793 | +34 | 35/53 | 85 | 676 |  |
| 10 | scroll product eligibility | 839 | +49 | 25/38 | 81 | 652 |  |
| 11 | expand eligibility | 17 | 0 | 206/275 | 89 | 643 |  |
| 12 | expand constraints | 46 | +29 | 11/16 | 48 | 646 |  |
| 13 | scroll product sources | 825 | +23 | 22/29 | 101 | 649 |  |
| 14 | back to rates | 58 | +7 | 14/21 | 89 | 646 |  |
| 15 | open lenders | 41 | -9 | 17/21 | 250 | 650 |  |
| 16 | scroll lenders | 883 | +107 | 21/22 | 129 | 648 |  |
| 17 | back from lenders | 42 | -3 | 7/8 | 150 | 652 |  |
| 18 | switch to savings and see a priced account | 51 | +3 | 66/88 | 89 | 668 |  |
| 19 | switch to term deposits and see a priced offer | 48 | -4 | 81/103 | 89 | 687 |  |
| 20 | switch to home loans | 55 | -1 | 16/29 | 61 | 714 |  |
| 21 | open filters | 86 | +32 | 20/23 | 200 | 714 |  |
| 22 | close filters | 71 | +26 | 8/9 | 150 | 714 |  |
| 23 | open market | 44 | -14 | 19/30 | 65 | 729 |  |
| 24 | open bank response | 49 | -1 | 28/45 | 77 | 735 |  |
| 25 | back from bank response | 52 | +5 | 16/24 | 69 | 731 |  |
| 26 | open rba | 2649 | +137 | 88/96 | 69 | 752 |  |
| 27 | scroll rba | 810 | -10 | 14/27 | 65 | 746 |  |
| 28 | back from rba | 52 | +6 | 14/20 | 65 | 747 |  |
| 29 | scroll market | 757 | -33 | 35/52 | 77 | 745 |  |
| 30 | open saved | 54 | +4 | 17/23 | 81 | 749 |  |
| 31 | return to rates | 50 | -2 | 16/37 | 69 | 756 |  |
| 32 | verify Income Plus rate history | 62 | +8 | 13/23 | 73 | 769 |  |
| 33 | start category switch | 52 | -1 | 15/22 | 69 | 767 |  |
| 34 | open term deposits | 45 | -6 | 18/28 | 65 | 733 |  |
| 35 | verify term deposit rates | 722 |  | 17/25 | 73 | 726 |  |
| 36 | inspect term deposit quote | 55 |  | 15/24 | 81 | 732 |  |
| 37 | return from term deposit quote | 50 |  | 15/23 | 73 | 729 |  |
| 38 | restore home loans | 43 |  | 19/27 | 69 | 752 |  |
| 39 | start search from rates | 48 | -35 |  |  | 740 |  |
| 40 | open savings search | 52 | -4 | 18/30 | 65 | 753 |  |
| 41 | inspect savings quote | 81 |  | 16/28 | 81 | 747 |  |
| 42 | return from savings quote | 45 |  | 16/22 | 81 | 745 |  |
| 43 | search Macquarie | 3596 |  | 87/94 | 150 | 766 | 1 errors |
| 44 | verify Macquarie result | 16 |  | 11/16 | 32 | 757 |  |
| 45 | clear query and restore results | 44 |  | 41/44 | 150 | 775 |  |
| 46 | return from savings search | 46 |  | 30/41 | 73 | 787 |  |
| 47 | start filter rollback | 47 | -14 | 14/16 | 16 | 778 |  |
| 48 | open mortgage filter draft | 38 | -11 | 26/30 | 250 | 783 |  |
| 49 | select fixed in draft | 41 |  | 12/13 | 105 | 781 |  |
| 50 | discard unsaved filter draft | 43 |  | 10/13 | 129 | 784 |  |
| 51 | verify fixed was not applied | 45 |  | 27/30 | 150 | 786 | 1 errors |
| 52 | close verified filter draft | 40 |  | 11/13 | 125 | 786 |  |
| 53 | start save from rates | 51 | -4 | 14/16 | 20 | 785 |  |
| 54 | open unsaved rate | 39 |  | 4/4 | 113 | 784 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 56 | -1 |  |  | 787 | 1 errors |
| 56 | enter selection mode | 40 |  | 9/13 | 57 | 799 |  |
| 57 | select first comparison rate | 51 |  | 13/15 | 81 | 792 |  |
| 58 | select second comparison rate | 46 |  | 9/14 | 57 | 796 |  |
| 59 | open two-rate comparison | 48 |  | 19/31 | 101 | 810 |  |
| 60 | return from two-rate comparison | 46 |  | 21/29 | 97 | 808 |  |
| 61 | open savings profile | 57 | -132 | 15/23 | 69 | 809 |  |
| 62 | open savings features | 45 | -7 | 18/22 | 200 | 805 |  |
| 63 | require Card access | 95 | +46 | 13/14 | 85 | 823 |  |
| 64 | require PayID | 47 | -2 |  |  | 838 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 65 | restore audit profile | 50 | -57 | 13/17 | 109 | 866 |  |
| 66 | clear audit requirements | 16 | -28 | 47/55 | 105 | 793 | not found: {"contains":"Clear all saved requirements"} |
| 67 | cold start | 9835 | -4045 | 12/20 | 1250 | 302 | 4 errors; start 5243ms |
| 68 | /browse | 2366 | +2307 | 16/23 | 93 | 349 | boot js-start 857266, layout-mounted 857487, hydrated 857624, cache-read 858965, core-ready 859830, pricing-wait-suitability 860044, search-index-idle 860044, splash-hide 860047, manifest 862080, resolved 863030, details-cache-read 864963, suitability-built 865051, rows-prepared 865079, detail-filters-idle 865079, last-pricing 865079, post-refresh-wait 865451, pricing-ready 873379, last-rows 873379, rates-ready 874395, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 175, pricing-scope-ms 8094, filter-runs 2, filter-rows 37762, filter-yields 16, filter-ms 311, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 80 |
| 69 | /watchlist | 54 | +8 | 2/3 | 32 | 393 |  |
| 70 | /market | 42 | -16 |  |  | 412 |  |
| 71 | /tools | 59 | -7562 |  |  | 404 |  |
| 72 | /trends | 6287 | +6235 | 28/41 | 81 | 434 |  |
| 73 | /search | 45 | -4578 |  |  | 438 |  |
| 74 | /banks | 39 | -3790 | 47/57 | 117 | 458 |  |
| 75 | /bank-rates | 45 | -4 | 22/30 | 101 | 469 |  |
| 76 | /categories | 65 | -4000 | 36/48 | 85 | 492 |  |
| 77 | /catalogue | 58 | +9 | 32/44 | 105 | 500 |  |
| 78 | /compare | 65 | +13 | 13/15 | 150 | 482 |  |
| 79 | /matches | 60 | -3037 | 30/46 | 81 | 494 |  |
| 80 | /calculator | 61 | -3458 | 17/24 | 73 | 483 |  |
| 81 | /projections | 50 | +2 | 30/40 | 93 | 484 |  |
| 82 | /profile | 46 | -6 | 16/25 | 65 | 485 |  |
| 83 | /research | 47 | -5 | 18/28 | 65 | 490 |  |
| 84 | /rba | 75 | +12 | 13/26 | 85 | 501 |  |
| 85 | /rba-response | 52 | +8 | 21/31 | 81 | 504 |  |
| 86 | /settings | 57 | +2 | 19/26 | 109 | 508 |  |
| 87 | /about | 43 | -2 | 14/22 | 77 | 509 |  |
| 88 | /terms | 53 | +4 | 14/23 | 61 | 509 |  |
| 89 | /privacy | 48 | -2 |  |  | 509 |  |
| 90 | /third-party-notices | 45 | -4 | 13/22 | 73 | 511 |  |
| 91 | /node | 42 | -6 | 32/44 | 109 | 530 |  |
| 92 | /passthrough | 53 | +10 | 26/37 | 97 | 514 |  |
| 93 | /calculation-receipt | 50 | +3 | 13/23 | 73 | 508 |  |
| 94 | /rate-receipt | 44 | -2 | 6/8 | 73 | 509 |  |
| 95 | warm resume | 1132 | +611 | 5/5 | 121 | 508 | start 681ms |
| 96 | cold relaunch | 4934 | -4715 | 21/26 | 450 | 314 | 19 errors; start 4439ms; boot js-start 1091783, layout-mounted 1091997, hydrated 1092128, cache-read 1093482, core-ready 1094300, pricing-ready 1094457, search-index-idle 1094457, last-catalogue 1094457, splash-hide 1094458, details-cache-read 1099269, suitability-built 1099354, rows-prepared 1099418, detail-filters-idle 1099418, rates-ready 1099418 |
| 97 | about | 55 | -19 |  |  | 390 |  |
| 98 | audit screen | 41 | -11 | 84/150 | 69 | 392 |  |
| 99 | audit 0 min | 0 | 0 | 508/575 | 117 | 496 | 80 errors |
| 100 | audit 1 min | 0 |  | 489/555 | 109 | 567 | 80 errors |
| 101 | audit 2 min | 0 | 0 | 186/218 | 109 | 599 | 80 errors |
| 102 | audit 4 min | 0 | 0 | 224/242 | 121 | 633 | 80 errors |
| 103 | audit 5 min | 0 | 0 | 742/848 | 117 | 658 | 80 errors |
| 104 | audit 7 min | 0 |  | 574/666 | 109 | 757 | 80 errors |
| 105 | audit 8 min | 0 | 0 | 640/726 | 117 | 789 | 80 errors |
| 106 | audit 9 min | 0 | 0 | 182/200 | 117 | 693 | 80 errors |
| 107 | audit 11 min | 0 | 0 | 85/93 | 105 | 718 | 80 errors |
| 108 | audit 12 min | 0 |  | 816/919 | 117 | 794 | 80 errors |
| 109 | audit 13 min | 0 | 0 | 403/474 | 109 | 864 | 80 errors |
| 110 | audit 14 min | 0 | 0 | 439/507 | 113 | 889 | 80 errors |
| 111 | audit 16 min | 0 |  | 491/549 | 113 | 874 | 80 errors |
| 112 | audit 17 min | 0 |  | 196/245 | 48 | 806 |  |
| 113 | audit 18 min | 0 |  | 19/24 | 97 | 796 |  |
| 114 | audit finished | 0 | 0 | 104/165 | 73 | 810 |  |
| 115 | audit result 1 | 0 | 0 |  |  | 805 |  |
| 116 | audit result 2 | 0 | 0 |  |  | 802 |  |
| 117 | audit result 3 | 0 | 0 |  |  | 802 |  |
| 118 | audit result 4 | 0 | 0 |  |  | 805 |  |
| 119 | audit result 5 | 0 | 0 |  |  | 803 |  |
| 120 | audit result 6 | 0 | 0 |  |  | 806 |  |
| 121 | audit result 7 | 0 | 0 |  |  | 806 |  |
| 122 | audit result 8 | 0 | 0 |  |  | 807 |  |
| 123 | audit result 9 | 0 | 0 |  |  | 808 |  |
| 124 | audit result 10 | 0 | 0 |  |  | 806 |  |
| 125 | audit result 11 | 0 | 0 |  |  | 806 |  |
| 126 | audit result 12 | 0 | 0 |  |  | 809 |  |
| 127 | about for debug log | 5142 | +5089 | 26/44 | 57 | 790 |  |
| 128 | debug log screen | 26 | +3 | 115/210 | 65 | 787 |  |
| 129 | debug log uploaded | 0 | 0 | 25/33 | 121 | 883 |  |

## Fatal lines
```
99 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":138.2,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3848814)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _next (address at index.android.bundle:1:595932)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3742349)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _throw (address at index.android.bundle:1:595979)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…
99 E/unknown:ReactNative(17960): console.error: [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":138.2,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3848814)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _next (address at index.android.bundle:1:595932)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3742349)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _throw (address at index.android.bundle:1:595979)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…, stack:
```

## Errors

### 1 open app
```
12-06 19:59:24.325 E/australianrates( 4802): Not starting debugger since process cannot load the jdwp agent.
12-06 19:59:29.637 W/ReactNativeJS( 4802): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 19:59:30.492 W/ReactNativeJS( 4802): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 43 search Macquarie
```
12-06 20:08:28.732 E/FrameTracker( 4802): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 20:09:34.774 E/FrameTracker( 4802): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 20:09:48.022 E/FrameTracker( 4802): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 20:09:59.138 E/FrameTracker( 4802): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 67 cold start
```
12-06 20:12:22.050 E/australianrates(14668): Not starting debugger since process cannot load the jdwp agent.
12-06 20:12:27.121 E/SurfaceSyncGroup(14668): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-06 20:12:27.127 E/SurfaceSyncGroup(14668): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-06 20:12:28.311 W/ReactNativeJS(14668): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
```

### 96 cold relaunch
```
12-06 20:16:17.270 E/australianrates(17960): Not starting debugger since process cannot load the jdwp agent.
12-06 20:16:21.529 E/SurfaceSyncGroup(17960): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-06 20:16:21.533 E/SurfaceSyncGroup(17960): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-06 20:16:22.687 W/ReactNativeJS(17960): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:16:23.380 W/ReactNativeJS(17960): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:16:24.307 W/ReactNativeJS(17960): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:16:24.308 E/ReactNativeJS(17960): [AR error] store: refresh failed: asset HTTP 502
12-06 20:16:24.310 E/unknown:ReactNative(17960): ?anon_0_@1:2101788
```

### 99 audit 0 min
```
12-06 20:17:17.711 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":138.2,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3848814)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _next (address at index.android.bundle:1:595932)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3742349)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595674)\\n    at _throw (address at index.android.bundle:1:595979)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…
12-06 20:17:17.713 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:17:17.713 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:17:17.713 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:17:17.713 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:17:17.713 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:17:17.713 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:17:17.713 E/unknown:ReactNative(17960): _next@1:595932
```

### 100 audit 1 min
```
12-06 20:18:16.280 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":3086,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2365.6,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2365.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":1564.7258210000582,"backgroundSettleMs":512.7,"destinationReadinessMs":1564.7,"backgroundTasks":"Product details, Search index availability","backMs":38.6,"firstBackMs":38.6,"firstBackDestination":"/performance-audit","orig…
12-06 20:18:16.281 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:18:16.281 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:18:16.281 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:18:16.281 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:18:16.281 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:18:16.281 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:18:16.281 E/unknown:ReactNative(17960): _next@1:595932
```

### 101 audit 2 min
```
12-06 20:19:25.579 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-first-pass.route.rates.search.query.clear","label":"route.rates: search.query.clear (first-pass)","kind":"journey","status":"fail","durationMs":10018.2,"metrics":{"journeyId":"route.rates.search.query.clear","journeyLabel":"route.rates: search.query.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-10","renderRevisionAfter":"state-13","actionMs":51.2,"preActionWaitMs":1.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks…
12-06 20:19:25.580 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:19:25.580 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:19:25.580 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:19:25.580 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:19:25.580 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:19:25.580 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:19:25.580 E/unknown:ReactNative(17960): _next@1:595932
```

### 102 audit 4 min
```
12-06 20:20:33.596 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.cancel","label":"route.rates-sheets: search.filters.cancel (first-pass)","kind":"journey","status":"fail","durationMs":10015.8,"metrics":{"journeyId":"route.rates-sheets.search.filters.cancel","journeyLabel":"route.rates-sheets: search.filters.cancel","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.cancel","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":3.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedAction…
12-06 20:20:33.597 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:20:33.597 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:20:33.597 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:20:33.597 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:20:33.597 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:20:33.597 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:20:33.597 E/unknown:ReactNative(17960): _next@1:595932
```

### 103 audit 5 min
```
12-06 20:21:25.344 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-first-pass.route.bank-rates.bank-rates.open","label":"route.bank-rates: bank-rates.open (first-pass)","kind":"journey","status":"fail","durationMs":1399.4,"metrics":{"journeyId":"route.bank-rates.bank-rates.open","journeyLabel":"route.bank-rates: bank-rates.open","iteration":"cold","passId":"first-pass","scenarioId":"route.bank-rates","semanticActionId":"bank-rates.open","depth":0,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":94.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":650.9,"forwardWorkMs":650.9,"navigationCommitMs":0,"firstReadyFrameMs":650.9,"firstReadyFrameOb…
12-06 20:21:25.345 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:21:25.345 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:21:25.345 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:21:25.345 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:21:25.345 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:21:25.345 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:21:25.345 E/unknown:ReactNative(17960): _next@1:595932
```

### 104 audit 7 min
```
12-06 20:23:02.127 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1275.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":320.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":291.3,"forwardWorkMs":291.3,"navigationCommitMs":0,"firstReadyFrameMs":291.2,"firstRea…
12-06 20:23:02.129 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:23:02.129 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:23:02.129 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:23:02.129 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:23:02.129 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:23:02.129 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:23:02.129 E/unknown:ReactNative(17960): _next@1:595932
```

### 105 audit 8 min
```
12-06 20:24:57.062 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":10017.7,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":378.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,…
12-06 20:24:57.063 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:24:57.063 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:24:57.063 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:24:57.063 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:24:57.063 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:24:57.063 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:24:57.063 E/unknown:ReactNative(17960): _next@1:595932
```

### 106 audit 9 min
```
12-06 20:26:18.345 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.route.rates.search.query.clear","label":"route.rates: search.query.clear (repeat)","kind":"journey","status":"fail","durationMs":10018.4,"metrics":{"journeyId":"route.rates.search.query.clear","journeyLabel":"route.rates: search.query.clear","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.query.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-10","renderRevisionAfter":"state-13","actionMs":48.1,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repea…
12-06 20:26:18.347 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:26:18.347 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:26:18.347 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:26:18.347 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:26:18.347 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:26:18.347 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:26:18.347 E/unknown:ReactNative(17960): _next@1:595932
```

### 107 audit 11 min
```
12-06 20:27:26.462 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.route.rates-sheets.search.filters.cancel","label":"route.rates-sheets: search.filters.cancel (repeat)","kind":"journey","status":"fail","durationMs":10017.8,"metrics":{"journeyId":"route.rates-sheets.search.filters.cancel","journeyLabel":"route.rates-sheets: search.filters.cancel","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.cancel","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":31,"actionRevisionAfter":32,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":1.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-06 20:27:26.463 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:27:26.463 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:27:26.463 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:27:26.463 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:27:26.463 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:27:26.463 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:27:26.463 E/unknown:ReactNative(17960): _next@1:595932
```

### 108 audit 12 min
```
12-06 20:27:56.556 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":6112.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":136.7,"preActionWaitMs":835.2,"preActionQuietWindowReused":false,"preActi…
12-06 20:27:56.558 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:27:56.558 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:27:56.558 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:27:56.558 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:27:56.558 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:27:56.558 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:27:56.558 E/unknown:ReactNative(17960): _next@1:595932
```

### 109 audit 13 min
```
12-06 20:29:44.695 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1410.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CMaster_Club_Account%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMaster%20Club%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfte…
12-06 20:29:44.696 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:29:44.696 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:29:44.696 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:29:44.696 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:29:44.696 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:29:44.696 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:29:44.696 E/unknown:ReactNative(17960): _next@1:595932
```

### 110 audit 14 min
```
12-06 20:30:49.948 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (repeat)","kind":"journey","status":"fail","durationMs":10013.2,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-06 20:30:49.950 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:30:49.950 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:30:49.950 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:30:49.950 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:30:49.950 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:30:49.950 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:30:49.950 E/unknown:ReactNative(17960): _next@1:595932
```

### 111 audit 16 min
```
12-06 20:32:03.028 E/ReactNativeJS(17960): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxca8x89-c7ff62fb23bc70a2","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10005.5,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":51.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1556,"firstReadyFrameObserved":false,"read…
12-06 20:32:03.030 E/unknown:ReactNative(17960): ?anon_0_@1:3810555
12-06 20:32:03.030 E/unknown:ReactNative(17960): ?anon_0_@1:3816455
12-06 20:32:03.030 E/unknown:ReactNative(17960): SyntheticError@1:164080
12-06 20:32:03.030 E/unknown:ReactNative(17960): Wrapper@1:164595
12-06 20:32:03.030 E/unknown:ReactNative(17960): _callSuper@1:149468
12-06 20:32:03.030 E/unknown:ReactNative(17960): _construct@1:164943
12-06 20:32:03.030 E/unknown:ReactNative(17960): _next@1:595932
```
**Rate evidence: findings** · Published edition app-payload-2026-12-07-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 140 | 9 / 1886 |
| Savings | 6 / 100 | 6 / 747 |
| TD | 6 / 86 | 6 / 636 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 7
Direct bank CDR product checks: read 347, register brand unresolved 1
CDR values within rate type and published term: value present 4494, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 24, source payment unverified 468, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

