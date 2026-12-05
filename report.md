# App explorer: 1.0.501 (557)

**Real-use session FAIL vs 1.0.498: 3 broken, 9 friction, 6 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 6.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.8 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.7 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: "expand constraints" content 0.0 s to 2.5 s
- Slower: "scroll product sources" content 0.7 s to 3.2 s
- Slower: Dropped frames 54% to 83% on "open rba"
- Slower: "inspect term deposit quote" content 0.0 s to 2.8 s
- Slower: "start search from rates" reaction from 3.0 s to at least 4.6 s
- Slower: "select second comparison rate" content 0.0 s to 2.8 s

**Initial Rates readiness:** 83.9 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 134 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.498
**Audit live: outcome failed | 900 s | audit log 844826 bytes (audit-log.txt) https://paste.c-net.org/76d204b4-3e9c-4c7d-00e6-5e6022287f6e | debug log 5062517 bytes read from host https://paste.c-net.org/33c6468e-8671-772f-c6d7-427008bbf01b**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54625 | -48890 | 1285/1601 | 93 | 482 | 1 UI dump failures; 1 errors; start 4604ms |
| 2 | scroll rates 1 | 4022 | -2096 | 29/34 | 109 | 571 | boot js-start 80678, layout-mounted 81174, cache-read 81707, hydrated 82290, splash-hide 82290, manifest 84105, resolved 85048, core-fetched 98291, core-saved 100005, pricing-wait-suitability 100595, search-index-idle 100595, details-start 101185, details-fetched 119991, rows-prepared 131698, detail-filters-idle 131698, leading-requested 131698, last-pricing 131698, suitability-built 133641, post-refresh-wait 136821, leading-scoped 147516, leading-page 147516, refresh-done 162277, pricing-ready 163249, last-rows 163249, rates-ready 164587, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 251, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26958, filter-runs 2, filter-rows 36482, filter-yields 19, filter-ms 423, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 182 |
| 3 | scroll rates 2 | 796 | -63 | 18/23 | 65 | 659 |  |
| 4 | scroll rates back | 751 | +52 |  |  | 535 |  |
| 5 | open product | 83 | +28 | 17/25 | 89 | 555 |  |
| 6 | scroll product | 752 | +29 | 17/24 | 73 | 533 |  |
| 7 | expand visible fees | 19 | +2 |  |  | 534 |  |
| 8 | expand product facts | 131 | -2479 | 96/136 | 93 | 662 |  |
| 9 | scroll product fees | 819 | -15 | 44/66 | 77 | 671 |  |
| 10 | scroll product eligibility | 780 | -2 | 24/35 | 85 | 648 |  |
| 11 | expand eligibility | 19 | +4 | 194/263 | 93 | 647 |  |
| 12 | expand constraints | 50 | +34 | 9/13 | 65 | 641 |  |
| 13 | scroll product sources | 855 | +107 | 20/31 | 97 | 645 |  |
| 14 | back to rates | 56 | -21 | 14/22 | 69 | 638 |  |
| 15 | open lenders | 63 | +21 | 19/22 | 250 | 642 |  |
| 16 | scroll lenders | 1004 | +211 | 21/22 | 133 | 640 |  |
| 17 | back from lenders | 46 | +2 | 5/8 | 150 | 644 |  |
| 18 | switch to savings and see a priced account | 76 | +29 | 53/72 | 93 | 660 |  |
| 19 | switch to term deposits and see a priced offer | 69 | +22 | 74/98 | 93 | 667 |  |
| 20 | switch to home loans | 66 | +12 | 16/25 | 81 | 690 |  |
| 21 | open filters | 51 | +3 | 21/30 | 150 | 680 |  |
| 22 | close filters | 52 | +12 | 7/9 | 125 | 679 |  |
| 23 | open market | 54 | +4 | 19/28 | 73 | 690 |  |
| 24 | open bank response | 58 | +5 | 28/43 | 77 | 695 |  |
| 25 | back from bank response | 53 | +8 | 13/21 | 69 | 690 |  |
| 26 | open rba | 2906 | +476 | 66/80 | 73 | 708 |  |
| 27 | scroll rba | 786 | -23 | 34/49 | 65 | 702 |  |
| 28 | back from rba | 56 | +9 | 12/19 | 57 | 702 |  |
| 29 | scroll market | 767 | -12 | 35/49 | 77 | 700 |  |
| 30 | open saved | 52 | +8 | 15/20 | 117 | 703 |  |
| 31 | return to rates | 54 | +5 | 23/33 | 65 | 705 |  |
| 32 | verify Income Plus rate history | 83 | +33 | 16/23 | 101 | 714 |  |
| 33 | start category switch | 61 | +10 | 14/22 | 81 | 714 |  |
| 34 | open term deposits | 51 | -31 | 17/28 | 65 | 735 |  |
| 35 | verify term deposit rates | 743 | -17 | 21/28 | 77 | 726 |  |
| 36 | inspect term deposit quote | 57 | +18 | 18/28 | 81 | 732 |  |
| 37 | return from term deposit quote | 51 |  | 16/21 | 73 | 729 |  |
| 38 | restore home loans | 51 |  | 17/25 | 73 | 756 |  |
| 39 | start search from rates | 63 | +12 |  |  | 744 |  |
| 40 | open savings search | 83 | +36 | 15/25 | 89 | 763 |  |
| 41 | inspect savings quote | 56 | +13 | 17/27 | 77 | 762 |  |
| 42 | return from savings quote | 49 | +2 | 15/22 | 81 | 762 |  |
| 43 | search Macquarie | 2090 | -168 | 82/90 | 200 | 811 |  |
| 44 | verify Macquarie result | 19 | +3 | 13/17 | 16 | 790 |  |
| 45 | clear query and restore results | 51 | -15 | 36/49 | 133 | 816 |  |
| 46 | return from savings search | 50 | +4 | 32/40 | 105 | 842 |  |
| 47 | start filter rollback | 57 | 0 | 13/16 | 16 | 834 |  |
| 48 | open mortgage filter draft | 49 | +1 | 22/25 | 150 | 844 |  |
| 49 | select fixed in draft | 47 | +7 | 11/11 | 105 | 844 |  |
| 50 | discard unsaved filter draft | 45 | +6 | 12/13 | 133 | 846 |  |
| 51 | verify fixed was not applied | 49 | +12 | 25/29 | 150 | 771 | 1 errors |
| 52 | close verified filter draft | 46 | +4 | 10/12 | 133 | 758 | 1 errors |
| 53 | start save from rates | 66 | +21 | 15/17 | 20 | 756 | 1 errors |
| 54 | open unsaved rate | 44 | +4 | 3/4 | 61 | 755 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 54 | +3 |  |  | 757 | 1 errors |
| 56 | enter selection mode | 66 | +19 | 9/13 | 69 | 768 |  |
| 57 | select first comparison rate | 50 | +11 | 9/13 | 57 | 758 |  |
| 58 | select second comparison rate | 42 | +28 | 11/14 | 69 | 762 |  |
| 59 | open two-rate comparison | 64 |  | 22/29 | 129 | 772 |  |
| 60 | return from two-rate comparison | 48 |  | 19/26 | 101 | 769 |  |
| 61 | open savings profile | 60 | +7 | 16/25 | 69 | 769 |  |
| 62 | open savings features | 44 | -12 | 18/21 | 150 | 765 |  |
| 63 | require Card access | 64 | +22 | 11/13 | 93 | 780 |  |
| 64 | require PayID | 48 | +7 |  |  | 770 |  |
| 65 | require Unlimited transactions | 48 | -43 | 23/27 | 97 | 799 |  |
| 66 | require Bill payment | 51 | +1 |  |  | 816 |  |
| 67 | save four savings features | 52 | -5 | 25/28 | 133 | 773 |  |
| 68 | open savings rate kinds | 56 | +17 |  |  | 790 |  |
| 69 | choose ongoing savings | 53 | 0 | 42/46 | 150 | 793 |  |
| 70 | reconcile saved savings matches | 4670 | +158 | 41/59 | 85 | 769 |  |
| 71 | narrow saved accounts to an empty search | 6425 | +1220 | 140/163 | 150 | 783 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 104 | -15 | 36/55 | 57 | 782 | 1 errors |
| 73 | clear audit requirements | 51 | +15 | 30/58 | 81 | 781 |  |
| 74 | leave savings profile | 67 | +18 |  |  | 784 |  |
| 75 | cold start | 13261 | -2430 | 25/29 | 550 | 353 | 1 errors; start 4502ms; boot js-start 937071, layout-mounted 937280, hydrated 937404, cache-read 938743, core-ready 939450, rows-prepared 939622, search-index-idle 939622, detail-filters-idle 939622, leading-requested 939622, last-pricing 939622, splash-hide 939623, manifest 941268, resolved 941702, leading-scoped 942015, leading-page 942015, pricing-ready 943469, last-rows 943469, rates-ready 943774, pricing-starts 2, pricing-cand-ms 7, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2228, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 191, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 30 |
| 76 | /browse | 74 | +28 | 1/2 | 32 | 373 |  |
| 77 | /watchlist | 62 | -1 | 2/3 | 32 | 419 |  |
| 78 | /market | 61 | +5 |  |  | 417 |  |
| 79 | /tools | 54 | +5 | 8/13 | 250 | 427 |  |
| 80 | /trends | 58 | -2 | 23/35 | 85 | 434 |  |
| 81 | /search | 48 | +1 | 24/26 | 150 | 447 |  |
| 82 | /banks | 88 | -18 | 35/40 | 125 | 486 |  |
| 83 | /bank-rates | 57 | +12 | 20/28 | 73 | 480 |  |
| 84 | /categories | 51 | 0 | 36/44 | 97 | 504 |  |
| 85 | /catalogue | 52 | +4 | 33/37 | 109 | 521 |  |
| 86 | /compare | 57 | -2502 | 11/13 | 150 | 490 |  |
| 87 | /matches | 57 | -3025 | 33/40 | 105 | 514 |  |
| 88 | /calculator | 47 | 0 | 20/24 | 85 | 500 |  |
| 89 | /projections | 53 | +9 | 25/36 | 121 | 502 |  |
| 90 | /profile | 49 | +6 | 14/22 | 85 | 503 |  |
| 91 | /research | 55 | +8 | 18/28 | 77 | 510 |  |
| 92 | /rba | 82 | +41 | 17/26 | 81 | 523 |  |
| 93 | /rba-response | 55 | +12 | 14/21 | 121 | 525 |  |
| 94 | /settings | 54 | +4 | 22/29 | 93 | 529 |  |
| 95 | /about | 57 | +5 | 16/22 | 77 | 529 |  |
| 96 | /terms | 49 | +3 | 18/25 | 69 | 530 |  |
| 97 | /privacy | 49 | +10 |  |  | 530 |  |
| 98 | /third-party-notices | 59 | +6 | 15/25 | 73 | 533 |  |
| 99 | /node | 55 | +11 | 36/41 | 101 | 569 |  |
| 100 | /passthrough | 51 | +8 | 35/47 | 117 | 543 |  |
| 101 | /calculation-receipt | 54 | +7 | 18/24 | 85 | 539 |  |
| 102 | /rate-receipt | 53 | +4 | 6/9 | 77 | 540 |  |
| 103 | warm resume | 526 | -97 | 2/4 | 150 | 539 |  |
| 104 | cold relaunch | 16046 | +1979 | 36/44 | 200 | 377 | 17 errors; start 4256ms; boot js-start 1175987, layout-mounted 1176225, hydrated 1176281, cache-read 1177688, core-ready 1178384, rows-prepared 1178536, search-index-idle 1178536, detail-filters-idle 1178536, leading-requested 1178536, last-pricing 1178536, splash-hide 1178538, leading-scoped 1180995, leading-page 1180995, pricing-ready 1181861, last-rows 1181861, rates-ready 1182248, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1391, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 211, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 81 |
| 105 | about | 70 | +17 | 11/16 | 350 | 385 |  |
| 106 | audit screen | 49 | +9 | 117/194 | 73 | 439 |  |
| 107 | audit 0 min | 0 | 0 | 572/637 | 121 | 573 | 80 errors |
| 108 | audit 2 min | 0 | 0 | 758/823 | 121 | 666 | 80 errors |
| 109 | audit 3 min | 0 |  | 71/76 | 109 | 634 | 38 errors |
| 110 | audit 4 min | 0 | 0 | 806/907 | 121 | 722 | 80 errors |
| 111 | audit 5 min | 0 | 0 | 739/827 | 117 | 805 | 80 errors |
| 112 | audit 7 min | 0 | 0 | 704/764 | 129 | 738 | 80 errors |
| 113 | audit 8 min | 0 |  | 146/152 | 117 | 737 | 80 errors |
| 114 | audit 9 min | 0 | 0 | 771/869 | 121 | 818 | 80 errors |
| 115 | audit 10 min | 0 | 0 | 695/775 | 117 | 919 | 80 errors |
| 116 | audit 11 min | 0 |  | 276/305 | 150 | 781 | 80 errors |
| 117 | audit 12 min | 0 | 0 | 316/363 | 109 | 830 | 80 errors |
| 118 | audit 14 min | 0 | 0 | 158/174 | 61 | 948 |  |
| 119 | audit finished | 0 | 0 | 112/174 | 77 | 794 |  |
| 120 | audit result 1 | 0 | 0 |  |  | 789 |  |
| 121 | audit result 2 | 0 | 0 |  |  | 787 |  |
| 122 | audit result 3 | 0 | 0 |  |  | 789 |  |
| 123 | audit result 4 | 0 | 0 |  |  | 790 |  |
| 124 | audit result 5 | 0 | 0 |  |  | 788 |  |
| 125 | audit result 6 | 0 | 0 |  |  | 788 |  |
| 126 | audit result 7 | 0 | 0 |  |  | 791 |  |
| 127 | audit result 8 | 0 | 0 |  |  | 789 |  |
| 128 | audit result 9 | 0 | 0 |  |  | 788 |  |
| 129 | audit result 10 | 0 | 0 |  |  | 791 |  |
| 130 | audit result 11 | 0 | 0 |  |  | 789 |  |
| 131 | audit result 12 | 0 | 0 |  |  | 792 |  |
| 132 | about for debug log | 3241 | +3186 | 21/33 | 73 | 805 |  |
| 133 | debug log screen | 21 | +4 | 124/195 | 65 | 813 |  |
| 134 | debug log uploaded | 0 | 0 | 27/31 | 97 | 963 |  |

## Fatal lines
```
107 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":88.5,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3832506)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _next (address at index.android.bundle:1:595681)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3726040)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _throw (address at index.android.bundle:1:595728)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…
107 E/unknown:ReactNative(18959): console.error: [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":88.5,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3832506)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _next (address at index.android.bundle:1:595681)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3726040)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _throw (address at index.android.bundle:1:595728)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…, stack:
```

## Errors

### 1 open app
```
12-05 20:19:01.491 E/australianrates( 4749): Not starting debugger since process cannot load the jdwp agent.
```

### 51 verify fixed was not applied
```
12-05 20:29:13.547 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-05 20:29:17.433 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-05 20:29:27.259 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-05 20:29:38.942 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-05 20:32:21.667 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-05 20:32:28.341 E/FrameTracker( 4749): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-05 20:33:19.768 E/australianrates(15677): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold relaunch
```
12-05 20:37:18.683 E/australianrates(18959): Not starting debugger since process cannot load the jdwp agent.
12-05 20:37:23.689 W/ReactNativeJS(18959): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:37:24.976 W/ReactNativeJS(18959): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:37:25.942 W/ReactNativeJS(18959): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:37:25.943 E/ReactNativeJS(18959): [AR error] store: refresh failed: asset HTTP 502
12-05 20:37:25.944 E/unknown:ReactNative(18959): ?anon_0_@1:2084935
12-05 20:37:25.944 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:37:25.944 E/unknown:ReactNative(18959): Wrapper@1:164343
```

### 107 audit 0 min
```
12-05 20:38:30.471 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":88.5,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3832506)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _next (address at index.android.bundle:1:595681)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3726040)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595423)\\n    at _throw (address at index.android.bundle:1:595728)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…
12-05 20:38:30.473 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:38:30.473 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:38:30.473 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:38:30.473 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:38:30.473 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:38:30.473 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:38:30.473 E/unknown:ReactNative(18959): _next@1:595681
```

### 108 audit 2 min
```
12-05 20:39:36.608 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3137.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2655.7,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2655.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":15.575771000003442,"destinationReadinessMs":15.6,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"stepBudgetOmittedMs":0,"eventLoopSamples":2,"eventLoopMeasu…
12-05 20:39:36.611 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:39:36.611 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:39:36.611 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:39:36.611 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:39:36.611 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:39:36.611 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:39:36.611 E/unknown:ReactNative(18959): _next@1:595681
```

### 109 audit 3 min
```
12-05 20:41:15.249 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10240.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-13","renderRevisionAfter":"state-19","actionMs":100.7,"preActionWaitMs":1.1,"preActionQuietWindowReused":tr…
12-05 20:41:15.251 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:41:15.251 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:41:15.251 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:41:15.251 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:41:15.251 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:41:15.251 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:41:15.251 E/unknown:ReactNative(18959): _next@1:595681
```

### 110 audit 4 min
```
12-05 20:41:34.354 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":4120.3,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"state-1","actionMs":2297.7,"preActionWaitMs":424.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-05 20:41:34.356 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:41:34.356 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:41:34.356 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:41:34.356 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:41:34.356 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:41:34.356 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:41:34.356 E/unknown:ReactNative(18959): _next@1:595681
```

### 111 audit 5 min
```
12-05 20:42:57.688 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1299.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore…
12-05 20:42:57.689 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:42:57.689 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:42:57.689 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:42:57.689 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:42:57.689 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:42:57.689 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:42:57.689 E/unknown:ReactNative(18959): _next@1:595681
```

### 112 audit 7 min
```
12-05 20:44:35.738 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-first-pass.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (first-pass)","kind":"journey","status":"fail","durationMs":1029.4,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"cold","passId":"first-pass","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":340.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":24.9,"forwardWorkMs":24.9,"navigationCommitMs":0,"firstReadyFrameMs":24.8,"firstReadyFrameObserved":true,"rea…
12-05 20:44:35.740 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:44:35.740 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:44:35.740 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:44:35.740 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:44:35.740 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:44:35.740 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:44:35.740 E/unknown:ReactNative(18959): _next@1:595681
```

### 113 audit 8 min
```
12-05 20:45:51.673 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":9185.1,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-31","actionMs":160.9,"preActionWaitMs":1.2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"val…
12-05 20:45:51.675 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:45:51.675 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:45:51.675 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:45:51.675 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:45:51.675 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:45:51.675 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:45:51.675 E/unknown:ReactNative(18959): _next@1:595681
```

### 114 audit 9 min
```
12-05 20:46:33.437 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":4162.1,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":11,"actionRevisionAfter":12,"renderRevisionBefore":"state-1","actionMs":77.7,"preActionWaitMs":2568.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFie…
12-05 20:46:33.439 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:46:33.439 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:46:33.439 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:46:33.439 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:46:33.439 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:46:33.439 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:46:33.439 E/unknown:ReactNative(18959): _next@1:595681
```

### 115 audit 10 min
```
12-05 20:47:57.137 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1299.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"action…
12-05 20:47:57.139 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:47:57.139 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:47:57.139 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:47:57.139 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:47:57.139 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:47:57.139 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:47:57.139 E/unknown:ReactNative(18959): _next@1:595681
```

### 116 audit 11 min
```
12-05 20:49:36.980 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":2093.4,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":112.4,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetour…
12-05 20:49:36.986 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:49:36.986 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:49:36.986 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:49:36.986 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:49:36.986 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:49:36.986 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:49:36.986 E/unknown:ReactNative(18959): _next@1:595681
```

### 117 audit 12 min
```
12-05 20:50:00.843 E/ReactNativeJS(18959): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxavkcww-b2fc47368d1bc4ab","check":{"id":"deep-repeat.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (repeat)","kind":"journey","status":"fail","durationMs":217.9,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":f…
12-05 20:50:00.845 E/unknown:ReactNative(18959): ?anon_0_@1:3794246
12-05 20:50:00.845 E/unknown:ReactNative(18959): ?anon_0_@1:3800146
12-05 20:50:00.845 E/unknown:ReactNative(18959): SyntheticError@1:163828
12-05 20:50:00.845 E/unknown:ReactNative(18959): Wrapper@1:164343
12-05 20:50:00.845 E/unknown:ReactNative(18959): _callSuper@1:149216
12-05 20:50:00.845 E/unknown:ReactNative(18959): _construct@1:164691
12-05 20:50:00.845 E/unknown:ReactNative(18959): _next@1:595681
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 7 / 81 | 7 / 621 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 335, bank response unavailable 2
CDR values within rate type and published term: value present 4620, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

