# App explorer: 1.0.485 (541)

**Real-use session FAIL vs 1.0.484: 1 broken, 9 friction, 9 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.6 s after "scroll rates back"
- Friction: No reaction for at least 5.2 s after "start search from rates"
- Friction: No reaction for at least 6.0 s after "start filter rollback"
- Friction: No reaction for at least 5.2 s after "start save from rates"
- Friction: No reaction for at least 5.8 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand visible fees" content 2.7 s to 5.6 s
- Slower: "expand product facts" content 0.0 s to 2.3 s
- Slower: "scroll product fees" content 0.8 s to 2.9 s
- Slower: "expand eligibility" content 0.0 s to 2.3 s
- Slower: "expand constraints" content 0.0 s to 2.3 s
- Slower: "scroll product sources" content 0.8 s to 3.2 s
- Slower: "back to rates" content 2.4 s to 6.6 s
- Slower: "open product from saved rates" content 0.0 s to 7.4 s
- Slower: "remove saved rate" content 0.1 s to 6.6 s

**Initial Rates readiness:** 38.6 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 139 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.484
**Audit live: outcome failed | 894 s | audit log 873429 bytes (audit-log.txt) https://paste.c-net.org/0d8fa2e4-10d1-d034-3e87-9be2d6f1c7da | debug log 5749518 bytes read from host https://paste.c-net.org/481075f7-53b4-2a2e-451f-ff781f523e5e**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 2623 | -705 | 610/885 | 81 | 535 | 1 errors; start 2493ms; boot js-start 706729, layout-mounted 707258, cache-read 707489, hydrated 707672, splash-hide 707672, manifest 708705, resolved 709061, core-fetched 713307, core-saved 713833, pricing-wait-suitability 714198, search-index-idle 714198, details-start 714421, details-fetched 724305, rows-prepared 731252, detail-filters-idle 731252, leading-requested 731252, last-pricing 731252, suitability-built 733105, post-refresh-wait 733748, leading-scoped 736653, leading-page 736653, pricing-ready 745005, last-rows 745005, rates-ready 745319, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 187, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12156, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 187, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 56 |
| 2 | scroll rates 1 | 802 | +33 | 33/55 | 73 | 613 |  |
| 3 | scroll rates 2 | 762 | -95 | 31/45 | 77 | 686 |  |
| 4 | scroll rates back | 684 | -21 | 7/16 | 44 | 548 |  |
| 5 | open product | 34 | -17 | 34/61 | 73 | 619 |  |
| 6 | scroll product | 729 | -69 | 29/58 | 69 | 661 |  |
| 7 | expand visible fees | 2228 | +2168 | 6/17 | 48 | 683 |  |
| 8 | expand product facts | 33 | +17 | 64/128 | 81 | 685 |  |
| 9 | scroll product fees | 701 | -73 | 12/29 | 65 | 671 |  |
| 10 | scroll product eligibility | 696 | -144 | 14/29 | 69 | 671 |  |
| 11 | expand eligibility | 33 | +17 | 8/16 | 48 | 664 |  |
| 12 | expand constraints | 49 | +32 | 8/14 | 53 | 664 |  |
| 13 | scroll product sources | 811 | +18 | 26/46 | 77 | 666 |  |
| 14 | back to rates | 4452 | +4404 | 11/25 | 61 | 671 |  |
| 15 | open lenders | 32 | -19 | 16/23 | 250 | 671 |  |
| 16 | scroll lenders | 898 | +116 | 19/22 | 121 | 669 |  |
| 17 | back from lenders | 36 | -13 | 6/7 | 150 | 669 |  |
| 18 | switch to savings and see a priced account | 31 | -46 | 23/39 | 81 | 690 |  |
| 19 | switch to term deposits and see a priced offer | 32 | -18 | 37/60 | 73 | 699 |  |
| 20 | switch to home loans | 35 | -14 | 13/28 | 48 | 703 |  |
| 21 | open filters | 33 | -18 | 20/26 | 113 | 699 |  |
| 22 | close filters | 37 | -12 | 7/9 | 150 | 698 |  |
| 23 | open market | 34 | -26 | 18/32 | 77 | 700 |  |
| 24 | open rba | 34 | -2598 | 13/29 | 53 | 719 |  |
| 25 | scroll rba | 744 | +17 | 31/55 | 65 | 711 |  |
| 26 | back from rba | 38 | -9 | 11/21 | 48 | 711 |  |
| 27 | scroll market | 762 | -108 | 34/50 | 77 | 710 |  |
| 28 | open saved | 36 | -24 | 11/18 | 65 | 713 |  |
| 29 | return to rates | 33 | -18 | 15/32 | 65 | 715 |  |
| 30 | verify Income Plus rate history | 41 | -3645 | 27/42 | 81 | 752 |  |
| 31 | start category switch | 47 | -39 | 15/25 | 57 | 750 |  |
| 32 | open term deposits | 36 | -23 | 15/28 | 53 | 744 |  |
| 33 | verify term deposit rates | 722 | -12 | 18/31 | 65 | 740 |  |
| 34 | inspect term deposit quote | 33 | -19 | 210/324 | 77 | 827 |  |
| 35 | return from term deposit quote | 159 | +115 | 41/73 | 81 | 804 |  |
| 36 | restore home loans | 37 | -13 | 16/28 | 61 | 777 |  |
| 37 | start search from rates | 51 | -9 | 2/2 | 16 | 777 |  |
| 38 | open savings search | 32 | -17 | 14/31 | 61 | 775 |  |
| 39 | inspect savings quote | 38 | -42 | 241/377 | 81 | 863 |  |
| 40 | return from savings quote | 230 | +92 | 47/83 | 73 | 830 |  |
| 41 | search Macquarie | 2444 | +880 | 89/103 | 129 | 815 | 1 errors |
| 42 | verify Macquarie result | 12 | -7 | 11/15 | 16 | 794 |  |
| 43 | clear query and restore results | 39 | -11 | 37/41 | 113 | 810 |  |
| 44 | return from savings search | 37 | -25 | 30/39 | 61 | 835 |  |
| 45 | start filter rollback | 47 | -30 | 16/20 | 16 | 836 |  |
| 46 | open mortgage filter draft | 31 | -18 | 24/29 | 150 | 837 |  |
| 47 | select fixed in draft | 31 | -22 | 10/12 | 129 | 837 |  |
| 48 | discard unsaved filter draft | 30 | -18 | 9/13 | 101 | 839 |  |
| 49 | verify fixed was not applied | 33 | -19 | 21/28 | 129 | 848 |  |
| 50 | close verified filter draft | 30 | -13 | 10/13 | 81 | 846 | 1 errors |
| 51 | start save from rates | 40 | -30 | 16/18 | 17 | 858 |  |
| 52 | open unsaved rate | 30 | -33 | 71/106 | 85 | 930 | 2 errors |
| 53 | save a rate | 34 | -25 | 8/15 | 61 | 803 | 1 errors |
| 54 | leave saved product | 39 | -11 | 12/24 | 69 | 786 |  |
| 55 | restart with a saved rate | 17654 | +10741 | 238/359 | 77 | 356 | 1 errors; start 5588ms; boot js-start 1225208, layout-mounted 1225554, hydrated 1226553, cache-read 1227724, core-ready 1228368, rows-prepared 1228493, search-index-idle 1228493, detail-filters-idle 1228493, leading-requested 1228493, last-pricing 1228493, splash-hide 1228494, manifest 1230460, resolved 1231224, leading-scoped 1232475, leading-page 1232475, pricing-ready 1233077, last-rows 1233077, rates-ready 1234513, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3214, filter-runs 3, filter-rows 50434, filter-yields 9, filter-cancels 1, filter-ms 582, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 56 | verify saved rate after restart | 33 | -19 | 18/30 | 77 | 440 |  |
| 57 | open product from saved rates | 4440 | +4393 | 40/61 | 77 | 474 |  |
| 58 | remove saved rate | 4456 | +4404 | 8/17 | 48 | 477 |  |
| 59 | leave removed product | 33 | -21 | 7/11 | 65 | 465 |  |
| 60 | follow browse rates recovery | 31 | -15 | 14/25 | 61 | 488 |  |
| 61 | start compare from rates | 46 | -16 | 1/2 | 16 | 481 |  |
| 62 | enter selection mode | 33 | -18 | 7/14 | 61 | 487 |  |
| 63 | select first comparison rate | 32 | -51 | 6/12 | 48 | 484 |  |
| 64 | select second comparison rate | 34 | -15 | 8/16 | 57 | 485 |  |
| 65 | open two-rate comparison | 36 | -16 | 18/31 | 150 | 499 |  |
| 66 | return from two-rate comparison | 33 | -14 | 19/31 | 85 | 499 |  |
| 67 | open savings profile | 47 | -15 | 18/31 | 69 | 514 |  |
| 68 | open savings features | 30 | -16 | 20/23 | 250 | 497 |  |
| 69 | require Card access | 31 | -35 | 13/15 | 77 | 556 |  |
| 70 | require PayID | 46 | +1 |  |  | 527 |  |
| 71 | require Unlimited transactions | 32 | -15 | 24/30 | 93 | 542 |  |
| 72 | require Bill payment | 43 | -8 |  |  | 546 |  |
| 73 | save four savings features | 38 | -8 | 26/34 | 81 | 558 |  |
| 74 | open savings rate kinds | 32 | -26 |  |  | 565 |  |
| 75 | choose ongoing savings | 35 | -16 | 44/51 | 133 | 576 |  |
| 76 | reconcile saved savings matches | 2224 | -5489 | 30/47 | 65 | 583 |  |
| 77 | narrow saved accounts to an empty search | 4811 | -823 | 101/126 | 150 | 573 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 80 | -22 | 47/62 | 61 | 565 | 1 errors |
| 79 | clear audit requirements | 35 | -18 | 39/70 | 81 | 574 |  |
| 80 | leave savings profile | 63 | +14 |  |  | 576 |  |
| 81 | cold start | 9382 | -4079 | 29/43 | 81 | 353 | 1 errors; start 3662ms; boot js-start 1505179, layout-mounted 1505351, hydrated 1505443, cache-read 1506552, core-ready 1507156, rows-prepared 1507254, search-index-idle 1507254, detail-filters-idle 1507254, leading-requested 1507254, last-pricing 1507254, splash-hide 1507255, manifest 1509068, resolved 1509485, leading-scoped 1509860, leading-page 1509860, pricing-ready 1511080, last-rows 1511080, rates-ready 1511398, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1921, filter-runs 2, filter-rows 37686, filter-yields 8, filter-ms 208, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 27 |
| 82 | /browse | 45 | -13 | 4/4 | 18 | 413 |  |
| 83 | /watchlist | 35 | -18 | 4/7 | 32 | 408 |  |
| 84 | /market | 50 | -8 |  |  | 439 |  |
| 85 | /tools | 4414 | +4365 | 15/30 | 150 | 465 |  |
| 86 | /trends | 38 | -14 | 26/36 | 93 | 471 |  |
| 87 | /search | 4373 | +4321 | 28/37 | 101 | 492 |  |
| 88 | /banks | 45 | -25 | 29/41 | 101 | 496 |  |
| 89 | /bank-rates | 44 | -16 | 17/29 | 65 | 508 |  |
| 90 | /categories | 35 | -3979 | 29/52 | 81 | 487 |  |
| 91 | /catalogue | 37 | -17 | 32/48 | 81 | 496 |  |
| 92 | /compare | 42 | -2777 | 11/16 | 97 | 516 |  |
| 93 | /matches | 41 | -15 | 29/45 | 77 | 520 |  |
| 94 | /calculator | 38 | -20 | 13/24 | 65 | 506 |  |
| 95 | /projections | 36 | -3845 | 27/39 | 93 | 511 |  |
| 96 | /profile | 39 | -21 | 16/27 | 57 | 517 |  |
| 97 | /research | 39 | -15 | 20/32 | 65 | 529 |  |
| 98 | /rba | 35 | -27 | 15/29 | 65 | 532 |  |
| 99 | /rba-response | 33 | -21 | 18/32 | 81 | 532 |  |
| 100 | /settings | 43 | -23 | 21/41 | 69 | 537 |  |
| 101 | /about | 35 | -30 | 14/26 | 69 | 550 |  |
| 102 | /terms | 41 | -14 | 14/25 | 61 | 538 |  |
| 103 | /privacy | 46 | -11 | 2/2 | 16 | 567 |  |
| 104 | /third-party-notices | 45 | -13 | 12/26 | 57 | 569 |  |
| 105 | /node | 42 | -12 | 30/46 | 89 | 547 |  |
| 106 | /passthrough | 42 | -17 | 27/41 | 85 | 538 |  |
| 107 | /calculation-receipt | 40 | -16 | 14/28 | 61 | 551 |  |
| 108 | /rate-receipt | 43 | -12 | 10/13 | 61 | 553 |  |
| 109 | warm resume | 863 | +426 | 5/6 | 350 | 546 |  |
| 110 | cold relaunch | 12681 | -1005 | 31/43 | 150 | 382 | 1 errors; start 3994ms; boot js-start 1758132, layout-mounted 1758297, hydrated 1758419, cache-read 1759502, core-ready 1760189, rows-prepared 1760337, search-index-idle 1760337, detail-filters-idle 1760337, leading-requested 1760337, last-pricing 1760337, splash-hide 1760339, manifest 1761507, resolved 1762219, leading-scoped 1762754, leading-page 1762754, pricing-ready 1764174, last-rows 1764174, rates-ready 1764472, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2771, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 176, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 41 |
| 111 | about | 47 | -18 | 15/24 | 129 | 404 |  |
| 112 | audit screen | 34 | -13 | 103/226 | 53 | 438 |  |
| 113 | audit 0 min | 0 | 0 | 28/32 | 53 | 513 |  |
| 114 | audit 2 min | 0 | 0 | 1072/1280 | 101 | 880 | 80 errors |
| 115 | audit 3 min | 0 |  | 1010/1225 | 101 | 978 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 626/797 | 97 | 1053 | 80 errors |
| 117 | audit 7 min | 0 | 0 | 568/674 | 109 | 1016 | 80 errors |
| 118 | audit 8 min | 0 | 0 | 793/934 | 101 | 1113 | 80 errors |
| 119 | audit 9 min | 0 |  | 290/359 | 97 | 1137 | 80 errors |
| 120 | audit 10 min | 0 | 0 | 638/799 | 97 | 1254 | 80 errors |
| 121 | audit 12 min | 0 |  | 504/611 | 105 | 1135 | 80 errors |
| 122 | audit 13 min | 0 | 0 | 149/190 | 34 | 1154 |  |
| 123 | audit 14 min | 0 | 0 | 57/78 | 69 | 1217 |  |
| 124 | audit finished | 0 | 0 | 97/193 | 61 | 1262 |  |
| 125 | audit result 1 | 0 | 0 |  |  | 1251 |  |
| 126 | audit result 2 | 0 | 0 |  |  | 1253 |  |
| 127 | audit result 3 | 0 | 0 |  |  | 1251 |  |
| 128 | audit result 4 | 0 | 0 |  |  | 1251 |  |
| 129 | audit result 5 | 0 | 0 |  |  | 1254 |  |
| 130 | audit result 6 | 0 | 0 |  |  | 1252 |  |
| 131 | audit result 7 | 0 | 0 |  |  | 1255 |  |
| 132 | audit result 8 | 0 | 0 |  |  | 1253 |  |
| 133 | audit result 9 | 0 | 0 |  |  | 1253 |  |
| 134 | audit result 10 | 0 | 0 |  |  | 1256 |  |
| 135 | audit result 11 | 0 | 0 |  |  | 1254 |  |
| 136 | audit result 12 | 0 | 0 |  |  | 1256 |  |
| 137 | about for debug log | 3604 | +3524 | 26/40 | 65 | 1117 |  |
| 138 | debug log screen | 15 | -4 | 96/227 | 57 | 1123 |  |
| 139 | debug log uploaded | 0 | 0 | 27/30 | 105 | 1158 |  |

## Errors

### 1 open app
```
12-05 07:30:36.070 E/australianrates(14696): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 07:37:36.754 E/FrameTracker(14696): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 50 close verified filter draft
```
12-05 07:38:40.781 E/FrameTracker(14696): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 07:38:52.722 E/FrameTracker(14696): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 07:38:54.329 E/ImeBackDispatcher(14696): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 83602331
```

### 53 save a rate
```
12-05 07:39:04.880 E/FrameTracker(14696): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 07:39:14.706 E/australianrates(20788): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 07:43:05.806 E/FrameTracker(20788): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 07:43:55.391 E/australianrates(24188): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 07:48:08.114 E/australianrates(27446): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 07:49:25.089 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":7250.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":187.7,"liveStage:revision:verified:ms":50,"liveStage:Core asset:downloaded:ms":354.9,"liveStage:Core asset:hash-verified:ms":11.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":141.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":176.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":616.1,"liveStage:Details asset:downloaded:ms":1218,"liveStage:Details asset:hash-verified:ms":23.6,"liveStage:Details asset:native-inflated-and-tex…
12-05 07:49:25.091 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:49:25.091 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:49:25.091 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:49:25.091 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:49:25.091 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:49:25.091 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:49:25.091 E/unknown:ReactNative(27446): _next@1:595361
```

### 115 audit 3 min
```
12-05 07:51:30.481 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1174.8,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"state-66","actionMs":257.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-05 07:51:30.482 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:51:30.482 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:51:30.482 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:51:30.482 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:51:30.482 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:51:30.482 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:51:30.482 E/unknown:ReactNative(27446): _next@1:595361
```

### 116 audit 5 min
```
12-05 07:53:14.397 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-first-pass.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1733.3,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/CommFCU","expectedPath":"/bank/CommFCU","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"actionResultEvidence":"{\"expectedPath\":\"/bank/CommFCU\"}","actionMs":495.1,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActio…
12-05 07:53:14.400 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:53:14.400 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:53:14.400 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:53:14.400 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:53:14.400 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:53:14.400 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:53:14.400 E/unknown:ReactNative(27446): _next@1:595361
```

### 117 audit 7 min
```
12-05 07:55:06.457 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-first-pass.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (first-pass)","kind":"journey","status":"fail","durationMs":882.5,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":164.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0…
12-05 07:55:06.458 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:55:06.458 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:55:06.458 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:55:06.458 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:55:06.458 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:55:06.458 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:55:06.458 E/unknown:ReactNative(27446): _next@1:595361
```

### 118 audit 8 min
```
12-05 07:56:01.055 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":5241.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":26,"actionRevisionAfter":27,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":0.3,"preActionWaitMs":3.2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-05 07:56:01.056 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:56:01.056 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:56:01.056 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:56:01.056 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:56:01.056 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:56:01.056 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:56:01.056 E/unknown:ReactNative(27446): _next@1:595361
```

### 119 audit 9 min
```
12-05 07:57:49.924 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-repeat.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (repeat)","kind":"journey","status":"fail","durationMs":2706,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/First%20Option%20Bank%7CSIMPLE_HOME_LOAN%7CRESIDENTIAL_MORTGAGES%7CSIMPLE%20HOME%20LOAN","expectedPath":"/product/First%20Option%20Bank%7CSIMPLE_HOME_LOAN%7CRESIDENTIAL_MORTGAGES%7CSIMPLE%20HOME%20LOAN","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":695.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-05 07:57:49.926 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:57:49.926 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:57:49.926 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:57:49.926 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:57:49.926 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:57:49.926 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:57:49.926 E/unknown:ReactNative(27446): _next@1:595361
```

### 120 audit 10 min
```
12-05 07:58:25.924 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1140.3,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":284.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":189.2,"forwardWorkMs":189.2,"navigationCommitMs":0,"firstReadyFrameMs":189.2,"firstReadyFrameObser…
12-05 07:58:25.925 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 07:58:25.925 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 07:58:25.925 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 07:58:25.925 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 07:58:25.925 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 07:58:25.925 E/unknown:ReactNative(27446): _construct@1:164371
12-05 07:58:25.925 E/unknown:ReactNative(27446): _next@1:595361
```

### 121 audit 12 min
```
12-05 08:00:09.012 E/ReactNativeJS(27446): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa431n2-f4a338b3666d5d4e","check":{"id":"deep-repeat.route.not-found.not-found.home","label":"route.not-found: not-found.home (repeat)","kind":"journey","status":"fail","durationMs":9138.5,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"warm","passId":"repeat","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"not-found-v1","actionMs":104.9,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetour…
12-05 08:00:09.014 E/unknown:ReactNative(27446): ?anon_0_@1:3763866
12-05 08:00:09.014 E/unknown:ReactNative(27446): ?anon_0_@1:3769766
12-05 08:00:09.014 E/unknown:ReactNative(27446): SyntheticError@1:163508
12-05 08:00:09.014 E/unknown:ReactNative(27446): Wrapper@1:164023
12-05 08:00:09.014 E/unknown:ReactNative(27446): _callSuper@1:148896
12-05 08:00:09.014 E/unknown:ReactNative(27446): _construct@1:164371
12-05 08:00:09.014 E/unknown:ReactNative(27446): _next@1:595361
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 6 / 85 | 6 / 595 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 340, bank response unavailable 3, register brand unresolved 2
CDR values within rate type and published term: value present 4767, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 616, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

