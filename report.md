# App explorer: 1.0.484 (540)

**Real-use session FAIL vs 1.0.483: 1 broken, 12 friction, 9 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll product fees"
- Friction: No reaction for at least 5.6 s after "start search from rates"
- Friction: No reaction for at least 6.4 s after "start filter rollback"
- Friction: No reaction for at least 5.8 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open product from saved rates"
- Friction: No reaction for at least 4.7 s after "remove saved rate"
- Friction: No reaction for at least 6.4 s after "start compare from rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: "scroll product eligibility" content 0.7 s to 3.1 s
- Slower: Dropped frames 77% to 95% on "scroll lenders"
- Slower: Dropped frames 52% to 69% on "open market"
- Slower: Dropped frames 68% to 87% on "start category switch"
- Slower: "remove saved rate" reaction from 2.5 s to at least 4.7 s
- Slower: Dropped frames 55% to 72% on "follow browse rates recovery"
- Slower: "start compare from rates" reaction from 4.0 s to at least 6.4 s
- Slower: Dropped frames 61% to 77% on "open savings profile"
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 50.3 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode full | 138 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 18
Baseline 1.0.483
**Audit live: outcome failed | 896 s | audit log 873881 bytes (audit-log.txt) https://paste.c-net.org/1765bf67-4018-091e-9efc-83878f1dfff9 | debug log 5724783 bytes read from host https://paste.c-net.org/8ae7a8c8-d88c-756d-325d-87e4fe77d43a**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3328 | -48355 | 824/1034 | 97 | 529 | 1 errors; start 3197ms |
| 2 | scroll rates 1 | 769 | -36 | 36/48 | 101 | 622 | boot js-start 766867, layout-mounted 767570, cache-read 767724, hydrated 768040, splash-hide 768040, manifest 769250, resolved 769678, core-fetched 775900, core-saved 776973, pricing-wait-suitability 777646, search-index-idle 777647, details-start 778063, details-fetched 787874, rows-prepared 796600, detail-filters-idle 796600, leading-requested 796600, last-pricing 796600, suitability-built 798931, post-refresh-wait 799966, leading-scoped 807782, leading-page 807782, pricing-ready 816718, last-rows 816718, rates-ready 817154, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 223, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18171, filter-runs 2, filter-rows 37686, filter-yields 14, filter-ms 263, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 89 |
| 3 | scroll rates 2 | 857 | +33 | 27/37 | 117 | 685 |  |
| 4 | scroll rates back | 705 | -6 | 9/14 | 65 | 552 |  |
| 5 | open product | 51 | -8 | 37/52 | 93 | 617 |  |
| 6 | scroll product | 798 | +37 | 36/44 | 105 | 692 |  |
| 7 | expand visible fees | 60 | -2257 | 9/15 | 77 | 686 |  |
| 8 | expand product facts | 16 | +1 | 219/313 | 89 | 716 |  |
| 9 | scroll product fees | 774 | -16 | 22/32 | 89 | 665 |  |
| 10 | scroll product eligibility | 840 | +91 | 23/31 | 97 | 666 |  |
| 11 | expand eligibility | 16 | +2 | 198/282 | 85 | 677 |  |
| 12 | expand constraints | 17 | +4 | 215/281 | 89 | 678 |  |
| 13 | scroll product sources | 793 | -30 | 25/31 | 81 | 666 |  |
| 14 | back to rates | 48 | +11 | 16/23 | 69 | 671 |  |
| 15 | open lenders | 51 | +15 | 19/19 | 300 | 673 |  |
| 16 | scroll lenders | 782 | -75 | 19/20 | 150 | 671 |  |
| 17 | back from lenders | 49 | +13 | 6/8 | 200 | 673 |  |
| 18 | switch to savings and see a priced account | 77 | +26 | 51/71 | 89 | 683 |  |
| 19 | switch to term deposits and see a priced offer | 50 | +6 | 59/79 | 97 | 689 |  |
| 20 | switch to home loans | 49 | -4 | 18/27 | 81 | 704 |  |
| 21 | open filters | 51 | -1 | 21/25 | 150 | 698 |  |
| 22 | close filters | 49 | +14 | 8/10 | 121 | 698 |  |
| 23 | open market | 60 | +24 | 20/29 | 85 | 701 |  |
| 24 | open rba | 2632 | +124 | 18/29 | 73 | 717 |  |
| 25 | scroll rba | 727 | +16 | 15/24 | 61 | 711 |  |
| 26 | back from rba | 47 | +5 | 9/19 | 65 | 710 |  |
| 27 | scroll market | 870 | +143 | 28/41 | 93 | 711 |  |
| 28 | open saved | 60 | +16 | 16/22 | 73 | 738 |  |
| 29 | return to rates | 51 | +14 | 20/30 | 89 | 719 |  |
| 30 | verify Income Plus rate history | 3686 | +3631 | 30/35 | 97 | 756 |  |
| 31 | start category switch | 86 | +19 | 20/23 | 105 | 740 |  |
| 32 | open term deposits | 59 | +18 | 18/25 | 73 | 748 |  |
| 33 | verify term deposit rates | 734 | +32 | 18/28 | 85 | 741 |  |
| 34 | inspect term deposit quote | 52 | +14 | 36/53 | 97 | 788 |  |
| 35 | return from term deposit quote | 44 | -190 | 14/22 | 85 | 758 |  |
| 36 | restore home loans | 50 | +5 | 17/28 | 69 | 775 |  |
| 37 | start search from rates | 60 | +17 | 2/2 | 16 | 772 |  |
| 38 | open savings search | 49 | -4 | 17/27 | 73 | 772 |  |
| 39 | inspect savings quote | 80 | +31 | 256/326 | 101 | 832 |  |
| 40 | return from savings quote | 138 | +97 | 52/74 | 93 | 832 |  |
| 41 | search Macquarie | 1564 | -1803 | 78/92 | 150 | 806 | 1 errors |
| 42 | verify Macquarie result | 19 | -5 | 11/16 | 17 | 788 |  |
| 43 | clear query and restore results | 50 | +13 | 43/53 | 150 | 799 |  |
| 44 | return from savings search | 62 | +14 | 33/40 | 101 | 813 |  |
| 45 | start filter rollback | 77 | +23 | 16/22 | 16 | 828 |  |
| 46 | open mortgage filter draft | 49 | +6 | 25/27 | 300 | 819 |  |
| 47 | select fixed in draft | 53 | +9 | 10/11 | 117 | 819 |  |
| 48 | discard unsaved filter draft | 48 | +11 | 9/12 | 101 | 821 |  |
| 49 | verify fixed was not applied | 52 | +7 | 25/30 | 150 | 830 | 1 errors |
| 50 | close verified filter draft | 43 | +6 | 12/13 | 125 | 829 |  |
| 51 | start save from rates | 70 | +15 | 20/21 | 32 | 827 | 1 errors |
| 52 | open unsaved rate | 63 | +8 | 107/143 | 97 | 884 | 1 errors |
| 53 | save a rate | 59 | +7 | 10/16 | 69 | 868 | 1 errors |
| 54 | leave saved product | 50 | -5 | 15/18 | 69 | 870 |  |
| 55 | restart with a saved rate | 6913 | -13511 | 326/418 | 89 | 368 | 3 errors; start 6372ms; boot js-start 1457466, layout-mounted 1458050, hydrated 1459234, cache-read 1460233, core-ready 1460952, rows-prepared 1461108, search-index-idle 1461108, detail-filters-idle 1461108, leading-requested 1461108, last-pricing 1461108, splash-hide 1461110, manifest 1463417, resolved 1464667, leading-scoped 1466872, leading-page 1466872, pricing-ready 1471487, last-rows 1471487, rates-ready 1471830, pricing-starts 2, pricing-cand-ms 8, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 8249, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 237, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 56 | verify saved rate after restart | 52 | +5 | 23/35 | 117 | 408 |  |
| 57 | open product from saved rates | 47 | +2 | 21/26 | 101 | 452 |  |
| 58 | remove saved rate | 52 | +7 | 20/25 | 101 | 464 |  |
| 59 | leave removed product | 54 | -4748 | 16/26 | 85 | 471 |  |
| 60 | follow browse rates recovery | 46 | -3 | 21/29 | 117 | 475 |  |
| 61 | start compare from rates | 62 | +4 | 2/2 | 16 | 477 |  |
| 62 | enter selection mode | 51 | +7 | 9/12 | 65 | 480 |  |
| 63 | select first comparison rate | 83 | +40 | 11/16 | 81 | 476 |  |
| 64 | select second comparison rate | 49 | +4 | 10/14 | 77 | 478 |  |
| 65 | open two-rate comparison | 52 | +13 | 18/28 | 150 | 491 |  |
| 66 | return from two-rate comparison | 47 | +2 | 21/25 | 113 | 493 |  |
| 67 | open savings profile | 62 | -1 | 24/31 | 81 | 488 |  |
| 68 | open savings features | 46 | -33 | 18/20 | 350 | 490 |  |
| 69 | require Card access | 66 | +24 | 9/14 | 117 | 507 |  |
| 70 | require PayID | 45 | +6 |  |  | 503 |  |
| 71 | require Unlimited transactions | 47 |  | 24/30 | 121 | 563 |  |
| 72 | require Bill payment | 51 |  |  |  | 544 |  |
| 73 | save four savings features | 46 |  | 23/27 | 121 | 561 |  |
| 74 | open savings rate kinds | 58 |  |  |  | 571 |  |
| 75 | choose ongoing savings | 51 |  | 41/48 | 150 | 579 |  |
| 76 | reconcile saved savings matches | 7713 |  | 35/48 | 73 | 571 |  |
| 77 | narrow saved accounts to an empty search | 5634 |  | 95/103 | 150 | 576 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 102 | +45 | 43/56 | 73 | 593 | 1 errors |
| 79 | clear audit requirements | 53 | +39 | 18/30 | 101 | 592 |  |
| 80 | leave savings profile | 49 |  |  |  | 587 |  |
| 81 | cold start | 13461 | +3294 | 35/42 | 101 | 380 | 1 errors; start 4478ms; boot js-start 1760867, layout-mounted 1761110, hydrated 1761156, cache-read 1762669, core-ready 1763375, rows-prepared 1763502, search-index-idle 1763502, detail-filters-idle 1763502, leading-requested 1763502, last-pricing 1763502, splash-hide 1763508, manifest 1765586, resolved 1766015, leading-scoped 1766361, leading-page 1766361, pricing-ready 1767975, last-rows 1767975, rates-ready 1768442, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2320, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 248, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 103 |
| 82 | /browse | 58 | +9 | 4/4 | 32 | 378 |  |
| 83 | /watchlist | 53 | -2 | 5/6 | 53 | 420 |  |
| 84 | /market | 58 | +16 |  |  | 435 |  |
| 85 | /tools | 49 | +5 | 12/16 | 150 | 439 |  |
| 86 | /trends | 52 | -2303 | 26/35 | 89 | 456 |  |
| 87 | /search | 52 | +10 | 20/22 | 133 | 454 |  |
| 88 | /banks | 70 | +16 | 39/47 | 109 | 491 |  |
| 89 | /bank-rates | 60 | +15 | 24/30 | 73 | 502 |  |
| 90 | /categories | 4014 | +3966 | 42/49 | 97 | 510 |  |
| 91 | /catalogue | 54 | -3128 | 36/41 | 105 | 497 |  |
| 92 | /compare | 2819 | +2779 | 11/14 | 200 | 520 |  |
| 93 | /matches | 56 | -2823 | 35/44 | 101 | 513 |  |
| 94 | /calculator | 58 | +14 | 17/25 | 81 | 512 |  |
| 95 | /projections | 3881 | +3832 | 24/35 | 101 | 514 |  |
| 96 | /profile | 60 | +14 | 21/25 | 81 | 521 |  |
| 97 | /research | 54 | +1 | 30/32 | 93 | 528 |  |
| 98 | /rba | 62 | -19 | 18/25 | 69 | 541 |  |
| 99 | /rba-response | 54 | +9 | 21/33 | 85 | 532 |  |
| 100 | /settings | 66 | +19 | 32/39 | 77 | 546 |  |
| 101 | /about | 65 | +13 | 16/23 | 73 | 547 |  |
| 102 | /terms | 55 | +9 | 16/23 | 69 | 567 |  |
| 103 | /privacy | 57 | +5 | 2/2 | 16 | 577 |  |
| 104 | /third-party-notices | 58 | +11 | 18/22 | 73 | 577 |  |
| 105 | /node | 54 | +14 | 34/44 | 101 | 564 |  |
| 106 | /passthrough | 59 | -2990 | 33/43 | 101 | 564 |  |
| 107 | /calculation-receipt | 56 | +8 | 17/21 | 77 | 564 |  |
| 108 | /rate-receipt | 55 | +7 | 7/10 | 89 | 556 |  |
| 109 | warm resume | 437 | -446 | 6/6 | 150 | 563 |  |
| 110 | cold relaunch | 13686 | +3851 | 39/45 | 117 | 373 | 1 errors; start 4703ms; boot js-start 2029317, layout-mounted 2029530, hydrated 2029648, cache-read 2031074, core-ready 2031786, rows-prepared 2031916, search-index-idle 2031916, detail-filters-idle 2031916, leading-requested 2031916, last-pricing 2031916, splash-hide 2031918, manifest 2033924, leading-scoped 2034529, leading-page 2034529, resolved 2034894, pricing-ready 2036387, last-rows 2036387, rates-ready 2036865, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2352, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 248, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 137 |
| 111 | about | 65 | -2959 | 16/21 | 150 | 390 |  |
| 112 | audit screen | 47 | +1 | 125/197 | 73 | 436 |  |
| 113 | audit 0 min | 0 | 0 | 32/36 | 101 | 623 |  |
| 114 | audit 2 min | 0 | 0 | 1329/1455 | 125 | 914 | 80 errors |
| 115 | audit 4 min | 0 | 0 | 871/966 | 125 | 1018 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 718/795 | 117 | 1043 | 80 errors |
| 117 | audit 7 min | 0 | 0 | 786/852 | 133 | 1029 | 80 errors |
| 118 | audit 8 min | 0 | 0 | 906/1018 | 125 | 1012 | 80 errors |
| 119 | audit 10 min | 0 | 0 | 495/554 | 113 | 1114 | 80 errors |
| 120 | audit 11 min | 0 |  | 710/776 | 129 | 1059 | 80 errors |
| 121 | audit 13 min | 0 | 0 | 211/248 | 42 | 1087 |  |
| 122 | audit 14 min | 0 |  | 65/75 | 73 | 1127 |  |
| 123 | audit finished | 0 | 0 | 140/201 | 81 | 1216 |  |
| 124 | audit result 1 | 0 | 0 |  |  | 1210 |  |
| 125 | audit result 2 | 0 | 0 |  |  | 1210 |  |
| 126 | audit result 3 | 0 | 0 |  |  | 1208 |  |
| 127 | audit result 4 | 0 | 0 |  |  | 1211 |  |
| 128 | audit result 5 | 0 | 0 |  |  | 1210 |  |
| 129 | audit result 6 | 0 | 0 |  |  | 1212 |  |
| 130 | audit result 7 | 0 | 0 |  |  | 1213 |  |
| 131 | audit result 8 | 0 | 0 |  |  | 1211 |  |
| 132 | audit result 9 | 0 | 0 |  |  | 1211 |  |
| 133 | audit result 10 | 0 | 0 |  |  | 1214 |  |
| 134 | audit result 11 | 0 | 0 |  |  | 1212 |  |
| 135 | audit result 12 | 0 | 0 |  |  | 1211 |  |
| 136 | about for debug log | 80 | +2 | 22/33 | 69 | 1115 |  |
| 137 | debug log screen | 19 | +2 | 127/200 | 73 | 1083 |  |
| 138 | debug log uploaded | 0 | 0 | 23/32 | 129 | 1102 |  |

## Errors

### 1 open app
```
12-05 06:34:58.138 E/australianrates(14751): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 06:44:40.831 E/FrameTracker(14751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 06:45:50.324 E/FrameTracker(14751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 06:46:03.916 E/FrameTracker(14751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 06:46:06.684 E/ImeBackDispatcher(14751): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 32563415
```

### 53 save a rate
```
12-05 06:46:17.154 E/FrameTracker(14751): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 06:46:29.156 E/australianrates(21865): Not starting debugger since process cannot load the jdwp agent.
12-05 06:46:35.253 E/SurfaceSyncGroup(21865): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 06:46:35.254 E/SurfaceSyncGroup(21865): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 77 narrow saved accounts to an empty search
```
12-05 06:50:34.282 E/FrameTracker(21865): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 06:50:39.871 E/FrameTracker(21865): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 06:51:33.386 E/australianrates(25206): Not starting debugger since process cannot load the jdwp agent.
```

### 110 cold relaunch
```
12-05 06:56:01.561 E/australianrates(28455): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 06:57:19.828 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9241.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":308.4,"liveStage:revision:verified:ms":75.9,"liveStage:Core asset:downloaded:ms":332,"liveStage:Core asset:hash-verified:ms":17.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":214.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":234.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":730.9,"liveStage:Details asset:downloaded:ms":1323.3,"liveStage:Details asset:hash-verified:ms":35.3,"liveStage:Details asset:native-inflated-and-t…
12-05 06:57:19.830 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 06:57:19.830 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 06:57:19.830 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 06:57:19.830 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 06:57:19.830 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 06:57:19.830 E/unknown:ReactNative(28455): _construct@1:164371
12-05 06:57:19.830 E/unknown:ReactNative(28455): _next@1:595361
```

### 115 audit 4 min
```
12-05 06:59:53.330 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":7492.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-20","actionMs":84.8,"preActionWaitMs":0.9,"preActionQuietWindowReused":true…
12-05 06:59:53.331 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 06:59:53.331 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 06:59:53.331 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 06:59:53.331 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 06:59:53.331 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 06:59:53.331 E/unknown:ReactNative(28455): _construct@1:164371
12-05 06:59:53.331 E/unknown:ReactNative(28455): _next@1:595361
```

### 116 audit 5 min
```
12-05 07:01:27.736 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1533.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bank%20of%20Queensland%20Limited%7C6db81f83-f265-f011-bec3-002248106111%7CTERM_DEPOSITS%7CmyBOQ%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"a…
12-05 07:01:27.737 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 07:01:27.737 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 07:01:27.737 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 07:01:27.737 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 07:01:27.737 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 07:01:27.737 E/unknown:ReactNative(28455): _construct@1:164371
12-05 07:01:27.737 E/unknown:ReactNative(28455): _next@1:595361
```

### 117 audit 7 min
```
12-05 07:03:09.068 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-first-pass.route.calculation-receipt.calculation-receipt.open","label":"route.calculation-receipt: calculation-receipt.open (first-pass)","kind":"journey","status":"fail","durationMs":1066.4,"metrics":{"journeyId":"route.calculation-receipt.calculation-receipt.open","journeyLabel":"route.calculation-receipt: calculation-receipt.open","iteration":"cold","passId":"first-pass","scenarioId":"route.calculation-receipt","semanticActionId":"calculation-receipt.open","depth":0,"plannedExpectedPath":"/calculation-receipt","expectedPath":"/calculation-receipt","expectedSurface":"calculations.receipt","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":321.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":…
12-05 07:03:09.070 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 07:03:09.070 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 07:03:09.070 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 07:03:09.070 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 07:03:09.070 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 07:03:09.070 E/unknown:ReactNative(28455): _construct@1:164371
12-05 07:03:09.070 E/unknown:ReactNative(28455): _next@1:595361
```

### 118 audit 8 min
```
12-05 07:04:35.856 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":7633,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":132.2,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQui…
12-05 07:04:35.857 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 07:04:35.857 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 07:04:35.857 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 07:04:35.857 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 07:04:35.857 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 07:04:35.857 E/unknown:ReactNative(28455): _construct@1:164371
12-05 07:04:35.857 E/unknown:ReactNative(28455): _next@1:595361
```

### 119 audit 10 min
```
12-05 07:06:20.887 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1579.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bank%20of%20Queensland%20Limited%7C6db81f83-f265-f011-bec3-002248106111%7CTERM_DEPOSITS%7CmyBOQ%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisi…
12-05 07:06:20.899 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 07:06:20.899 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 07:06:20.899 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 07:06:20.899 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 07:06:20.899 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 07:06:20.899 E/unknown:ReactNative(28455): _construct@1:164371
12-05 07:06:20.899 E/unknown:ReactNative(28455): _next@1:595361
```

### 120 audit 11 min
```
12-05 07:07:31.735 E/ReactNativeJS(28455): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa28401-c0e5df503dc02689","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":8033.8,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-05 07:07:31.737 E/unknown:ReactNative(28455): ?anon_0_@1:3763237
12-05 07:07:31.737 E/unknown:ReactNative(28455): ?anon_0_@1:3769137
12-05 07:07:31.737 E/unknown:ReactNative(28455): SyntheticError@1:163508
12-05 07:07:31.737 E/unknown:ReactNative(28455): Wrapper@1:164023
12-05 07:07:31.737 E/unknown:ReactNative(28455): _callSuper@1:148896
12-05 07:07:31.737 E/unknown:ReactNative(28455): _construct@1:164371
12-05 07:07:31.737 E/unknown:ReactNative(28455): _next@1:595361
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
Direct bank CDR product checks: read 343, register brand unresolved 2
CDR values within rate type and published term: value present 4774, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 622, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

