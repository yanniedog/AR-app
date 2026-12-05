# App explorer: 1.0.478 (534)

**Real-use session FAIL vs 1.0.477: 1 broken, 7 friction, 4 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.3 s after "start filter rollback"
- Friction: No reaction for at least 4.3 s after "start save from rates"
- Friction: No reaction for at least 4.3 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "open product from saved rates" content 0.0 s to 3.6 s
- Slower: "remove saved rate" content 2.4 s to 5.1 s
- Slower: "require PayID" content 0.0 s to 7.4 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 22.9 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 137 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 16
Baseline 1.0.477
**Audit live: outcome failed | 774 s | audit log 862329 bytes (audit-log.txt) https://paste.c-net.org/e82d3f2f-c9aa-7c77-2785-569acfba097c | debug log 5691837 bytes read from host https://paste.c-net.org/75100c21-9237-8314-7d1e-f344cdb327fb**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 23764 | +20715 | 315/601 | 69 | 576 | 1 errors; start 2596ms; boot js-start 565830, layout-mounted 566375, cache-read 566509, hydrated 566766, splash-hide 567009, manifest 568286, resolved 568652, core-fetched 572338, core-saved 572919, pricing-wait-suitability 573106, search-index-idle 573106, details-start 573317, details-fetched 578796, rows-prepared 581910, detail-filters-idle 581910, leading-requested 581910, last-pricing 581910, suitability-built 582402, post-refresh-wait 582925, leading-scoped 584037, leading-page 584037, pricing-ready 588568, last-rows 588568, rates-ready 588747, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 141, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6290, filter-runs 2, filter-rows 37686, filter-yields 6, filter-ms 119, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 16 |
| 2 | scroll rates 1 | 771 | +62 | 27/56 | 69 | 710 |  |
| 3 | scroll rates 2 | 784 | -9 | 21/45 | 65 | 550 |  |
| 4 | scroll rates back | 682 | -19 |  |  | 537 |  |
| 5 | open product | 30 | -10 | 22/50 | 73 | 634 |  |
| 6 | scroll product | 808 | +36 | 31/77 | 48 | 666 |  |
| 7 | expand visible fees | 26 | -4472 | 6/17 | 42 | 654 |  |
| 8 | expand product facts | 34 | -2 | 66/174 | 65 | 639 |  |
| 9 | scroll product fees | 779 | -9 | 22/65 | 65 | 688 |  |
| 10 | scroll product eligibility | 746 | -33 | 20/65 | 61 | 687 |  |
| 11 | expand eligibility | 10 | -4 | 183/340 | 69 | 650 |  |
| 12 | expand constraints | 28 | -11 | 7/17 | 38 | 644 |  |
| 13 | scroll product sources | 767 | 0 | 21/39 | 73 | 648 |  |
| 14 | back to rates | 37 | -1 | 11/27 | 53 | 642 |  |
| 15 | open lenders | 28 | -19 | 22/27 | 125 | 648 |  |
| 16 | scroll lenders | 839 | -78 | 20/25 | 109 | 643 |  |
| 17 | back from lenders | 32 | -4 | 10/12 | 81 | 647 |  |
| 18 | switch to savings and see a priced account | 32 | -10 | 31/54 | 69 | 656 |  |
| 19 | switch to term deposits and see a priced offer | 31 | -24 | 29/54 | 65 | 664 |  |
| 20 | switch to home loans | 33 | -10 | 13/33 | 44 | 679 |  |
| 21 | open filters | 30 | -8 | 22/28 | 121 | 673 |  |
| 22 | close filters | 31 | -8 | 6/7 | 65 | 672 |  |
| 23 | open market | 34 | -7 | 15/31 | 53 | 674 |  |
| 24 | open rba | 2476 | -185 | 48/78 | 61 | 689 |  |
| 25 | scroll rba | 722 | -50 | 27/56 | 65 | 683 |  |
| 26 | back from rba | 37 | -3 | 9/22 | 48 | 683 |  |
| 27 | scroll market | 758 | +44 | 22/51 | 65 | 683 |  |
| 28 | open saved | 38 | +4 | 8/18 | 53 | 685 |  |
| 29 | return to rates | 30 | -9 | 12/31 | 53 | 688 |  |
| 30 | verify Income Plus rate history | 52 | -6 | 29/58 | 65 | 709 |  |
| 31 | start category switch | 32 | -8 | 13/26 | 65 | 709 |  |
| 32 | open term deposits | 34 | -7 | 11/32 | 46 | 720 |  |
| 33 | verify term deposit rates | 732 | -32 | 25/64 | 57 | 721 |  |
| 34 | inspect term deposit quote | 31 | -7 | 31/66 | 69 | 737 |  |
| 35 | return from term deposit quote | 43 | -175 | 16/24 | 69 | 739 |  |
| 36 | restore home loans | 35 | -5 | 14/30 | 53 | 761 |  |
| 37 | start search from rates | 49 | -1 |  |  | 758 |  |
| 38 | open savings search | 27 | -8 | 13/33 | 48 | 779 |  |
| 39 | inspect savings quote | 30 | -13 | 26/70 | 65 | 793 |  |
| 40 | return from savings quote | 38 | -136 | 10/25 | 44 | 792 |  |
| 41 | search Macquarie | 2269 | +11 | 69/77 | 133 | 832 |  |
| 42 | verify Macquarie result | 12 | -5 | 11/15 | 16 | 819 | 1 errors |
| 43 | clear query and restore results | 28 | -11 | 29/37 | 105 | 832 |  |
| 44 | return from savings search | 33 | -4 | 31/41 | 69 | 759 |  |
| 45 | start filter rollback | 34 | -8 | 14/15 | 16 | 750 |  |
| 46 | open mortgage filter draft | 33 | -6 | 22/25 | 200 | 754 |  |
| 47 | select fixed in draft | 32 | -7 | 9/13 | 85 | 752 |  |
| 48 | discard unsaved filter draft | 30 | -10 | 10/12 | 105 | 753 |  |
| 49 | verify fixed was not applied | 29 | -8 | 21/27 | 250 | 756 |  |
| 50 | close verified filter draft | 27 | -10 | 11/14 | 93 | 755 | 1 errors |
| 51 | start save from rates | 34 | -24 | 12/15 | 16 | 754 |  |
| 52 | open unsaved rate | 32 | -19 | 55/97 | 69 | 800 | 2 errors |
| 53 | save a rate | 32 | -9 | 7/17 | 61 | 766 | 1 errors |
| 54 | leave saved product | 35 | -1 | 12/25 | 65 | 767 |  |
| 55 | restart with a saved rate | 12805 | +5575 | 158/283 | 73 | 393 | 1 errors; start 5141ms; boot js-start 1080919, layout-mounted 1081602, hydrated 1081603, cache-read 1083102, core-ready 1083590, rows-prepared 1083715, search-index-idle 1083715, detail-filters-idle 1083715, leading-requested 1083715, last-pricing 1083715, splash-hide 1083716, leading-scoped 1085545, leading-page 1085545, manifest 1085687, resolved 1086389, pricing-ready 1086874, last-rows 1086874, rates-ready 1087116, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2397, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 142, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 35 |
| 56 | verify saved rate after restart | 37 | -7 | 15/31 | 65 | 450 |  |
| 57 | open product from saved rates | 27 | -13 | 33/68 | 65 | 477 |  |
| 58 | remove saved rate | 2182 | +2138 | 5/18 | 34 | 478 |  |
| 59 | leave removed product | 33 | -2229 | 7/11 | 61 | 475 |  |
| 60 | follow browse rates recovery | 28 | -10 | 12/28 | 61 | 489 |  |
| 61 | start compare from rates | 49 | -2269 |  |  | 493 |  |
| 62 | enter selection mode | 27 | -9 | 6/12 | 81 | 495 |  |
| 63 | select first comparison rate | 47 | +7 | 6/14 | 48 | 493 |  |
| 64 | select second comparison rate | 31 | -6 | 9/15 | 48 | 495 |  |
| 65 | open two-rate comparison | 31 | -10 | 19/34 | 97 | 510 |  |
| 66 | return from two-rate comparison | 31 | -6 | 17/33 | 81 | 507 |  |
| 67 | open savings profile | 7667 | +7625 | 19/46 | 65 | 533 |  |
| 68 | open savings features | 28 | -14 | 20/24 | 200 | 513 |  |
| 69 | require Card access | 39 | +2 | 11/16 | 69 | 503 |  |
| 70 | require PayID | 4309 | +4266 | 11/15 | 65 | 555 |  |
| 71 | require Unlimited transactions | 39 |  |  |  | 550 |  |
| 72 | require Bill payment | 34 |  | 21/31 | 69 | 564 |  |
| 73 | save four savings features | 4297 |  | 11/15 | 117 | 566 |  |
| 74 | open savings rate kinds | 28 |  | 22/23 | 150 | 570 |  |
| 75 | choose ongoing savings | 26 |  | 24/29 | 85 | 585 |  |
| 76 | reconcile saved savings matches | 42 |  | 22/43 | 65 | 588 |  |
| 77 | narrow saved accounts to an empty search | 4693 |  | 86/105 | 125 | 581 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 68 | +23 | 45/62 | 48 | 580 | 1 errors |
| 79 | clear audit requirements | 27 | +14 | 29/69 | 69 | 585 |  |
| 80 | leave savings profile | 33 |  | 42/76 | 69 | 581 |  |
| 81 | cold start | 8258 | -682 | 27/41 | 81 | 384 | 1 errors; start 3163ms; boot js-start 1339880, layout-mounted 1340009, hydrated 1340069, cache-read 1340955, core-ready 1341429, rows-prepared 1341515, search-index-idle 1341515, detail-filters-idle 1341515, leading-requested 1341515, last-pricing 1341515, splash-hide 1341516, manifest 1342764, leading-scoped 1343131, leading-page 1343131, resolved 1343601, pricing-ready 1344411, last-rows 1344411, rates-ready 1344625, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1560, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 130, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 17 |
| 82 | /browse | 35 | -2278 | 2/2 | 19 | 389 |  |
| 83 | /watchlist | 39 | -8 |  |  | 460 |  |
| 84 | /market | 2179 | +2118 | 13/27 | 48 | 472 |  |
| 85 | /tools | 4334 | +4289 | 13/26 | 150 | 496 |  |
| 86 | /trends | 34 | -5160 | 23/41 | 73 | 498 |  |
| 87 | /search | 32 | -30 | 27/42 | 93 | 521 |  |
| 88 | /banks | 33 | -199 | 26/46 | 89 | 503 |  |
| 89 | /bank-rates | 32 | -10 | 17/32 | 65 | 517 |  |
| 90 | /categories | 31 | -17 | 27/58 | 69 | 528 |  |
| 91 | /catalogue | 43 | -12 | 29/51 | 81 | 534 |  |
| 92 | /compare | 34 | -30 | 13/19 | 89 | 561 |  |
| 93 | /matches | 31 | -15 | 28/51 | 69 | 541 |  |
| 94 | /calculator | 39 | -9 | 11/25 | 73 | 551 |  |
| 95 | /projections | 40 | -13 | 19/36 | 77 | 551 |  |
| 96 | /profile | 32 | -17 | 13/30 | 53 | 549 |  |
| 97 | /research | 35 | -15 | 18/36 | 57 | 581 |  |
| 98 | /rba | 34 | -10 | 16/29 | 46 | 582 |  |
| 99 | /rba-response | 35 | -16 | 14/34 | 61 | 585 |  |
| 100 | /settings | 34 | -9 | 17/45 | 57 | 619 |  |
| 101 | /about | 37 | -11 | 12/28 | 48 | 579 |  |
| 102 | /terms | 34 | -21 | 10/24 | 53 | 566 |  |
| 103 | /privacy | 44 | -5 | 2/2 | 32 | 568 |  |
| 104 | /third-party-notices | 34 | -8 | 14/28 | 65 | 586 |  |
| 105 | /node | 39 | -6 | 30/52 | 73 | 577 |  |
| 106 | /passthrough | 37 | -11 | 27/48 | 77 | 568 |  |
| 107 | /calculation-receipt | 32 | -11 | 12/29 | 57 | 560 |  |
| 108 | /rate-receipt | 38 | -5 | 7/11 | 65 | 554 |  |
| 109 | warm resume | 178 | -312 | 4/5 | 23 | 557 |  |
| 110 | cold relaunch | 8191 | -631 | 35/50 | 150 | 386 | 1 errors; start 2782ms; boot js-start 1578225, layout-mounted 1578362, hydrated 1578442, cache-read 1579260, core-ready 1579730, rows-prepared 1579817, search-index-idle 1579817, detail-filters-idle 1579817, leading-requested 1579817, last-pricing 1579817, splash-hide 1579818, manifest 1581064, leading-scoped 1581680, leading-page 1581680, resolved 1582152, pricing-ready 1582992, last-rows 1582992, rates-ready 1583210, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1948, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 137, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 14 |
| 111 | about | 44 | -6 | 12/25 | 97 | 394 |  |
| 112 | audit screen | 32 | -5 | 85/238 | 48 | 437 |  |
| 113 | audit 0 min | 0 | 0 | 26/35 | 77 | 714 | 19 errors |
| 114 | audit 2 min | 0 | 0 | 1358/1682 | 93 | 875 | 80 errors |
| 115 | audit 3 min | 0 | 0 | 506/678 | 89 | 902 | 80 errors |
| 116 | audit 5 min | 0 |  | 1146/1505 | 93 | 1018 | 80 errors |
| 117 | audit 7 min | 0 | 0 | 794/1008 | 89 | 1038 | 80 errors |
| 118 | audit 8 min | 0 |  | 622/814 | 89 | 1141 | 80 errors |
| 119 | audit 10 min | 0 | 0 | 453/564 | 93 | 1137 | 80 errors |
| 120 | audit 11 min | 0 | 0 | 119/154 | 32 | 1167 |  |
| 121 | audit 12 min | 0 |  | 82/118 | 46 | 1107 |  |
| 122 | audit finished | 0 | 0 | 85/206 | 57 | 1219 |  |
| 123 | audit result 1 | 0 | 0 |  |  | 1218 |  |
| 124 | audit result 2 | 0 | 0 |  |  | 1215 |  |
| 125 | audit result 3 | 0 | 0 |  |  | 1216 |  |
| 126 | audit result 4 | 0 | 0 |  |  | 1218 |  |
| 127 | audit result 5 | 0 | 0 |  |  | 1216 |  |
| 128 | audit result 6 | 0 | 0 |  |  | 1218 |  |
| 129 | audit result 7 | 0 | 0 |  |  | 1216 |  |
| 130 | audit result 8 | 0 | 0 |  |  | 1216 |  |
| 131 | audit result 9 | 0 | 0 |  |  | 1219 |  |
| 132 | audit result 10 | 0 | 0 |  |  | 1217 |  |
| 133 | audit result 11 | 0 | 0 |  |  | 1220 |  |
| 134 | audit result 12 | 0 | 0 |  |  | 1218 |  |
| 135 | about for debug log | 48 | -3251 | 12/28 | 48 | 1235 |  |
| 136 | debug log screen | 14 | -8 | 70/247 | 44 | 1235 |  |
| 137 | debug log uploaded | 0 | 0 | 27/33 | 73 | 1262 |  |

## Errors

### 1 open app
```
12-05 01:42:43.444 E/australianrates(13470): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 01:49:46.977 E/FrameTracker(13470): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 50 close verified filter draft
```
12-05 01:50:45.756 E/FrameTracker(13470): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 01:50:57.455 E/FrameTracker(13470): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 01:50:58.011 E/ImeBackDispatcher(13470): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 81267791
```

### 53 save a rate
```
12-05 01:51:08.615 E/FrameTracker(13470): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 01:51:18.105 E/australianrates(19954): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 01:54:53.951 E/FrameTracker(19954): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 01:55:37.610 E/australianrates(23295): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 01:59:36.443 E/australianrates(26536): Not starting debugger since process cannot load the jdwp agent.
```

### 113 audit 0 min
```
12-05 02:00:41.016 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5844.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":275.3,"liveStage:revision:verified:ms":49.8,"liveStage:Core asset:downloaded:ms":326.5,"liveStage:Core asset:hash-verified:ms":7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":118.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":136,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":414.3,"liveStage:Details asset:downloaded:ms":903.9,"liveStage:Details asset:hash-verified:ms":17.7,"liveStage:Details asset:native-inflated-and-text-de…
12-05 02:00:41.018 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:00:41.018 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:00:41.018 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:00:41.018 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:00:41.018 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:00:41.018 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:00:41.018 E/unknown:ReactNative(26536): _next@1:595361
```

### 114 audit 2 min
```
12-05 02:00:49.670 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"journey-rates-cold","label":"Rates (cold)","kind":"journey","status":"fail","durationMs":6790.7,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":6036.5,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":6036.5,"firstReadyFrameObserved":true,"firstReadyFrameMs":5798.09620800009,"backgroundSettleMs":506.9,"destinationReadinessMs":5798.1,"backgroundTasks":"Product details, Search index availability","backMs":31.7,"firstBackMs":31.7,"firstBackDestination":"/performance-audit","orig…
12-05 02:00:49.684 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:00:49.684 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:00:49.684 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:00:49.684 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:00:49.684 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:00:49.684 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:00:49.684 E/unknown:ReactNative(26536): _next@1:595361
```

### 115 audit 3 min
```
12-05 02:03:12.569 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"deep-first-pass.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":1860.9,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-05:1#Bank First|f552452d-7c34-4e49-b18f-85b72bac750f|TRANS_AND_SAVINGS_ACCOUNTS|Preschool Long Service and Sick Leave Provisions Account|1#Queensland Country Bank|7|TRANS_AND_SAVINGS_ACCOUNTS|Bonus Saver","actionMs":286.7,"preActionWaitMs":0.7…
12-05 02:03:12.572 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:03:12.572 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:03:12.572 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:03:12.572 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:03:12.572 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:03:12.572 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:03:12.572 E/unknown:ReactNative(26536): _next@1:595361
```

### 116 audit 5 min
```
12-05 02:04:10.496 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1071.4,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":316.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":94.4,"forwardWorkMs":94.4,"navigationCommitMs":0,"firstReadyFrameMs":94.4,"firstReadyF…
12-05 02:04:10.498 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:04:10.498 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:04:10.498 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:04:10.498 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:04:10.498 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:04:10.498 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:04:10.498 E/unknown:ReactNative(26536): _next@1:595361
```

### 117 audit 7 min
```
12-05 02:06:40.348 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":7297.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":75.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":6566.5,"forwardWorkMs":6566.5,"navigationCommitMs":451.5,"firstReadyFrameMs":6115,"firstRead…
12-05 02:06:40.349 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:06:40.349 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:06:40.349 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:06:40.349 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:06:40.349 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:06:40.349 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:06:40.349 E/unknown:ReactNative(26536): _next@1:595361
```

### 118 audit 8 min
```
12-05 02:08:36.846 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"deep-repeat.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (repeat)","kind":"journey","status":"fail","durationMs":1433.9,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"warm","passId":"repeat","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-05:Savings:race:All:2026-12-04","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":41.3,"preActionWaitMs":0.9,"preActionQuietWindowReused":false,"preActionQuietWin…
12-05 02:08:36.847 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:08:36.847 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:08:36.847 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:08:36.847 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:08:36.847 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:08:36.847 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:08:36.847 E/unknown:ReactNative(26536): _next@1:595361
```

### 119 audit 10 min
```
12-05 02:09:43.546 E/ReactNativeJS(26536): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9rmpzd-6edf88e4deb15a16","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":1350.5,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":59.2,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 02:09:43.547 E/unknown:ReactNative(26536): ?anon_0_@1:3763237
12-05 02:09:43.547 E/unknown:ReactNative(26536): ?anon_0_@1:3769137
12-05 02:09:43.547 E/unknown:ReactNative(26536): SyntheticError@1:163508
12-05 02:09:43.547 E/unknown:ReactNative(26536): Wrapper@1:164023
12-05 02:09:43.547 E/unknown:ReactNative(26536): _callSuper@1:148896
12-05 02:09:43.547 E/unknown:ReactNative(26536): _construct@1:164371
12-05 02:09:43.547 E/unknown:ReactNative(26536): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: none measured
Direct bank CDR product checks: register brand unresolved 56, read 285
CDR values within rate type and published term: value present 3923, unmatched scope 3, value absent 4, source unit unverified 2
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

