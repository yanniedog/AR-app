# App explorer: 1.0.492 (548)

**Real-use session FAIL vs 1.0.491: 1 broken, 8 friction, 12 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll product sources"
- Friction: No reaction for at least 5.2 s after "start search from rates"
- Friction: No reaction for at least 6.0 s after "start filter rollback"
- Friction: No reaction for at least 5.3 s after "start save from rates"
- Friction: No reaction for at least 6.0 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Slower: Dropped frames 45% to 61% on "open product"
- Slower: Dropped frames 42% to 58% on "expand constraints"
- Slower: "switch to term deposits and see a priced offer" content 3.9 s to 6.0 s
- Slower: Dropped frames 69% to 84% on "open filters"
- Slower: Dropped frames 24% to 40% on "back from rba"
- Slower: Dropped frames 39% to 56% on "scroll market"
- Slower: Dropped frames 44% to 67% on "verify Income Plus rate history"
- Slower: Dropped frames 71% to 88% on "require Unlimited transactions"
- Slower: "require Bill payment" content 0.0 s to 7.7 s
- Slower: "save four savings features" reaction from 2.4 s to at least 4.5 s
- Slower: Dropped frames 48% to 63% on "reconcile saved savings matches"
- Slower: "leave savings profile" content 0.0 s to 12.1 s

**Initial Rates readiness:** 74.9 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 138 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.491
**Audit live: outcome failed | 836 s | audit log 856589 bytes (audit-log.txt) https://paste.c-net.org/c68507e9-f7d2-0606-090a-98f087765538 | debug log 5641146 bytes read from host https://paste.c-net.org/e62321a3-b741-4d8d-769e-c0720c39de5a**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52808 | -207 | 1272/2035 | 77 | 512 | 1 UI dump failures; 1 errors; start 3671ms |
| 2 | scroll rates 1 | 797 | -27 | 35/55 | 69 | 515 | boot js-start 76984, layout-mounted 77307, cache-read 77536, hydrated 77875, splash-hide 77875, manifest 79461, resolved 79938, core-fetched 89163, core-saved 91474, pricing-wait-suitability 91971, search-index-idle 91971, details-start 93358, details-fetched 112460, rows-prepared 131365, detail-filters-idle 131365, leading-requested 131365, last-pricing 131365, suitability-built 131893, post-refresh-wait 133916, leading-scoped 143418, leading-page 143418, pricing-ready 151344, last-rows 151344, rates-ready 151853, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 187, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 17870, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 224, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 53 |
| 3 | scroll rates 2 | 700 | -70 | 15/29 | 69 | 634 |  |
| 4 | scroll rates back | 737 | +43 | 8/13 | 48 | 623 |  |
| 5 | open product | 39 | +4 | 17/28 | 65 | 642 |  |
| 6 | scroll product | 3289 | +2514 | 51/91 | 77 | 614 |  |
| 7 | expand visible fees | 4503 | +2266 | 7/18 | 42 | 618 |  |
| 8 | expand product facts | 37 | +1 | 63/135 | 69 | 629 |  |
| 9 | scroll product fees | 759 | -8 | 28/59 | 77 | 641 |  |
| 10 | scroll product eligibility | 745 | +7 | 19/40 | 61 | 614 |  |
| 11 | expand eligibility | 14 | +3 | 193/330 | 69 | 630 |  |
| 12 | expand constraints | 14 | +4 | 196/340 | 69 | 618 |  |
| 13 | scroll product sources | 804 | +69 | 23/37 | 65 | 609 |  |
| 14 | back to rates | 53 | +9 | 10/26 | 57 | 610 |  |
| 15 | open lenders | 43 | +11 | 20/24 | 200 | 623 |  |
| 16 | scroll lenders | 841 | +136 | 21/24 | 109 | 621 |  |
| 17 | back from lenders | 44 | +11 | 8/8 | 125 | 626 |  |
| 18 | switch to savings and see a priced account | 50 | -28 | 30/53 | 69 | 652 |  |
| 19 | switch to term deposits and see a priced offer | 120 | +88 | 79/131 | 69 | 661 |  |
| 20 | switch to home loans | 44 | +9 | 12/28 | 57 | 685 |  |
| 21 | open filters | 42 | +13 | 21/25 | 150 | 686 |  |
| 22 | close filters | 38 | +8 | 6/9 | 125 | 686 |  |
| 23 | open market | 52 | +22 | 17/33 | 48 | 692 |  |
| 24 | open rba | 2477 | +90 | 14/32 | 48 | 714 |  |
| 25 | scroll rba | 779 | -11 | 28/59 | 65 | 708 |  |
| 26 | back from rba | 44 | +5 | 8/20 | 46 | 709 |  |
| 27 | scroll market | 754 | +14 | 29/52 | 65 | 708 |  |
| 28 | open saved | 42 | +9 | 7/19 | 53 | 711 |  |
| 29 | return to rates | 42 | +6 | 15/34 | 65 | 717 |  |
| 30 | verify Income Plus rate history | 67 | +1 | 14/21 | 57 | 762 |  |
| 31 | start category switch | 46 | +5 | 13/27 | 61 | 744 |  |
| 32 | open term deposits | 44 | +8 | 15/30 | 65 | 735 |  |
| 33 | verify term deposit rates | 758 | -2 | 30/56 | 77 | 702 |  |
| 34 | inspect term deposit quote | 36 | +7 | 14/31 | 53 | 707 |  |
| 35 | return from term deposit quote | 40 | +6 | 14/26 | 69 | 706 |  |
| 36 | restore home loans | 43 | +7 | 14/30 | 48 | 716 |  |
| 37 | start search from rates | 46 | +7 | 2/2 | 16 | 727 |  |
| 38 | open savings search | 54 | -60 | 12/30 | 48 | 718 |  |
| 39 | inspect savings quote | 38 | +4 | 14/29 | 61 | 720 |  |
| 40 | return from savings quote | 41 | +7 | 13/24 | 61 | 719 |  |
| 41 | search Macquarie | 2136 | +654 | 83/89 | 133 | 742 |  |
| 42 | verify Macquarie result | 15 | +3 | 10/15 | 16 | 728 | 1 errors |
| 43 | clear query and restore results | 41 | +11 | 38/46 | 113 | 739 |  |
| 44 | return from savings search | 40 | +8 | 32/41 | 89 | 745 |  |
| 45 | start filter rollback | 41 | +3 | 15/21 | 17 | 739 |  |
| 46 | open mortgage filter draft | 52 | +4 | 24/30 | 200 | 745 |  |
| 47 | select fixed in draft | 38 | +9 | 10/12 | 109 | 743 |  |
| 48 | discard unsaved filter draft | 36 | +8 | 8/11 | 77 | 745 |  |
| 49 | verify fixed was not applied | 37 | 0 | 20/25 | 150 | 749 |  |
| 50 | close verified filter draft | 37 | +7 | 9/13 | 93 | 748 |  |
| 51 | start save from rates | 40 | -5 | 11/19 | 16 | 760 | 1 errors |
| 52 | open unsaved rate | 39 | +8 | 16/32 | 85 | 755 | 1 errors |
| 53 | save a rate | 48 | +6 | 8/15 | 48 | 751 | 1 errors |
| 54 | leave saved product | 39 | +4 | 12/24 | 57 | 755 |  |
| 55 | restart with a saved rate | 15116 | +1758 | 195/329 | 73 | 365 | 1 errors; start 5519ms; boot js-start 725211, layout-mounted 725607, hydrated 726599, cache-read 727408, core-ready 727996, rows-prepared 728118, search-index-idle 728118, detail-filters-idle 728118, leading-requested 728118, last-pricing 728118, splash-hide 728120, manifest 730015, resolved 731343, leading-scoped 732173, leading-page 732173, pricing-ready 732901, last-rows 732901, rates-ready 735997, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 55, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4345, filter-runs 3, filter-rows 48718, filter-yields 12, filter-cancels 1, filter-ms 1109, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 47 |
| 56 | verify saved rate after restart | 45 | +10 | 22/41 | 69 | 426 |  |
| 57 | open product from saved rates | 2230 | +52 | 14/31 | 57 | 423 |  |
| 58 | remove saved rate | 40 | +2 | 6/14 | 53 | 421 |  |
| 59 | leave removed product | 46 | +16 | 6/11 | 69 | 421 |  |
| 60 | follow browse rates recovery | 37 | +2 | 12/25 | 48 | 462 |  |
| 61 | start compare from rates | 46 | -1 | 2/2 | 16 | 462 |  |
| 62 | enter selection mode | 39 | +8 | 7/12 | 81 | 459 |  |
| 63 | select first comparison rate | 36 | -2 | 7/14 | 48 | 456 |  |
| 64 | select second comparison rate | 35 | -13 | 8/15 | 53 | 457 |  |
| 65 | open two-rate comparison | 36 | -12 | 19/34 | 101 | 473 |  |
| 66 | return from two-rate comparison | 34 | 0 | 19/31 | 85 | 474 |  |
| 67 | open savings profile | 40 | -1 | 18/28 | 61 | 478 |  |
| 68 | open savings features | 31 | -1 | 18/23 | 200 | 471 |  |
| 69 | require Card access | 33 | -4 | 13/16 | 77 | 519 |  |
| 70 | require PayID | 38 | +2 | 3/5 | 61 | 506 |  |
| 71 | require Unlimited transactions | 38 | +1 | 21/24 | 81 | 512 |  |
| 72 | require Bill payment | 4473 | +4430 | 11/15 | 65 | 537 |  |
| 73 | save four savings features | 36 | 0 |  |  | 533 |  |
| 74 | open savings rate kinds | 42 | -4335 | 33/39 | 150 | 525 |  |
| 75 | choose ongoing savings | 34 | +2 | 18/24 | 105 | 530 |  |
| 76 | reconcile saved savings matches | 41 | -2176 | 29/46 | 73 | 543 |  |
| 77 | narrow saved accounts to an empty search | 4728 | +639 | 93/106 | 129 | 552 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 87 | -16 | 37/56 | 61 | 536 | 1 errors |
| 79 | clear audit requirements | 33 | +4 | 29/65 | 65 | 542 |  |
| 80 | leave savings profile | 14481 | +14440 | 91/150 | 73 | 556 |  |
| 81 | cold start | 9328 | +771 | 35/52 | 81 | 345 | 1 errors; start 3672ms; boot js-start 993108, layout-mounted 993270, hydrated 993335, cache-read 994516, core-ready 995083, rows-prepared 995212, search-index-idle 995212, detail-filters-idle 995212, leading-requested 995212, last-pricing 995212, splash-hide 995213, manifest 996381, leading-scoped 997212, leading-page 997212, resolved 997244, pricing-ready 998474, last-rows 998474, rates-ready 998702, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2023, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 127, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 19 |
| 82 | /browse | 50 | +3 | 1/2 | 16 | 422 |  |
| 83 | /watchlist | 41 | -1 |  |  | 455 |  |
| 84 | /market | 45 | +6 | 15/26 | 48 | 469 |  |
| 85 | /tools | 4454 | +115 | 13/24 | 109 | 469 |  |
| 86 | /trends | 40 | +2 | 29/42 | 105 | 475 |  |
| 87 | /search | 68 | +30 | 31/43 | 109 | 494 |  |
| 88 | /banks | 45 | +1 | 34/50 | 81 | 504 |  |
| 89 | /bank-rates | 51 | +12 | 18/31 | 69 | 519 |  |
| 90 | /categories | 38 | 0 | 30/47 | 101 | 511 |  |
| 91 | /catalogue | 2840 | +2800 | 30/44 | 93 | 516 |  |
| 92 | /compare | 50 | +10 | 14/17 | 93 | 530 |  |
| 93 | /matches | 49 | +11 | 33/44 | 73 | 545 |  |
| 94 | /calculator | 41 | +4 | 12/26 | 48 | 536 |  |
| 95 | /projections | 43 | +12 | 23/37 | 77 | 550 |  |
| 96 | /profile | 41 | +7 | 13/24 | 53 | 528 |  |
| 97 | /research | 44 | +9 | 19/30 | 65 | 539 |  |
| 98 | /rba | 46 | -1 | 14/29 | 53 | 548 |  |
| 99 | /rba-response | 43 | +12 | 19/34 | 81 | 568 |  |
| 100 | /settings | 39 | 0 | 28/43 | 53 | 562 |  |
| 101 | /about | 44 | +6 | 12/24 | 65 | 587 |  |
| 102 | /terms | 49 | +16 | 14/26 | 65 | 569 |  |
| 103 | /privacy | 45 | +5 | 2/2 | 16 | 596 |  |
| 104 | /third-party-notices | 37 | +1 | 14/26 | 69 | 599 |  |
| 105 | /node | 41 | +4 | 32/54 | 69 | 582 |  |
| 106 | /passthrough | 45 | +15 | 32/47 | 85 | 585 |  |
| 107 | /calculation-receipt | 40 | +1 | 14/26 | 65 | 585 |  |
| 108 | /rate-receipt | 46 | +12 | 9/12 | 61 | 591 |  |
| 109 | warm resume | 446 | -393 | 6/7 | 200 | 595 |  |
| 110 | cold relaunch | 9265 | -4163 | 33/48 | 81 | 360 | 1 errors; start 3543ms; boot js-start 1245387, layout-mounted 1245547, hydrated 1245657, cache-read 1246772, core-ready 1247317, rows-prepared 1247436, search-index-idle 1247436, detail-filters-idle 1247436, leading-requested 1247436, last-pricing 1247436, splash-hide 1247437, manifest 1248913, leading-scoped 1249669, leading-page 1249669, resolved 1249735, pricing-ready 1250099, last-rows 1250099, rates-ready 1251214, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1696, filter-runs 3, filter-rows 48718, filter-yields 13, filter-cancels 1, filter-ms 389, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 18 |
| 111 | about | 50 | -4 | 13/26 | 117 | 425 |  |
| 112 | audit screen | 37 | +5 | 96/220 | 53 | 420 |  |
| 113 | audit 0 min | 0 | 0 | 25/33 | 97 | 596 |  |
| 114 | audit 2 min | 0 | 0 | 1112/1364 | 97 | 812 | 80 errors |
| 115 | audit 3 min | 0 |  | 785/959 | 101 | 870 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 622/770 | 93 | 977 | 80 errors |
| 117 | audit 7 min | 0 |  | 708/813 | 105 | 922 | 80 errors |
| 118 | audit 8 min | 0 | 0 | 694/861 | 101 | 1058 | 80 errors |
| 119 | audit 9 min | 0 | 0 | 535/654 | 93 | 1090 | 80 errors |
| 120 | audit 11 min | 0 | 0 | 592/708 | 105 | 1017 | 80 errors |
| 121 | audit 12 min | 0 | 0 | 175/241 | 36 | 1047 |  |
| 122 | audit 13 min | 0 | 0 | 44/63 | 73 | 1099 |  |
| 123 | audit finished | 0 | 0 | 83/170 | 61 | 1133 |  |
| 124 | audit result 1 | 0 | 0 |  |  | 1127 |  |
| 125 | audit result 2 | 0 | 0 |  |  | 1125 |  |
| 126 | audit result 3 | 0 | 0 |  |  | 1128 |  |
| 127 | audit result 4 | 0 | 0 |  |  | 1129 |  |
| 128 | audit result 5 | 0 | 0 |  |  | 1126 |  |
| 129 | audit result 6 | 0 | 0 |  |  | 1129 |  |
| 130 | audit result 7 | 0 | 0 |  |  | 1127 |  |
| 131 | audit result 8 | 0 | 0 |  |  | 1129 |  |
| 132 | audit result 9 | 0 | 0 |  |  | 1130 |  |
| 133 | audit result 10 | 0 | 0 |  |  | 1128 |  |
| 134 | audit result 11 | 0 | 0 |  |  | 1131 |  |
| 135 | audit result 12 | 0 | 0 |  |  | 1130 |  |
| 136 | about for debug log | 3540 | -17152 | 24/41 | 65 | 1004 |  |
| 137 | debug log screen | 14 | -62036 | 88/227 | 48 | 993 |  |
| 138 | debug log uploaded | 0 | 0 | 23/30 | 93 | 1222 |  |

## Errors

### 1 open app
```
12-05 15:27:41.764 E/australianrates( 5089): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 15:36:53.919 E/FrameTracker( 5089): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 15:38:09.642 E/FrameTracker( 5089): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 15:38:11.586 E/ImeBackDispatcher( 5089): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 16786651
```

### 53 save a rate
```
12-05 15:38:22.046 E/FrameTracker( 5089): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 15:38:30.686 E/australianrates(13535): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 15:42:00.979 E/FrameTracker(13535): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 15:42:05.554 E/FrameTracker(13535): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 15:42:59.527 E/australianrates(16893): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 15:47:12.026 E/australianrates(20208): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 15:48:24.346 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6560,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":237.7,"liveStage:revision:verified:ms":50.4,"liveStage:Core asset:downloaded:ms":329.5,"liveStage:Core asset:hash-verified:ms":3.7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":136.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":190.1,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":535.9,"liveStage:Details asset:downloaded:ms":822.2,"liveStage:Details asset:hash-verified:ms":24.8,"liveStage:Details asset:native-inflated-and-text-…
12-05 15:48:24.348 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:48:24.348 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:48:24.348 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:48:24.348 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:48:24.348 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:48:24.348 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:48:24.348 E/unknown:ReactNative(20208): _next@1:595425
```

### 115 audit 3 min
```
12-05 15:50:39.073 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-first-pass.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1579.1,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-31","actionMs":79.4,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retr…
12-05 15:50:39.075 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:50:39.075 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:50:39.075 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:50:39.075 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:50:39.075 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:50:39.075 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:50:39.075 E/unknown:ReactNative(20208): _next@1:595425
```

### 116 audit 5 min
```
12-05 15:52:16.440 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1250.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/AFG%20Home%20Loans%20Alpha%7Ccaca2557-9a23-4a8a-9648-09699d765a3c%7CRESIDENTIAL_MORTGAGES%7CAFG%20Alpha%20Basic%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisio…
12-05 15:52:16.441 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:52:16.441 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:52:16.441 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:52:16.441 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:52:16.441 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:52:16.441 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:52:16.441 E/unknown:ReactNative(20208): _next@1:595425
```

### 117 audit 7 min
```
12-05 15:54:03.554 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":7326,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":76.9,"preActionWaitMs":6.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scr…
12-05 15:54:03.555 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:54:03.555 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:54:03.555 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:54:03.555 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:54:03.555 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:54:03.555 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:54:03.555 E/unknown:ReactNative(20208): _next@1:595425
```

### 118 audit 8 min
```
12-05 15:55:32.536 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":7271.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-20","actionMs":75.6,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQ…
12-05 15:55:32.538 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:55:32.538 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:55:32.538 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:55:32.538 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:55:32.538 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:55:32.538 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:55:32.538 E/unknown:ReactNative(20208): _next@1:595425
```

### 119 audit 9 min
```
12-05 15:56:54.106 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":921.2,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-06:6f712f6459ac…:state-10","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":213.5,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"…
12-05 15:56:54.107 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:56:54.107 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:56:54.107 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:56:54.107 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:56:54.107 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:56:54.107 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:56:54.107 E/unknown:ReactNative(20208): _next@1:595425
```

### 120 audit 11 min
```
12-05 15:58:35.268 E/ReactNativeJS(20208): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxal72q5-7b0840f06fae0531","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":7162.2,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":94.1,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours…
12-05 15:58:35.269 E/unknown:ReactNative(20208): ?anon_0_@1:3773717
12-05 15:58:35.269 E/unknown:ReactNative(20208): ?anon_0_@1:3779617
12-05 15:58:35.269 E/unknown:ReactNative(20208): SyntheticError@1:163572
12-05 15:58:35.269 E/unknown:ReactNative(20208): Wrapper@1:164087
12-05 15:58:35.269 E/unknown:ReactNative(20208): _callSuper@1:148960
12-05 15:58:35.269 E/unknown:ReactNative(20208): _construct@1:164435
12-05 15:58:35.269 E/unknown:ReactNative(20208): _next@1:595425
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 6 / 95 | 6 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 51
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 336
CDR values within rate type and published term: value present 4726, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

