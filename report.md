# App explorer: 1.0.498 (554)

**Real-use session FAIL vs 1.0.497: 6 broken, 12 friction, 42 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "inspect term deposit quote" failed: UI assertion failed: missing [{"id":"selected-offer-rate"}], still visible []
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Broken: "leave savings profile" failed: UI assertion failed: missing [{"label":"Home loans","selected":true}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll product sources"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 6.3 s after "start filter rollback"
- Friction: No reaction for at least 5.5 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "select second comparison rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: Dropped frames 53% to 74% on "open app"
- Slower: "open app" content 57.3 s to 113.2 s
- Slower: "open app" reaction from 57.3 s to 113.2 s
- Slower: Dropped frames 61% to 77% on "scroll rates 1"
- Slower: Dropped frames 41% to 67% on "scroll rates 2"
- Slower: "scroll rates back" reaction from 2.7 s to at least 5.2 s
- Slower: Dropped frames 47% to 71% on "scroll product"
- Slower: Dropped frames 30% to 77% on "expand product facts"
- Slower: Dropped frames 31% to 67% on "scroll product fees"
- Slower: Dropped frames 36% to 61% on "scroll product eligibility"
- Slower: Dropped frames 45% to 73% on "expand eligibility"
- Slower: Dropped frames 40% to 70% on "expand constraints"
- Slower: Dropped frames 48% to 85% on "scroll product sources"
- Slower: Dropped frames 30% to 75% on "back to rates"
- Slower: Dropped frames 69% to 86% on "open lenders"
- Slower: Dropped frames 43% to 73% on "switch to savings and see a priced account"
- Slower: "switch to savings and see a priced account" content 3.6 s to 5.4 s
- Slower: Dropped frames 51% to 69% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 34% to 61% on "switch to home loans"
- Slower: Dropped frames 36% to 60% on "open market"
- Slower: Dropped frames 34% to 60% on "open bank response"
- Slower: Dropped frames 29% to 58% on "back from bank response"
- Slower: Dropped frames 33% to 54% on "open rba"
- Slower: Dropped frames 31% to 65% on "scroll rba"
- Slower: Dropped frames 36% to 66% on "scroll market"
- Slower: Dropped frames 41% to 65% on "open saved"
- Slower: Dropped frames 33% to 57% on "return to rates"
- Slower: Dropped frames 38% to 67% on "verify Income Plus rate history"
- Slower: Dropped frames 36% to 83% on "start category switch"
- Slower: Dropped frames 36% to 57% on "open term deposits"
- Slower: Dropped frames 42% to 70% on "verify term deposit rates"
- Slower: "inspect term deposit quote" reaction from 2.6 s to at least 4.5 s
- Slower: "start search from rates" content 0.0 s to 3.0 s
- Slower: Dropped frames 32% to 50% on "open savings search"
- Slower: Dropped frames 65% to 85% on "return from savings search"
- Slower: Dropped frames 75% to 91% on "start filter rollback"
- Slower: Dropped frames 32% to 71% on "open savings profile"
- Slower: Dropped frames 74% to 90% on "choose ongoing savings"
- Slower: Dropped frames 56% to 80% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 5.2 s to 9.2 s
- Slower: Dropped frames 60% to 78% on "restore audit profile"
- Slower: Dropped frames 42% to 64% on "clear audit requirements"

**Initial Rates readiness:** no complete boot trace captured

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 3 passed, 1 failed, 2 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 3 passed, 1 failed, 2 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 2 passed, 1 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 128 steps | crashes 0 | step failures 5 | settle timeouts 0 | steps with JS/native errors 13
Baseline 1.0.497
**Audit live: outcome failed | 922 s | audit log 863697 bytes (audit-log.txt) https://paste.c-net.org/3d04e12d-e9a8-90cb-057c-142015889219 | debug log 5652189 bytes read from host https://paste.c-net.org/6b8d15d3-b09c-9a53-2e67-c723e6d75365**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 103515 | +50836 | 2069/2805 | 89 | 508 | 2 UI dump failures; 5 errors; start 3650ms; boot js-start 88314, layout-mounted 89151, cache-read 89319, hydrated 89611, splash-hide 89611, manifest 91790, resolved 92577, load-failed 99074 |
| 2 | scroll rates 1 | 6118 | +5316 | 27/35 | 93 | 615 |  |
| 3 | scroll rates 2 | 859 | +71 | 34/51 | 77 | 494 |  |
| 4 | scroll rates back | 699 | +4 |  |  | 585 |  |
| 5 | open product | 55 | +21 | 17/27 | 93 | 592 |  |
| 6 | scroll product | 723 | -32 | 15/21 | 69 | 575 |  |
| 7 | expand visible fees | 17 | -4393 |  |  | 580 |  |
| 8 | expand product facts | 2610 | +2579 | 53/69 | 85 | 647 | 3 errors |
| 9 | scroll product fees | 834 | +104 | 32/48 | 73 | 677 |  |
| 10 | scroll product eligibility | 782 | -12 | 27/44 | 85 | 675 |  |
| 11 | expand eligibility | 15 | +2 | 206/284 | 77 | 654 |  |
| 12 | expand constraints | 16 | +5 | 210/298 | 77 | 651 |  |
| 13 | scroll product sources | 748 | -4 | 28/33 | 73 | 647 |  |
| 14 | back to rates | 77 | +40 | 15/20 | 101 | 654 |  |
| 15 | open lenders | 42 | +11 | 19/22 | 250 | 651 |  |
| 16 | scroll lenders | 793 | -25 | 19/21 | 125 | 649 |  |
| 17 | back from lenders | 44 | +12 | 5/7 | 121 | 653 |  |
| 18 | switch to savings and see a priced account | 47 | +18 | 79/108 | 81 | 665 |  |
| 19 | switch to term deposits and see a priced offer | 47 | +14 | 82/118 | 81 | 671 |  |
| 20 | switch to home loans | 54 | +22 | 17/28 | 65 | 687 |  |
| 21 | open filters | 48 | +18 | 22/27 | 150 | 683 |  |
| 22 | close filters | 40 | +4 | 7/9 | 97 | 683 |  |
| 23 | open market | 50 | +19 | 18/30 | 69 | 690 |  |
| 24 | open bank response | 53 | +22 | 24/40 | 81 | 700 |  |
| 25 | back from bank response | 45 | +10 | 14/24 | 61 | 696 |  |
| 26 | open rba | 2430 | +115 | 14/26 | 65 | 718 |  |
| 27 | scroll rba | 809 | +80 | 34/52 | 73 | 711 |  |
| 28 | back from rba | 47 | +11 | 8/19 | 48 | 711 |  |
| 29 | scroll market | 779 | +64 | 35/53 | 73 | 709 |  |
| 30 | open saved | 44 | +12 | 17/26 | 81 | 713 |  |
| 31 | return to rates | 49 | +20 | 23/40 | 69 | 719 |  |
| 32 | verify Income Plus rate history | 50 | -9 | 16/24 | 73 | 732 |  |
| 33 | start category switch | 51 | +12 | 19/23 | 81 | 749 |  |
| 34 | open term deposits | 82 | +43 | 17/30 | 61 | 760 |  |
| 35 | verify term deposit rates | 760 | -17 | 35/50 | 81 | 771 |  |
| 36 | inspect term deposit quote | 39 | +6 |  |  | 764 | UI assertion failed: missing [{"id":"selected-offer-rate"}], still visible [] |
| 37 | start search from rates | 51 | +15 | 1/2 | 16 | 786 |  |
| 38 | open savings search | 47 | +15 | 14/28 | 65 | 789 |  |
| 39 | inspect savings quote | 43 | +8 | 14/29 | 81 | 773 |  |
| 40 | return from savings quote | 47 | +17 | 13/23 | 65 | 724 |  |
| 41 | search Macquarie | 2258 | +159 | 76/83 | 150 | 747 |  |
| 42 | verify Macquarie result | 16 | +4 | 13/16 | 16 | 728 |  |
| 43 | clear query and restore results | 66 | +35 | 38/46 | 150 | 742 |  |
| 44 | return from savings search | 46 | +15 | 34/40 | 89 | 751 |  |
| 45 | start filter rollback | 57 | +24 | 20/22 | 16 | 753 |  |
| 46 | open mortgage filter draft | 48 | -7 | 26/29 | 150 | 748 |  |
| 47 | select fixed in draft | 40 | +13 | 10/13 | 93 | 746 |  |
| 48 | discard unsaved filter draft | 39 | +6 | 12/13 | 113 | 748 |  |
| 49 | verify fixed was not applied | 37 | +1 | 23/26 | 125 | 752 |  |
| 50 | close verified filter draft | 42 | +13 | 11/13 | 150 | 750 |  |
| 51 | start save from rates | 45 | +5 | 17/20 | 32 | 769 | 1 errors |
| 52 | open unsaved rate | 40 | +11 | 4/4 | 129 | 747 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 53 | start compare from rates | 51 | +1 | 1/2 | 16 | 766 | 1 errors |
| 54 | enter selection mode | 47 | +16 | 8/13 | 65 | 760 |  |
| 55 | select first comparison rate | 39 | +12 | 12/14 | 65 | 753 |  |
| 56 | select second comparison rate | 14 | +4 |  |  | 755 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 57 | open savings profile | 53 | +18 | 17/24 | 73 | 768 |  |
| 58 | open savings features | 56 | +29 | 19/19 | 250 | 755 |  |
| 59 | require Card access | 42 | +16 | 14/14 | 81 | 775 |  |
| 60 | require PayID | 41 | +12 |  |  | 778 |  |
| 61 | require Unlimited transactions | 91 | +55 | 23/29 | 97 | 768 |  |
| 62 | require Bill payment | 50 | +13 |  |  | 782 |  |
| 63 | save four savings features | 57 | +19 | 24/29 | 133 | 775 |  |
| 64 | open savings rate kinds | 39 | -1 |  |  | 792 |  |
| 65 | choose ongoing savings | 53 | +14 | 43/48 | 150 | 796 |  |
| 66 | reconcile saved savings matches | 4512 | +4464 | 33/41 | 85 | 777 |  |
| 67 | narrow saved accounts to an empty search | 5205 | +964 | 128/154 | 150 | 782 | UI assertion failed: missing ["No matching products"], still visible [] |
| 68 | restore audit profile | 119 | +29 | 43/55 | 61 | 793 |  |
| 69 | clear audit requirements | 36 | -6 | 42/66 | 69 | 770 |  |
| 70 | leave savings profile | 49 | -1 |  |  | 768 | UI assertion failed: missing [{"label":"Home loans","selected":true}], still visible [] |
| 71 | cold start | 15691 | +1806 | 34/44 | 150 | 336 | 5 errors; start 5973ms; boot js-start 1026399, layout-mounted 1026676, hydrated 1026822, cache-read 1028099, core-ready 1028931, rows-prepared 1029107, search-index-idle 1029107, detail-filters-idle 1029107, leading-requested 1029107, last-pricing 1029107, splash-hide 1029108, manifest 1031275, leading-scoped 1031898, leading-page 1031898, resolved 1032597, pricing-ready 1033758, last-rows 1033758, rates-ready 1034385, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3235, filter-runs 2, filter-rows 36482, filter-yields 16, filter-ms 457, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 76 |
| 72 | /browse | 46 | 0 | 3/4 | 65 | 361 |  |
| 73 | /watchlist | 63 | +24 | 7/7 | 48 | 416 |  |
| 74 | /market | 56 | -2223 |  |  | 419 |  |
| 75 | /tools | 49 | -4301 |  |  | 422 |  |
| 76 | /trends | 60 | +22 | 29/43 | 101 | 465 |  |
| 77 | /search | 47 | -4 |  |  | 454 |  |
| 78 | /banks | 106 | +64 | 45/63 | 105 | 484 |  |
| 79 | /bank-rates | 45 | +12 | 24/29 | 77 | 478 |  |
| 80 | /categories | 51 | +15 | 39/47 | 89 | 499 |  |
| 81 | /catalogue | 48 | +16 | 34/44 | 109 | 486 |  |
| 82 | /compare | 2559 | +2525 | 11/15 | 129 | 503 |  |
| 83 | /matches | 3082 | +3049 | 38/50 | 93 | 498 |  |
| 84 | /calculator | 47 | +1 | 15/22 | 73 | 491 |  |
| 85 | /projections | 44 | +6 | 25/34 | 97 | 505 |  |
| 86 | /profile | 43 | +2 | 20/25 | 69 | 504 |  |
| 87 | /research | 47 | +9 | 19/27 | 85 | 525 |  |
| 88 | /rba | 41 | +3 | 16/24 | 81 | 517 |  |
| 89 | /rba-response | 43 | +4 | 24/37 | 69 | 523 |  |
| 90 | /settings | 50 | +10 | 29/44 | 65 | 527 |  |
| 91 | /about | 52 | +14 | 16/23 | 77 | 536 |  |
| 92 | /terms | 46 | +4 | 16/25 | 73 | 534 |  |
| 93 | /privacy | 39 | 0 | 2/2 | 19 | 564 |  |
| 94 | /third-party-notices | 53 | +15 | 20/25 | 77 | 541 |  |
| 95 | /node | 44 | +5 | 37/48 | 101 | 563 |  |
| 96 | /passthrough | 43 | +10 | 38/47 | 101 | 550 |  |
| 97 | /calculation-receipt | 47 | +9 | 16/24 | 77 | 573 |  |
| 98 | /rate-receipt | 49 | +10 | 6/9 | 81 | 572 |  |
| 99 | warm resume | 623 | +10 | 7/7 | 150 | 576 |  |
| 100 | cold relaunch | 14067 | +813 | 35/40 | 300 | 353 | 3 errors; start 4325ms; boot js-start 1286611, layout-mounted 1286801, hydrated 1286928, cache-read 1288206, core-ready 1289095, rows-prepared 1289240, search-index-idle 1289240, detail-filters-idle 1289240, leading-requested 1289240, last-pricing 1289240, splash-hide 1289242, manifest 1291502, leading-scoped 1292224, leading-page 1292224, resolved 1292290, pricing-ready 1293869, last-rows 1293869, rates-ready 1294250, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2209, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 234, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 50 |
| 101 | about | 53 | +15 | 15/22 | 150 | 387 |  |
| 102 | audit screen | 40 | +12 | 113/205 | 65 | 416 |  |
| 103 | audit 0 min | 0 | 0 | 31/35 | 77 | 657 |  |
| 104 | audit 2 min | 0 | 0 | 1309/1473 | 113 | 818 | 80 errors |
| 105 | audit 4 min | 0 | 0 | 876/984 | 113 | 944 | 80 errors |
| 106 | audit 5 min | 0 |  | 680/760 | 109 | 986 | 80 errors |
| 107 | audit 7 min | 0 | 0 | 807/898 | 117 | 1021 | 80 errors |
| 108 | audit 9 min | 0 |  | 820/934 | 113 | 1016 | 80 errors |
| 109 | audit 10 min | 0 | 0 | 697/794 | 105 | 1074 | 80 errors |
| 110 | audit 12 min | 0 | 0 | 589/671 | 117 | 1088 | 80 errors |
| 111 | audit 14 min | 0 |  | 204/242 | 46 | 1120 |  |
| 112 | audit 15 min | 0 |  | 20/30 | 77 | 1107 |  |
| 113 | audit finished | 0 | 0 | 111/190 | 69 | 1167 |  |
| 114 | audit result 1 | 0 | 0 |  |  | 1147 |  |
| 115 | audit result 2 | 0 | 0 |  |  | 1146 |  |
| 116 | audit result 3 | 0 | 0 |  |  | 1149 |  |
| 117 | audit result 4 | 0 | 0 |  |  | 1147 |  |
| 118 | audit result 5 | 0 | 0 |  |  | 1150 |  |
| 119 | audit result 6 | 0 | 0 |  |  | 1148 |  |
| 120 | audit result 7 | 0 | 0 |  |  | 1148 |  |
| 121 | audit result 8 | 0 | 0 |  |  | 1150 |  |
| 122 | audit result 9 | 0 | 0 |  |  | 1148 |  |
| 123 | audit result 10 | 0 | 0 |  |  | 1152 |  |
| 124 | audit result 11 | 0 | 0 |  |  | 1150 |  |
| 125 | audit result 12 | 0 | 0 |  |  | 1152 |  |
| 126 | about for debug log | 55 | -7 | 29/40 | 77 | 998 |  |
| 127 | debug log screen | 17 | 0 | 112/215 | 65 | 1003 |  |
| 128 | debug log uploaded | 0 | 0 | 25/30 | 117 | 1100 |  |

## Errors

### 1 open app
```
12-05 19:34:21.157 E/australianrates( 4980): Not starting debugger since process cannot load the jdwp agent.
12-05 19:34:25.664 W/ReactNativeJS( 4980): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 19:34:29.108 E/unknown:SurfaceMountingManager( 4980): Stopping surface [1]
12-05 19:34:29.110 E/unknown:IntBufferBatchMountItem( 4980): Skipping batch of MountItems; was stopped [1].
12-05 19:34:29.114 E/unknown:SurfaceMountingManager( 4980): Surface [1] was stopped on SurfaceMountingManager.
```

### 8 expand product facts
```
12-05 19:37:45.216 W/ReactNativeJS( 4980): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 19:37:45.680 W/ReactNativeJS( 4980): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 19:37:47.073 W/ReactNativeJS( 4980): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 51 start save from rates
```
12-05 19:45:59.343 E/FrameTracker( 4980): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start compare from rates
```
12-05 19:46:11.558 E/FrameTracker( 4980): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 cold start
```
12-05 19:49:59.397 E/australianrates(16253): Not starting debugger since process cannot load the jdwp agent.
12-05 19:50:04.936 W/ReactNativeJS(16253): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 19:50:05.047 E/SurfaceSyncGroup(16253): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 19:50:05.063 E/SurfaceSyncGroup(16253): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 19:50:06.393 W/ReactNativeJS(16253): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 100 cold relaunch
```
12-05 19:54:21.084 E/australianrates(19542): Not starting debugger since process cannot load the jdwp agent.
12-05 19:54:25.152 E/SurfaceSyncGroup(19542): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 19:54:25.158 E/SurfaceSyncGroup(19542): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 104 audit 2 min
```
12-05 19:55:37.875 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9251.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":334.1,"liveStage:revision:verified:ms":82.3,"liveStage:Core asset:downloaded:ms":427.4,"liveStage:Core asset:hash-verified:ms":3.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":159.1,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":230.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":642.3,"liveStage:Details asset:downloaded:ms":1408.6,"liveStage:Details asset:hash-verified:ms":18.8,"liveStage:Details asset:native-inflated-an…
12-05 19:55:37.877 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 19:55:37.877 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 19:55:37.877 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 19:55:37.877 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 19:55:37.877 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 19:55:37.877 E/unknown:ReactNative(19542): _construct@1:164627
12-05 19:55:37.877 E/unknown:ReactNative(19542): _next@1:595617
```

### 105 audit 4 min
```
12-05 19:58:13.618 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10296.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-13","actionMs":128.9,"preActionWaitMs":0.9,"preActionQuietWindowReused":tru…
12-05 19:58:13.619 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 19:58:13.619 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 19:58:13.619 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 19:58:13.619 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 19:58:13.619 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 19:58:13.619 E/unknown:ReactNative(19542): _construct@1:164627
12-05 19:58:13.619 E/unknown:ReactNative(19542): _next@1:595617
```

### 106 audit 5 min
```
12-05 20:00:00.537 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1169,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":366.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":109.9,"forwardWorkMs":109.9,"navigationCommitMs":0,"firstReadyFrameMs":109.9,"firstReady…
12-05 20:00:00.545 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 20:00:00.545 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 20:00:00.545 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 20:00:00.545 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 20:00:00.545 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 20:00:00.545 E/unknown:ReactNative(19542): _construct@1:164627
12-05 20:00:00.545 E/unknown:ReactNative(19542): _next@1:595617
```

### 107 audit 7 min
```
12-05 20:01:39.436 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-first-pass.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (first-pass)","kind":"journey","status":"fail","durationMs":1022.8,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"cold","passId":"first-pass","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":336,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":21.4,"forwardWorkMs":21.4,"navigationCommitMs":0,"firstReadyFrameMs":21.4,"firstReadyFrameObserved":true,"readi…
12-05 20:01:39.438 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 20:01:39.438 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 20:01:39.438 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 20:01:39.438 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 20:01:39.438 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 20:01:39.438 E/unknown:ReactNative(19542): _construct@1:164627
12-05 20:01:39.438 E/unknown:ReactNative(19542): _next@1:595617
```

### 108 audit 9 min
```
12-05 20:03:06.238 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10050.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-13","actionMs":119.5,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preAction…
12-05 20:03:06.239 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 20:03:06.239 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 20:03:06.239 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 20:03:06.239 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 20:03:06.239 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 20:03:06.239 E/unknown:ReactNative(19542): _construct@1:164627
12-05 20:03:06.239 E/unknown:ReactNative(19542): _next@1:595617
```

### 109 audit 10 min
```
12-05 20:04:46.588 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1350,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Westpac%7CTDBusTermDeposit%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-…
12-05 20:04:46.589 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 20:04:46.589 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 20:04:46.589 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 20:04:46.589 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 20:04:46.589 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 20:04:46.589 E/unknown:ReactNative(19542): _construct@1:164627
12-05 20:04:46.589 E/unknown:ReactNative(19542): _next@1:595617
```

### 110 audit 12 min
```
12-05 20:06:25.670 E/ReactNativeJS(19542): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxau10k1-7439612ac5e08819","check":{"id":"deep-repeat.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (repeat)","kind":"journey","status":"fail","durationMs":942.7,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"warm","passId":"repeat","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":254.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":21.4,"forwardWorkMs":21.4,"navigationCommitMs":0,"firstReadyFrameMs":21.4,"firstReadyFrameObserved":true,"readinessMs":21.…
12-05 20:06:25.671 E/unknown:ReactNative(19542): ?anon_0_@1:3787974
12-05 20:06:25.671 E/unknown:ReactNative(19542): ?anon_0_@1:3793874
12-05 20:06:25.671 E/unknown:ReactNative(19542): SyntheticError@1:163764
12-05 20:06:25.671 E/unknown:ReactNative(19542): Wrapper@1:164279
12-05 20:06:25.671 E/unknown:ReactNative(19542): _callSuper@1:149152
12-05 20:06:25.671 E/unknown:ReactNative(19542): _construct@1:164627
12-05 20:06:25.671 E/unknown:ReactNative(19542): _next@1:595617
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 7 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 41
List-to-detail quotes: Mortgage matched, Savings matched, TD unverified
Historical changes: selected tier core delta matches 7, history unavailable 1
Direct bank CDR product checks: read 333
CDR values within rate type and published term: value present 4723, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- restore home loans: Checkpoint missing

