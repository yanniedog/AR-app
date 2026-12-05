# App explorer: 1.0.481 (537)

**Real-use session ATTENTION vs 1.0.480: 0 broken, 10 friction, 7 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll product fees"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand visible fees" content 0.0 s to 2.4 s
- Slower: "scroll product fees" reaction from 3.2 s to at least 5.4 s
- Slower: "start search from rates" reaction from 2.1 s to at least 4.6 s
- Slower: "start filter rollback" reaction from 2.1 s to at least 4.6 s
- Slower: "start save from rates" reaction from 2.2 s to at least 4.5 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 4.5 s
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 30.6 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 139 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 15
Baseline 1.0.480
**Audit live: outcome failed | 823 s | audit log 868105 bytes (audit-log.txt) https://paste.c-net.org/6157d204-5a16-75bb-839e-2bf2ca5f8ff7 | debug log 5697976 bytes read from host https://paste.c-net.org/a9e0fae6-a580-a90b-3584-d44199febf2f**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 31216 | +28194 | 440/713 | 77 | 576 | 1 errors; start 2782ms; boot js-start 619224, layout-mounted 619959, cache-read 620156, hydrated 620321, splash-hide 620321, manifest 621458, resolved 621983, core-fetched 626508, core-saved 627243, pricing-wait-suitability 627430, search-index-idle 627430, details-start 627629, details-fetched 635711, rows-prepared 640093, detail-filters-idle 640093, leading-requested 640093, last-pricing 640093, suitability-built 640707, post-refresh-wait 641415, leading-scoped 642808, leading-page 642808, pricing-ready 649527, last-rows 649527, rates-ready 649856, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 169, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8887, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 200, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 48 |
| 2 | scroll rates 1 | 755 | -2606 | 31/50 | 69 | 695 |  |
| 3 | scroll rates 2 | 3461 | +2582 | 29/53 | 69 | 532 |  |
| 4 | scroll rates back | 697 | +5 |  |  | 523 |  |
| 5 | open product | 47 | -24 | 35/56 | 97 | 627 |  |
| 6 | scroll product | 765 | +24 | 37/70 | 69 | 682 |  |
| 7 | expand visible fees | 43 | +14 | 9/14 | 61 | 654 |  |
| 8 | expand product facts | 14 | -29 | 212/372 | 73 | 682 |  |
| 9 | scroll product fees | 759 | -26 | 20/32 | 81 | 644 |  |
| 10 | scroll product eligibility | 767 | -36 | 24/33 | 77 | 653 |  |
| 11 | expand eligibility | 15 | 0 | 195/312 | 77 | 655 |  |
| 12 | expand constraints | 41 | +4 | 8/14 | 61 | 648 |  |
| 13 | scroll product sources | 841 | +47 | 24/33 | 89 | 651 |  |
| 14 | back to rates | 45 | -1 | 12/23 | 53 | 647 |  |
| 15 | open lenders | 39 | +2 | 19/20 | 150 | 651 |  |
| 16 | scroll lenders | 856 | -69 | 23/24 | 129 | 648 |  |
| 17 | back from lenders | 38 | 0 | 8/9 | 133 | 654 |  |
| 18 | switch to savings and see a priced account | 70 | +16 | 34/56 | 77 | 663 |  |
| 19 | switch to term deposits and see a priced offer | 56 | +12 | 44/67 | 73 | 672 |  |
| 20 | switch to home loans | 54 | +14 | 14/29 | 65 | 688 |  |
| 21 | open filters | 40 | -12 | 19/25 | 117 | 681 |  |
| 22 | close filters | 38 | +2 | 8/10 | 150 | 681 |  |
| 23 | open market | 38 | -1 | 16/34 | 57 | 683 |  |
| 24 | open rba | 2431 | -266 | 49/69 | 73 | 698 |  |
| 25 | scroll rba | 800 | +65 | 30/57 | 65 | 692 |  |
| 26 | back from rba | 44 | -5 | 8/21 | 46 | 692 |  |
| 27 | scroll market | 756 | -15 | 25/44 | 77 | 692 |  |
| 28 | open saved | 41 | +5 | 12/21 | 77 | 694 |  |
| 29 | return to rates | 42 | -2 | 18/32 | 61 | 697 |  |
| 30 | verify Income Plus rate history | 42 | -14 | 28/47 | 85 | 722 |  |
| 31 | start category switch | 55 | +3 | 15/25 | 73 | 718 |  |
| 32 | open term deposits | 50 | +9 | 15/28 | 89 | 728 |  |
| 33 | verify term deposit rates | 798 |  | 35/56 | 73 | 728 |  |
| 34 | inspect term deposit quote | 38 |  | 34/59 | 85 | 736 |  |
| 35 | return from term deposit quote | 40 |  | 13/24 | 61 | 737 |  |
| 36 | restore home loans | 38 |  | 14/28 | 61 | 749 |  |
| 37 | start search from rates | 55 | +7 |  |  | 746 |  |
| 38 | open savings search | 37 | -2 | 15/29 | 65 | 762 |  |
| 39 | inspect savings quote | 39 |  | 220/344 | 81 | 853 |  |
| 40 | return from savings quote | 205 |  | 45/81 | 69 | 787 |  |
| 41 | search Macquarie | 4319 |  | 64/74 | 117 | 820 |  |
| 42 | verify Macquarie result | 16 |  | 8/16 | 16 | 808 |  |
| 43 | clear query and restore results | 43 |  | 35/40 | 150 | 822 |  |
| 44 | return from savings search | 43 |  | 32/41 | 77 | 843 |  |
| 45 | start filter rollback | 58 | +9 | 13/16 | 32 | 823 |  |
| 46 | open mortgage filter draft | 56 | +11 | 25/28 | 150 | 762 |  |
| 47 | select fixed in draft | 45 |  | 10/11 | 97 | 759 |  |
| 48 | discard unsaved filter draft | 38 |  | 10/14 | 109 | 761 |  |
| 49 | verify fixed was not applied | 40 |  | 21/25 | 200 | 760 | 1 errors |
| 50 | close verified filter draft | 41 |  | 10/13 | 101 | 759 |  |
| 51 | start save from rates | 47 | +4 | 14/16 | 32 | 757 |  |
| 52 | open unsaved rate | 54 |  | 84/126 | 81 | 769 | 2 errors |
| 53 | save a rate | 37 |  | 8/17 | 65 | 768 | 1 errors |
| 54 | leave saved product | 42 |  | 13/23 | 69 | 769 |  |
| 55 | restart with a saved rate | 13544 |  | 159/243 | 81 | 346 | 1 errors; start 5503ms; boot js-start 1215549, layout-mounted 1215997, hydrated 1216364, cache-read 1217826, core-ready 1218421, rows-prepared 1218548, search-index-idle 1218548, detail-filters-idle 1218548, leading-requested 1218548, last-pricing 1218548, splash-hide 1218551, manifest 1220484, resolved 1220843, leading-scoped 1222040, leading-page 1222040, pricing-ready 1222655, last-rows 1222655, rates-ready 1225065, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 60, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3683, filter-runs 3, filter-rows 50434, filter-yields 10, filter-cancels 1, filter-ms 660, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 21 |
| 56 | verify saved rate after restart | 40 |  | 20/32 | 69 | 438 |  |
| 57 | open product from saved rates | 4433 |  | 40/63 | 81 | 464 |  |
| 58 | remove saved rate | 4553 |  | 9/16 | 61 | 469 |  |
| 59 | leave removed product | 39 |  | 6/11 | 69 | 457 |  |
| 60 | follow browse rates recovery | 41 |  | 17/28 | 101 | 491 |  |
| 61 | start compare from rates | 51 | -14 |  |  | 486 |  |
| 62 | enter selection mode | 41 |  | 6/15 | 53 | 482 |  |
| 63 | select first comparison rate | 39 |  | 8/15 | 57 | 479 |  |
| 64 | select second comparison rate | 40 |  | 10/14 | 53 | 481 |  |
| 65 | open two-rate comparison | 43 |  | 19/30 | 150 | 497 |  |
| 66 | return from two-rate comparison | 41 |  | 19/29 | 85 | 492 |  |
| 67 | open savings profile | 43 | -88 | 15/30 | 69 | 491 |  |
| 68 | open savings features | 40 | -1 | 21/24 | 300 | 490 |  |
| 69 | require Card access | 36 | -2 | 12/15 | 85 | 527 |  |
| 70 | require PayID | 39 | -12 |  |  | 523 |  |
| 71 | require Unlimited transactions | 34 |  | 26/30 | 85 | 536 |  |
| 72 | require Bill payment | 40 |  |  |  | 532 |  |
| 73 | save four savings features | 38 |  | 26/30 | 81 | 565 |  |
| 74 | open savings rate kinds | 38 |  |  |  | 553 |  |
| 75 | choose ongoing savings | 39 |  | 37/44 | 150 | 572 |  |
| 76 | reconcile saved savings matches | 2315 |  | 29/51 | 73 | 570 |  |
| 77 | narrow saved accounts to an empty search | 4265 |  | 103/123 | 129 | 573 |  |
| 78 | reset empty savings view | 38 |  | 56/92 | 77 | 577 | 1 errors |
| 79 | open a priced matching account | 87 |  | 22/47 | 77 | 592 |  |
| 80 | restore audit profile | 51 | +3 | 18/32 | 65 | 575 |  |
| 81 | clear audit requirements | 43 | +28 | 36/59 | 73 | 593 |  |
| 82 | leave savings profile | 58 |  |  |  | 577 |  |
| 83 | cold start | 14765 | +5962 | 37/46 | 101 | 376 | 1 errors; start 4644ms; boot js-start 1488342, layout-mounted 1488569, hydrated 1488775, cache-read 1490413, core-ready 1491274, rows-prepared 1491466, search-index-idle 1491466, detail-filters-idle 1491466, leading-requested 1491466, last-pricing 1491466, splash-hide 1491470, manifest 1493775, leading-scoped 1494467, leading-page 1494467, resolved 1495030, pricing-ready 1497114, last-rows 1497114, rates-ready 1497523, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2976, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 233, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 73 |
| 84 | /browse | 47 | -3 | 2/2 | 32 | 376 |  |
| 85 | /watchlist | 59 | +20 | 2/2 | 48 | 397 |  |
| 86 | /market | 49 | -2191 |  |  | 446 |  |
| 87 | /tools | 4545 | +4496 | 16/25 | 89 | 452 |  |
| 88 | /trends | 47 | +7 | 19/32 | 73 | 470 |  |
| 89 | /search | 4501 | +4437 | 26/37 | 101 | 490 |  |
| 90 | /banks | 51 | +7 | 32/45 | 97 | 525 |  |
| 91 | /bank-rates | 46 | -2 | 14/28 | 69 | 509 |  |
| 92 | /categories | 46 | +6 | 28/42 | 113 | 512 |  |
| 93 | /catalogue | 51 | +9 | 30/42 | 97 | 518 |  |
| 94 | /compare | 39 | -6 | 11/14 | 150 | 544 |  |
| 95 | /matches | 39 | -13 | 27/39 | 93 | 536 |  |
| 96 | /calculator | 43 | -7 | 11/22 | 57 | 524 |  |
| 97 | /projections | 42 | -1 | 22/37 | 85 | 525 |  |
| 98 | /profile | 42 | -13 | 14/25 | 57 | 525 |  |
| 99 | /research | 45 | -4 | 17/28 | 65 | 532 |  |
| 100 | /rba | 57 | +12 | 15/24 | 117 | 546 |  |
| 101 | /rba-response | 45 | -10 | 18/33 | 101 | 548 |  |
| 102 | /settings | 39 | -11 | 15/28 | 77 | 553 |  |
| 103 | /about | 42 | -2 | 13/25 | 57 | 552 |  |
| 104 | /terms | 45 | -2 | 14/22 | 65 | 554 |  |
| 105 | /privacy | 45 | -6 |  |  | 553 |  |
| 106 | /third-party-notices | 48 | +7 | 16/27 | 77 | 557 |  |
| 107 | /node | 40 | -13 | 28/42 | 85 | 589 |  |
| 108 | /passthrough | 51 | +6 | 29/44 | 93 | 566 |  |
| 109 | /calculation-receipt | 45 | +2 | 14/23 | 65 | 555 |  |
| 110 | /rate-receipt | 55 | +5 | 4/9 | 97 | 555 |  |
| 111 | warm resume | 472 | -815 | 3/3 | 113 | 554 |  |
| 112 | cold relaunch | 9475 | +418 | 30/41 | 250 | 401 | 1 errors; start 3630ms; boot js-start 1728084, layout-mounted 1728272, hydrated 1728355, cache-read 1729618, core-ready 1730212, rows-prepared 1730332, search-index-idle 1730332, detail-filters-idle 1730332, leading-requested 1730332, last-pricing 1730332, splash-hide 1730334, manifest 1731798, resolved 1732414, leading-scoped 1732670, leading-page 1732670, pricing-ready 1733855, last-rows 1733855, rates-ready 1734119, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2008, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 150, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 39 |
| 113 | about | 59 | +5 | 12/24 | 109 | 377 |  |
| 114 | audit screen | 37 | +1 | 109/216 | 65 | 455 |  |
| 115 | audit 0 min | 0 | 0 | 24/26 | 85 | 711 |  |
| 116 | audit 2 min | 0 | 0 | 1341/1587 | 105 | 967 | 80 errors |
| 117 | audit 4 min | 0 |  | 694/837 | 101 | 998 | 80 errors |
| 118 | audit 5 min | 0 | 0 | 726/871 | 101 | 1045 | 80 errors |
| 119 | audit 6 min | 0 | 0 | 853/992 | 113 | 1016 | 80 errors |
| 120 | audit 8 min | 0 | 0 | 587/733 | 97 | 1018 | 80 errors |
| 121 | audit 10 min | 0 | 0 | 1131/1368 | 101 | 1064 | 80 errors |
| 122 | audit 11 min | 0 |  | 220/278 | 34 | 1095 | 80 errors |
| 123 | audit 13 min | 0 |  | 103/129 | 48 | 1093 |  |
| 124 | audit finished | 0 | 0 | 124/222 | 69 | 1218 |  |
| 125 | audit result 1 | 0 | 0 |  |  | 1193 |  |
| 126 | audit result 2 | 0 | 0 |  |  | 1193 |  |
| 127 | audit result 3 | 0 | 0 |  |  | 1191 |  |
| 128 | audit result 4 | 0 | 0 |  |  | 1194 |  |
| 129 | audit result 5 | 0 | 0 |  |  | 1192 |  |
| 130 | audit result 6 | 0 | 0 |  |  | 1192 |  |
| 131 | audit result 7 | 0 | 0 |  |  | 1195 |  |
| 132 | audit result 8 | 0 | 0 |  |  | 1193 |  |
| 133 | audit result 9 | 0 | 0 |  |  | 1196 |  |
| 134 | audit result 10 | 0 | 0 |  |  | 1194 |  |
| 135 | audit result 11 | 0 | 0 |  |  | 1193 |  |
| 136 | audit result 12 | 0 | 0 |  |  | 1196 |  |
| 137 | about for debug log | 56 | -3240 | 21/33 | 65 | 1089 |  |
| 138 | debug log screen | 20 | -2 | 102/221 | 57 | 1053 |  |
| 139 | debug log uploaded | 0 | 0 | 22/29 | 113 | 1296 |  |

## Errors

### 1 open app
```
12-05 03:53:41.679 E/australianrates(13790): Not starting debugger since process cannot load the jdwp agent.
```

### 49 verify fixed was not applied
```
12-05 04:03:02.977 E/FrameTracker(13790): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 04:03:15.274 E/FrameTracker(13790): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 04:03:16.618 E/ImeBackDispatcher(13790): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 26890469
```

### 53 save a rate
```
12-05 04:03:27.210 E/FrameTracker(13790): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 04:03:38.320 E/australianrates(20498): Not starting debugger since process cannot load the jdwp agent.
```

### 78 reset empty savings view
```
12-05 04:07:16.540 E/FrameTracker(20498): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 83 cold start
```
12-05 04:08:11.473 E/australianrates(24120): Not starting debugger since process cannot load the jdwp agent.
```

### 112 cold relaunch
```
12-05 04:12:11.494 E/australianrates(27425): Not starting debugger since process cannot load the jdwp agent.
```

### 116 audit 2 min
```
12-05 04:13:20.900 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":7205.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":272.1,"liveStage:revision:verified:ms":49.9,"liveStage:Core asset:downloaded:ms":316.4,"liveStage:Core asset:hash-verified:ms":16.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":166.1,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":174.6,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":535.4,"liveStage:Details asset:downloaded:ms":946.4,"liveStage:Details asset:hash-verified:ms":28.2,"liveStage:Details asset:native-inflated-and-te…
12-05 04:13:20.902 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:13:20.902 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:13:20.902 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:13:20.902 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:13:20.902 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:13:20.902 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:13:20.902 E/unknown:ReactNative(27425): _next@1:595361
```

### 117 audit 4 min
```
12-05 04:15:51.999 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"deep-first-pass.route.market.market.response.open","label":"route.market: market.response.open (first-pass)","kind":"journey","status":"fail","durationMs":1638.5,"metrics":{"journeyId":"route.market.market.response.open","journeyLabel":"route.market: market.response.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.response.open","depth":1,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":315.8,"preActionWaitMs":191.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-05 04:15:52.001 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:15:52.001 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:15:52.001 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:15:52.001 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:15:52.001 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:15:52.001 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:15:52.001 E/unknown:ReactNative(27425): _next@1:595361
```

### 118 audit 5 min
```
12-05 04:17:03.416 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1070.3,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":348.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":65.8,"forwardWorkMs":65.8,"navigationCommitMs":4,"firstReadyFrameMs":61.8,"firstReadyF…
12-05 04:17:03.417 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:17:03.417 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:17:03.417 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:17:03.417 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:17:03.417 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:17:03.417 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:17:03.417 E/unknown:ReactNative(27425): _next@1:595361
```

### 119 audit 6 min
```
12-05 04:18:38.020 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"deep-first-pass.route.debug-log.debug-log.open","label":"route.debug-log: debug-log.open (first-pass)","kind":"journey","status":"fail","durationMs":954,"metrics":{"journeyId":"route.debug-log.debug-log.open","journeyLabel":"route.debug-log: debug-log.open","iteration":"cold","passId":"first-pass","scenarioId":"route.debug-log","semanticActionId":"debug-log.open","depth":0,"plannedExpectedPath":"/debug-log","expectedPath":"/debug-log","expectedSurface":"debug-log.entries","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":259.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":22.8,"forwardWorkMs":22.8,"navigationCommitMs":0,"firstReadyFrameMs":22.8,"firstReadyFrameObserved":true,"readin…
12-05 04:18:38.023 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:18:38.023 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:18:38.023 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:18:38.023 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:18:38.023 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:18:38.023 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:18:38.023 E/unknown:ReactNative(27425): _next@1:595361
```

### 120 audit 8 min
```
12-05 04:20:18.215 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"deep-repeat.route.compare.compare.open","label":"route.compare: compare.open (repeat)","kind":"journey","status":"fail","durationMs":1927.9,"metrics":{"journeyId":"route.compare.compare.open","journeyLabel":"route.compare: compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.compare","semanticActionId":"compare.open","depth":0,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":870.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":401.2,"forwardWorkMs":401.2,"navigationCommitMs":0.1,"firstReadyFrameMs":401.2,"firstReadyFrameObserved":true,"readinessMs":401.2,"backgroundSettleMs…
12-05 04:20:18.217 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:20:18.217 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:20:18.217 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:20:18.217 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:20:18.217 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:20:18.217 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:20:18.217 E/unknown:ReactNative(27425): _next@1:595361
```

### 121 audit 10 min
```
12-05 04:21:33.116 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"deep-repeat.route.moves.moves.open","label":"route.moves: moves.open (repeat)","kind":"journey","status":"fail","durationMs":971,"metrics":{"journeyId":"route.moves.moves.open","journeyLabel":"route.moves: moves.open","iteration":"warm","passId":"repeat","scenarioId":"route.moves","semanticActionId":"moves.open","depth":0,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":122.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":224,"forwardWorkMs":224,"navigationCommitMs":0,"firstReadyFrameMs":223.9,"firstReadyFrameObserved":true,"readinessMs":223.9,"backgroundSettleMs":623.5,"rea…
12-05 04:21:33.117 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:21:33.117 E/unknown:ReactNative(27425): ?anon_0_@1:3769137
12-05 04:21:33.117 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:21:33.117 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:21:33.117 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:21:33.117 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:21:33.117 E/unknown:ReactNative(27425): _next@1:595361
```

### 122 audit 11 min
```
12-05 04:23:45.693 E/ReactNativeJS(27425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mx9wdalr-5d3621f20d67fac5","check":{"id":"external-link-325","kind":"network","status":"fail","durationMs":0.5385549999773502,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.communityfirst.com.au","destinationPath":"/products/boost-package-home-loan-fixed-investment/"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-05 04:23:45.694 E/unknown:ReactNative(27425): ?anon_0_@1:3763237
12-05 04:23:45.694 E/unknown:ReactNative(27425): ?anon_0_@1:3773713
12-05 04:23:45.694 E/unknown:ReactNative(27425): SyntheticError@1:163508
12-05 04:23:45.694 E/unknown:ReactNative(27425): Wrapper@1:164023
12-05 04:23:45.694 E/unknown:ReactNative(27425): _callSuper@1:148896
12-05 04:23:45.694 E/unknown:ReactNative(27425): _construct@1:164371
12-05 04:23:45.694 E/unknown:ReactNative(27425): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12, history unavailable 1
Direct bank CDR product checks: register brand unresolved 56, read 286
CDR values within rate type and published term: value present 3955, unmatched scope 3, value absent 4, source unit unverified 2
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

